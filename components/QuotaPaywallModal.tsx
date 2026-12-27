"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  BadgeCheck,
  Check,
  Clock,
  Crown,
  Infinity as InfinityIcon,
  Loader2,
  Lock,
  Sparkles,
  Target,
  Trophy,
  X,
  Zap,
} from "lucide-react";
import {
  GeoPricing,
  getPricingForCountry,
  getYearlySavingsPercent,
} from "@/lib/pricing";
import { hydrateUserSession } from "@/lib/sessionHydration";
import { trackEvent } from "@/lib/analytics";

interface QuotaPaywallModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpgradeComplete?: () => void | Promise<void>;
  userId?: string;
  resetsInMs: number;
  limit?: number;
  windowHours?: number;
  reason?: "quota" | "practice" | "openings";
  onWatchAd?: () => void;
}

type PlanType = "monthly" | "yearly";
type CheckoutStatus = "idle" | "loading" | "success" | "error";

interface RazorpayInstance {
  open: () => void;
  on: (event: string, handler: (response: unknown) => void) => void;
}

interface RazorpayPaymentResponse {
  razorpay_payment_id?: string;
  razorpay_order_id?: string;
  razorpay_subscription_id?: string;
  razorpay_signature?: string;
}

type RazorpayConstructor = new (options: Record<string, unknown>) => RazorpayInstance;

interface PendingPayment {
  provider: "razorpay";
  pendingSubscriptionId?: string | null;
  pendingOrderId?: string | null;
  pendingPaymentId?: string | null;
  razorpaySignature?: string | null;
  plan: PlanType;
  createdAt: number;
}

const FALLBACK_PRICING = getPricingForCountry("US");
const PENDING_PAYMENT_KEY = "doomchess_pending_payment";

function cleanModalErrorMessage(msg: string): string {
  if (!msg) return "";
  if (
    msg.includes("max_client_conn") ||
    msg.includes("08P01") ||
    msg.includes("PrismaClient") ||
    msg.includes("Can't reach database") ||
    msg.includes("Connection pool") ||
    msg.includes("connection pool") ||
    msg.includes("connect ECONNREFUSED") ||
    msg.includes("Raw query failed") ||
    msg.includes("invocation:")
  ) {
    return "Server is busy. Please try again in a moment.";
  }
  return msg;
}

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window === "undefined") return resolve(false);

    const existing = (window as unknown as { Razorpay?: RazorpayConstructor }).Razorpay;
    if (existing) return resolve(true);

    const scriptId = "razorpay-checkout-script";
    const existingScript = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (existingScript) {
      existingScript.addEventListener("load", () => resolve(true), { once: true });
      existingScript.addEventListener("error", () => resolve(false), { once: true });
      return;
    }

    const script = document.createElement("script");
    script.id = scriptId;
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

/**
 * Mobile browsers (especially after GPay/PhonePe UPI hand-offs) can take a
 * second or two to re-establish network sockets. A fetch fired immediately on
 * `visibilitychange` then rejects with `TypeError: Failed to fetch` even though
 * the payment succeeded. Retry transient network errors with backoff instead of
 * showing that error to a paying user.
 */
async function fetchWithRetry(
  url: string,
  options: RequestInit,
  retries = 4,
  delayMs = 1200
): Promise<Response> {
  let lastError: unknown = null;
  let waitMs = delayMs;

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fetch(url, options);
    } catch (error) {
      lastError = error;
      if (attempt === retries) break;
      await new Promise((resolve) => window.setTimeout(resolve, waitMs));
      waitMs = Math.min(Math.round(waitMs * 1.75), 8000);
    }
  }

  throw lastError instanceof Error
    ? lastError
    : new TypeError("Failed to fetch");
}

function readPendingPayment(): PendingPayment | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.localStorage.getItem(PENDING_PAYMENT_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as Partial<PendingPayment>;
    if (
      parsed?.provider !== "razorpay" ||
      (parsed.plan !== "monthly" && parsed.plan !== "yearly") ||
      (!parsed.pendingPaymentId &&
        !parsed.pendingSubscriptionId &&
        !parsed.pendingOrderId)
    ) {
      return null;
    }

    return {
      provider: "razorpay",
      pendingSubscriptionId: parsed.pendingSubscriptionId || null,
      pendingOrderId: parsed.pendingOrderId || null,
      pendingPaymentId: parsed.pendingPaymentId || null,
      razorpaySignature: parsed.razorpaySignature || null,
      plan: parsed.plan,
      createdAt:
        typeof parsed.createdAt === "number" ? parsed.createdAt : Date.now(),
    };
  } catch {
    return null;
  }
}

function persistPendingPayment(pending: PendingPayment): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(PENDING_PAYMENT_KEY, JSON.stringify(pending));
  } catch {
    // Storage can be unavailable in private mode; verification still proceeds.
  }
}

function clearPendingPayment(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(PENDING_PAYMENT_KEY);
  } catch {
    // Ignore storage failures.
  }
}

async function submitPendingVerification(
  pending: PendingPayment
): Promise<Record<string, unknown>> {
  const response = await fetchWithRetry("/api/billing/verify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      razorpay_payment_id: pending.pendingPaymentId || undefined,
      razorpay_subscription_id: pending.pendingSubscriptionId || undefined,
      razorpay_order_id: pending.pendingOrderId || undefined,
      razorpay_signature: pending.razorpaySignature || undefined,
      plan: pending.plan,
    }),
  });

  const data = (await response.json().catch(() => ({}))) as Record<
    string,
    unknown
  >;

  if (!response.ok || data?.success !== true) {
    throw new Error(
      typeof data?.error === "string"
        ? data.error
        : "Payment could not be verified."
    );
  }

  return data;
}


export function QuotaPaywallModal({
  isOpen,
  onClose,
  onUpgradeComplete,
  userId,
  resetsInMs,
  limit = 15,
  windowHours = 4,
  reason = "quota",
  onWatchAd,
}: QuotaPaywallModalProps) {
  const [msLeft, setMsLeft] = useState<number>(resetsInMs);
  const [selectedPlan, setSelectedPlan] = useState<PlanType>("yearly");
  const [pricing, setPricing] = useState<GeoPricing | null>(null);
  const [isLoadingPricing, setIsLoadingPricing] = useState(false);
  const [status, setStatus] = useState<CheckoutStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [isRestoring, setIsRestoring] = useState(false);
  const recoveryInFlight = useRef(false);

  const activePricing = pricing ?? FALLBACK_PRICING;
  const savingsPercent = useMemo(
    () => getYearlySavingsPercent(activePricing),
    [activePricing]
  );
  const selectedPrice =
    selectedPlan === "yearly" ? activePricing.yearly : activePricing.monthly;

  useEffect(() => {
    setMsLeft(resetsInMs);
  }, [resetsInMs, isOpen]);

  useEffect(() => {
    if (!isOpen || msLeft <= 0) return;

    const interval = setInterval(() => {
      setMsLeft((prev) => Math.max(0, prev - 1000));
    }, 1000);

    return () => clearInterval(interval);
  }, [isOpen, msLeft]);

  // Reset transient state whenever the modal re-opens.
  useEffect(() => {
    if (!isOpen) return;
    setStatus("idle");
    setErrorMessage("");
  }, [isOpen]);

  // Resolve local pricing (edge geo header -> timezone -> USD default).
  useEffect(() => {
    if (!isOpen) return;

    let cancelled = false;
    setIsLoadingPricing(true);

    const timezone =
      typeof Intl !== "undefined"
        ? Intl.DateTimeFormat().resolvedOptions().timeZone
        : "";

    fetch(`/api/pricing/geo?tz=${encodeURIComponent(timezone)}`, {
      cache: "no-store",
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: GeoPricing | null) => {
        if (!cancelled && data?.monthly && data?.yearly) {
          setPricing(data);
        }
      })
      .catch(() => {
        // Keep the safe USD fallback.
      })
      .finally(() => {
        if (!cancelled) setIsLoadingPricing(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen]);

  const finishUpgrade = useCallback(async (activationSource: "checkout" | "restore" = "checkout") => {
    clearPendingPayment();
    try {
      await onUpgradeComplete?.();
    } catch {
      // The subscription is already persisted; UI refresh can be retried.
    }
    trackEvent("subscription_activated", {
      activation_source: activationSource,
      plan: selectedPlan,
    });
    setStatus("success");
    setTimeout(() => onClose(), 900);
  }, [onClose, onUpgradeComplete, selectedPlan]);

  const finishUpgradeRef = useRef(finishUpgrade);

  useEffect(() => {
    finishUpgradeRef.current = finishUpgrade;
  }, [finishUpgrade]);

  // If a UPI hand-off killed the tab/socket before verification completed,
  // retry automatically on mount and whenever the user returns to the browser.
  useEffect(() => {
    if (typeof window === "undefined") return;

    let cancelled = false;

    const recover = async () => {
      if (recoveryInFlight.current) return;

      const pending = readPendingPayment();
      if (!pending) return;

      recoveryInFlight.current = true;
      try {
        await submitPendingVerification(pending);
        if (cancelled) return;
        clearPendingPayment();
        await finishUpgradeRef.current();
      } catch {
        // Keep the pending payload so the next focus/visibility change retries.
      } finally {
        recoveryInFlight.current = false;
      }
    };

    void recover();

    const handleVisibility = () => {
      if (document.visibilityState === "visible") void recover();
    };

    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("focus", handleVisibility);

    return () => {
      cancelled = true;
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("focus", handleVisibility);
    };
  }, []);

  const handleRestorePurchase = useCallback(async () => {
    if (isRestoring || status === "loading" || status === "success") return;

    setIsRestoring(true);
    setStatus("idle");
    setErrorMessage("");

    try {
      const response = await fetchWithRetry("/api/billing/restore", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: selectedPlan }),
      });

      const data = (await response.json().catch(() => ({}))) as Record<
        string,
        unknown
      >;

      if (!response.ok || data?.success !== true) {
        throw new Error(
          typeof data?.error === "string"
            ? data.error
            : "No active purchase was found for this account."
        );
      }

      // Refresh the canonical stats and mirror entitlement into localStorage so
      // every open view unlocks immediately, without waiting for a reload.
      try {
        const statsResponse = await fetchWithRetry(
          "/api/user/stats",
          { cache: "no-store" },
          2,
          800
        );
        if (statsResponse.ok) {
          const statsData = (await statsResponse.json().catch(() => null)) as {
            user?: { id?: string } & Record<string, unknown>;
          } | null;
          if (statsData?.user?.id) {
            hydrateUserSession({
              ...statsData.user,
              id: statsData.user.id,
              isPro: true,
              plan: "premium",
            });
          }
        }
      } catch {
        // Activation succeeded server-side; the UI refresh is best-effort.
      }

      clearPendingPayment();
      await finishUpgrade("restore");
    } catch (error: unknown) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Could not restore the purchase. Please try again."
      );
    } finally {
      setIsRestoring(false);
    }
  }, [finishUpgrade, isRestoring, selectedPlan, status]);

  const handleUpgrade = useCallback(async () => {
    if (status === "loading" || status === "success") return;

    setStatus("loading");
    setErrorMessage("");

    if (!userId && typeof window !== "undefined") {
      const hasCookie = document.cookie.includes("chess_reel_session=");
      if (!hasCookie) {
        setStatus("error");
        setErrorMessage("Please sign in or create an account to start your Pro subscription.");
        return;
      }
    }

    try {
      const endpoint = "/api/checkout/razorpay";

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plan: selectedPlan,
          currency: activePricing.currency,
          userId: userId || undefined,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          typeof data?.error === "string"
            ? data.error
            : "Could not start checkout. Please try again."
        );
      }

      trackEvent("checkout_started", {
        entry_point: reason,
        gateway: activePricing.gateway,
        plan: selectedPlan,
      });

      // Local development without provider keys: simulate a successful payment.
      if (data?.mockMode) {
        const activation = await fetch("/api/billing/dev-activate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            plan: selectedPlan,
            gateway: activePricing.gateway,
          }),
        });

        const activationData = await activation.json().catch(() => ({}));
        if (!activation.ok) {
          throw new Error(
            typeof activationData?.error === "string"
              ? activationData.error
              : "Could not activate the development subscription."
          );
        }

        await finishUpgrade();
        return;
      }

      if (activePricing.gateway === "razorpay") {
        // Standard Checkout (one-time order) fallback used when Razorpay
        // subscription plan ids are not configured.
        if (data?.checkoutMode === "order" || data?.orderId || data?.order_id) {
          const orderId = (data.orderId || data.order_id) as string | undefined;
          const keyId = (data.keyId ||
            data.key_id ||
            process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID) as string | undefined;

          if (!orderId || !keyId) {
            throw new Error("Razorpay order details were incomplete.");
          }

          const loaded = await loadRazorpayScript();
          if (!loaded) {
            throw new Error("Could not load Razorpay Checkout. Check your connection.");
          }

          const RazorpayCtor = (
            window as unknown as { Razorpay?: RazorpayConstructor }
          ).Razorpay;

          if (!RazorpayCtor) {
            throw new Error("Razorpay Checkout is unavailable.");
          }

          const checkout = new RazorpayCtor({
            key: keyId,
            order_id: orderId,
            amount: data.amount,
            currency: data.currency,
            name: "DoomChess",
            description: `${
              selectedPlan === "yearly" ? "Yearly" : "Monthly"
            } Pro`,
            theme: { color: "#c29b78" },
            notes: { plan: selectedPlan },
            modal: {
              ondismiss: () => setStatus("idle"),
            },
            handler: (response: unknown) => {
              const payment = response as Partial<RazorpayPaymentResponse>;
              const resolvedOrderId = payment.razorpay_order_id || orderId;
              const paymentId = payment.razorpay_payment_id;
              const signature = payment.razorpay_signature;

              if (!resolvedOrderId || !paymentId || !signature) {
                setStatus("error");
                setErrorMessage(
                  "Razorpay did not return complete payment details."
                );
                return;
              }

              // Persist before any network call so a mobile socket wake-up
              // failure can always be recovered later (mount/visibility).
              const pending: PendingPayment = {
                provider: "razorpay",
                pendingSubscriptionId: null,
                pendingOrderId: resolvedOrderId,
                pendingPaymentId: paymentId,
                razorpaySignature: signature,
                plan: selectedPlan,
                createdAt: Date.now(),
              };
              persistPendingPayment(pending);
              setStatus("loading");
              setErrorMessage("");

              void submitPendingVerification(pending)
                .then(() => finishUpgrade())
                .catch((error: unknown) => {
                  setStatus("error");
                  setErrorMessage(
                    error instanceof Error
                      ? error.message
                      : "Payment was received but could not be verified."
                  );
                });
            },
          });

          checkout.on("payment.failed", (response: unknown) => {
            const failure = response as {
              error?: { description?: string };
            };
            setStatus("error");
            setErrorMessage(
              failure?.error?.description ||
                "Payment was not completed. No charge was made."
            );
          });

          setStatus("idle");
          checkout.open();
          return;
        }

        if (!data?.subscriptionId || !data?.keyId) {
          throw new Error("Razorpay checkout details were incomplete.");
        }

        const loaded = await loadRazorpayScript();
        if (!loaded) {
          throw new Error("Could not load Razorpay Checkout. Check your connection.");
        }

        const RazorpayCtor = (
          window as unknown as { Razorpay?: RazorpayConstructor }
        ).Razorpay;

        if (!RazorpayCtor) {
          throw new Error("Razorpay Checkout is unavailable.");
        }

        const checkout = new RazorpayCtor({
          key: data.keyId,
          subscription_id: data.subscriptionId,
          name: "DoomChess",
          description: `${
            selectedPlan === "yearly" ? "Yearly" : "Monthly"
          } Pro Subscription`,
          theme: { color: "#c29b78" },
          notes: { plan: selectedPlan },
          modal: {
            ondismiss: () => setStatus("idle"),
          },
          handler: (response: unknown) => {
            const payment = response as Partial<RazorpayPaymentResponse>;
            const subscriptionId =
              payment.razorpay_subscription_id || data.subscriptionId;
            const paymentId = payment.razorpay_payment_id;
            const signature = payment.razorpay_signature;

            if (!subscriptionId || !paymentId || !signature) {
              setStatus("error");
              setErrorMessage(
                "Razorpay did not return complete subscription payment details."
              );
              return;
            }

            const pending: PendingPayment = {
              provider: "razorpay",
              pendingSubscriptionId: subscriptionId,
              pendingOrderId: null,
              pendingPaymentId: paymentId,
              razorpaySignature: signature,
              plan: selectedPlan,
              createdAt: Date.now(),
            };
            persistPendingPayment(pending);
            setStatus("loading");
            setErrorMessage("");

            void submitPendingVerification(pending)
              .then(() => finishUpgrade())
              .catch((error: unknown) => {
                setStatus("error");
                setErrorMessage(
                  error instanceof Error
                    ? error.message
                    : "Payment was received but could not be verified."
                );
              });
          },
        });

        checkout.on("payment.failed", () => {
          setStatus("error");
          setErrorMessage("Payment was not completed. No charge was made.");
        });

        setStatus("idle");
        checkout.open();
        return;
      }

      if (data?.checkoutUrl) {
        window.location.assign(data.checkoutUrl as string);
        return;
      }

      throw new Error("Checkout could not be started. Please try again.");
    } catch (error: unknown) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    }
  }, [
    activePricing.gateway,
    finishUpgrade,
    onClose,
    onUpgradeComplete,
    selectedPlan,
    status,
    reason,
  ]);

  if (!isOpen) return null;

  const hours = Math.floor(msLeft / (3600 * 1000));
  const minutes = Math.floor((msLeft % (3600 * 1000)) / (60 * 1000));
  const seconds = Math.floor((msLeft % (60 * 1000)) / 1000);
  const formattedTime = `${hours.toString().padStart(2, "0")}:${minutes
    .toString()
    .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;

  const ctaLabel =
    status === "success"
      ? "Pro Activated"
      : status === "loading"
      ? "Opening Secure Checkout..."
      : `Upgrade to Pro - ${selectedPrice.display}${
          selectedPlan === "yearly" ? "/yr" : "/mo"
        }`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Upgrade to DoomChess Pro"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
    >
      <div className="w-full max-w-[420px] max-h-[92dvh] overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] flex flex-col rounded-[26px] bg-[#12100e] border border-[#c29b78]/30 shadow-[0_24px_80px_rgba(0,0,0,0.75)] text-[#f5f2eb] relative">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#c29b78]/70 to-transparent" />

        <button
          onClick={onClose}
          aria-label="Close paywall modal"
          className="absolute top-4 right-4 p-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-zinc-400 hover:text-white transition-all cursor-pointer z-10"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="px-5 pt-5 pb-3 bg-[radial-gradient(circle_at_top,rgba(194,155,120,0.16),transparent_62%)]">
          <div className="flex items-center gap-3">
            <div className="relative shrink-0">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#e2c3a4] via-[#c29b78] to-[#8a6849] flex items-center justify-center text-[#0a0908] shadow-lg shadow-[#c29b78]/20">
                {reason === "practice" || reason === "openings" ? (
                  <Crown className="w-6 h-6" strokeWidth={2} />
                ) : (
                  <Clock className="w-6 h-6" strokeWidth={2} />
                )}
              </div>
              <span className="absolute -bottom-1 -right-1 px-1.5 py-0.5 rounded-full bg-[#0a0908] border border-[#c29b78]/50 text-[9px] font-black tracking-widest text-[#c29b78]">
                PRO
              </span>
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#c29b78]">
                <Sparkles className="w-3 h-3" />
                <span>DoomChess Pro</span>
              </div>
              <h2 className="text-xl font-black tracking-tight text-white leading-tight">
                {reason === "practice"
                  ? "Unlock Practice Mode"
                  : reason === "openings"
                  ? "Unlock All Openings"
                  : "Energy Depleted"}
              </h2>
              <p className="text-[11px] text-zinc-400 leading-relaxed mt-0.5">
                {reason === "practice"
                  ? "Custom tactical themes, unranked drills, and unlimited training."
                  : reason === "openings"
                  ? "Access the full opening repertoire, every variation, and guided drills."
                  : `Free members get ${limit} puzzles every ${windowHours}h. Upgrade for Infinite Charge.`}
              </p>
            </div>
          </div>

          {reason === "quota" ? (
            <div className="mt-4 w-full p-3 rounded-2xl bg-[#0a0908]/80 border border-white/[0.07] flex items-center justify-between">
              <div className="flex items-center gap-2 text-left">
                <Clock className="w-4 h-4 text-[#c29b78] shrink-0" />
                <div>
                  <div className="text-[9px] font-bold uppercase tracking-[0.14em] text-zinc-500">
                    Full charge in
                  </div>
                  <div className="text-sm font-black font-mono text-[#e2c3a4]">
                    {msLeft > 0 ? formattedTime : "Ready to play"}
                  </div>
                </div>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#c29b78]/10 border border-[#c29b78]/25 text-[#c29b78]">
                {windowHours}h window
              </span>
            </div>
          ) : (
            <div className="mt-4 w-full p-2.5 rounded-2xl bg-[#0a0908]/80 border border-[#c29b78]/25 flex items-center justify-between text-[11px] text-[#e2c3a4] font-bold px-3">
              <span className="flex items-center gap-1.5"><Target className="w-3.5 h-3.5" strokeWidth={2} /> Target specific themes</span>
              <span className="px-2 py-0.5 rounded-full bg-[#c29b78]/15 text-[9px] uppercase tracking-wider">
                Mates / Pins / Forks
              </span>
            </div>
          )}
        </div>

        {/* Perks */}
        <div className="px-5 pb-3 space-y-2">
          {[
            {
              icon: InfinityIcon,
              title: "Infinite Daily Tactical Puzzles",
              text: "Infinite Charge with zero cooldown",
            },
            {
              icon: Zap,
              title: "Unlimited Engine Tactical Hints",
              text: "Master every position without limits",
            },
            {
              icon: Trophy,
              title: "Pro Opening Mastery & Repertoire Drills",
              text: "Upcoming exclusive training library",
            },
            {
              icon: BadgeCheck,
              title: "Streak Protection & Gold Badge",
              text: "Keep your streak safe and stand out",
            },
          ].map((perk) => (
            <div key={perk.title} className="flex items-start gap-2.5">
              <div className="w-5 h-5 rounded-md bg-[#c29b78]/10 border border-[#c29b78]/25 flex items-center justify-center text-[#c29b78] shrink-0 mt-0.5">
                <perk.icon className="w-3 h-3" strokeWidth={2.25} />
              </div>
              <div className="min-w-0">
                <div className="text-[12px] font-bold text-zinc-100 leading-tight">
                  {perk.title}
                </div>
                <div className="text-[10px] text-zinc-500 leading-tight">
                  {perk.text}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Plan toggle */}
        <div className="px-5 pb-2.5">
          <div className="grid grid-cols-2 gap-1 p-1 rounded-2xl bg-[#0a0908] border border-white/[0.06]">
            <button
              type="button"
              onClick={() => setSelectedPlan("monthly")}
              aria-pressed={selectedPlan === "monthly"}
              className={`py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedPlan === "monthly"
                  ? "bg-[#c29b78] text-[#0a0908] shadow-md shadow-[#c29b78]/20"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setSelectedPlan("yearly")}
              aria-pressed={selectedPlan === "yearly"}
              className={`py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                selectedPlan === "yearly"
                  ? "bg-[#c29b78] text-[#0a0908] shadow-md shadow-[#c29b78]/20"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              Yearly
              {savingsPercent > 0 && (
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[9px] font-black ${
                    selectedPlan === "yearly"
                      ? "bg-[#0a0908]/20 text-[#0a0908]"
                      : "bg-emerald-500/15 text-emerald-400"
                  }`}
                >
                  -{savingsPercent}%
                </span>
              )}
            </button>
          </div>

          {/* Price */}
          <div className="mt-2.5 rounded-2xl bg-[#0a0908]/80 border border-[#c29b78]/20 p-3">
            <div className="flex items-end justify-between gap-2">
              <div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-2xl font-black font-mono text-[#e2c3a4] tracking-tight">
                    {selectedPrice.display}
                  </span>
                  <span className="text-[11px] text-zinc-500">
                    {selectedPlan === "yearly" ? "/year" : "/month"}
                  </span>
                </div>
                {selectedPlan === "yearly" && selectedPrice.subtext && (
                  <div className="text-[10px] text-zinc-400 mt-0.5">
                    {selectedPrice.subtext}
                  </div>
                )}
              </div>

              {selectedPlan === "yearly" && selectedPrice.monthlyEquivalent && (
                <div className="text-right">
                  <div className="text-[10px] uppercase tracking-wider text-zinc-500">
                    Equals
                  </div>
                  <div className="text-sm font-black font-mono text-emerald-400">
                    {selectedPrice.monthlyEquivalent}/mo
                  </div>
                </div>
              )}
            </div>

            <div className="mt-2.5 pt-2.5 border-t border-white/[0.06] flex items-center gap-1.5 text-[10px] text-zinc-500">
              <Lock className="w-3 h-3 text-[#c29b78] shrink-0" />
              <span className="truncate">{activePricing.methods}</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="px-5 pb-4 pt-1 space-y-2">
          {status === "error" && errorMessage && (
            <div
              role="alert"
              className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-[11px] text-rose-300"
            >
              {cleanModalErrorMessage(errorMessage)}
            </div>
          )}

          <button
            data-testid="paywall-upgrade-pro-btn"
            onClick={handleUpgrade}
            disabled={status === "loading" || status === "success"}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#e2c3a4] via-[#c29b78] to-[#a9825f] hover:from-[#edd2b8] hover:to-[#bd9672] disabled:opacity-70 disabled:cursor-not-allowed text-[#0a0908] font-black text-sm transition-all shadow-lg shadow-[#c29b78]/20 flex items-center justify-center gap-2 cursor-pointer active:scale-[0.985]"
          >
            {status === "loading" || status === "success" ? (
              status === "success" ? (
                <Check className="w-4 h-4" />
              ) : (
                <Loader2 className="w-4 h-4 animate-spin" />
              )
            ) : (
              <Crown className="w-4 h-4" />
            )}
            <span>{ctaLabel}</span>
          </button>

          {reason === "quota" && onWatchAd && (
            <button
              data-testid="paywall-watch-ad-btn"
              type="button"
              onClick={() => {
                onClose();
                onWatchAd();
              }}
              className="w-full py-2.5 px-4 rounded-xl border border-[#c29b78]/40 bg-[#12100e] hover:bg-[#c29b78]/15 text-[#c29b78] font-semibold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-[0.985]"
            >
              <Zap className="w-3.5 h-3.5 fill-[#c29b78]/20" />
              <span>Watch Ad (+3 Puzzles)</span>
            </button>
          )}

          <button
            data-testid="paywall-restore-purchase-btn"
            type="button"
            onClick={handleRestorePurchase}
            disabled={isRestoring || status === "loading" || status === "success"}
            className="w-full py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-[#c29b78]/25 text-[#e2c3a4] font-bold text-[11px] transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.985] disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isRestoring ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <svg
                viewBox="0 0 24 24"
                className="w-3.5 h-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 12a9 9 0 1 1-2.64-6.36" />
                <path d="M21 3v6h-6" />
              </svg>
            )}
            <span>
              {isRestoring
                ? "Checking payment..."
                : "Paid already? Restore Purchase"}
            </span>
          </button>

          <button
            onClick={onClose}
            className="w-full py-2 rounded-xl bg-transparent hover:bg-white/[0.04] text-zinc-500 hover:text-zinc-300 font-semibold text-[11px] transition-colors cursor-pointer"
          >
            {reason === "practice" || reason === "openings" ? "Maybe later" : "Wait for full charge"}
          </button>

          <div className="flex items-center justify-center gap-1.5 text-[9px] text-zinc-600 pt-0.5">
            <Lock className="w-2.5 h-2.5" />
            <span>Secured by Razorpay | Cancel anytime</span>
            {isLoadingPricing && <span className="text-zinc-700">| detecting region...</span>}
          </div>
        </div>
      </div>
    </div>
  );
}

export default QuotaPaywallModal;
