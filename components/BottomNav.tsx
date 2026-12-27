"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Play, BookOpen, Target, User } from "lucide-react";
import { haptics } from "@/lib/haptics";
import { isGuestAccount } from "@/lib/guestAccount";

interface NavItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  {
    name: "Play",
    href: "/play",
    icon: Play,
  },
  {
    name: "Openings",
    href: "/openings",
    icon: BookOpen,
  },
  {
    name: "Practice",
    href: "/practice",
    icon: Target,
  },
  {
    name: "Profile",
    href: "/stats",
    icon: User,
  },
];

const SCRUB_THRESHOLD_PX = 6;
const LENS_SPRING = {
  type: "spring" as const,
  stiffness: 460,
  damping: 32,
  mass: 0.72,
};

function isSafeImageSrc(src: unknown): src is string {
  if (typeof src !== "string" || !src.trim()) return false;
  return /^(https?:\/\/|\/|data:image\/)/.test(src.trim());
}

export function BottomNav() {
  const pathname = usePathname();
  const router = useRouter();
  const [hasMounted, setHasMounted] = useState<boolean>(false);
  const [isPro, setIsPro] = useState<boolean>(false);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLandingShowing, setIsLandingShowing] = useState<boolean>(false);
  const [userAccount, setUserAccount] = useState<Record<string, unknown> | null>(null);
  const [avatarError, setAvatarError] = useState<boolean>(false);

  // Drag-to-scrub lens state
  const trackRef = useRef<HTMLDivElement | null>(null);
  const pointerDownRef = useRef<{
    active: boolean;
    pointerId: number;
    startX: number;
    didScrub: boolean;
    rectLeft: number;
    rectWidth: number;
  }>({
    active: false,
    pointerId: -1,
    startX: 0,
    didScrub: false,
    rectLeft: 0,
    rectWidth: 0,
  });
  const suppressClickRef = useRef<boolean>(false);
  const lastHoveredRef = useRef<number | null>(null);

  const [isScrubbing, setIsScrubbing] = useState<boolean>(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [scrubLeftPx, setScrubLeftPx] = useState<number | null>(null);
  const [slotWidthPx, setSlotWidthPx] = useState<number>(0);

  useEffect(() => {
    setAvatarError(false);
  }, [userAccount]);

  useEffect(() => {
    const handleLandingVisibility = (e: Event) => {
      const detail = (e as CustomEvent<{ visible?: boolean }>).detail;
      setIsLandingShowing(Boolean(detail?.visible));
    };
    const handleOpenSettings = () => {
      if (pathname === "/play" || pathname === "/") {
        window.dispatchEvent(
          new CustomEvent("open-profile-modal", { detail: { openSettings: true } })
        );
      } else {
        router.push("/stats?open=settings");
      }
    };

    window.addEventListener("landing-visibility", handleLandingVisibility);
    window.addEventListener("open-settings-modal", handleOpenSettings);
    return () => {
      window.removeEventListener("landing-visibility", handleLandingVisibility);
      window.removeEventListener("open-settings-modal", handleOpenSettings);
    };
  }, [pathname, router]);

  useEffect(() => {
    setHasMounted(true);
    const checkState = () => {
      try {
        const plan = window.localStorage.getItem("chess_reel_plan");
        const accRaw = window.localStorage.getItem("chess_reel_account");
        let accPlan: string | undefined;
        let registered = false;
        if (accRaw) {
          try {
            const parsed = JSON.parse(accRaw);
            if (isGuestAccount(parsed)) {
              setUserAccount(null);
            } else {
              setUserAccount(parsed);
              accPlan = parsed?.plan;
              registered = Boolean(parsed?.id);
            }
          } catch {}
        } else {
          setUserAccount(null);
        }
        setIsAuthenticated(registered);
        setIsPro(plan === "premium" || accPlan === "premium");
      } catch {
        setIsAuthenticated(false);
        setIsPro(false);
      }
    };

    checkState();
    window.addEventListener("storage", checkState);
    window.addEventListener("account-updated", checkState);
    window.addEventListener("plan-updated", checkState);
    return () => {
      window.removeEventListener("storage", checkState);
      window.removeEventListener("account-updated", checkState);
      window.removeEventListener("plan-updated", checkState);
    };
  }, []);

  // Measure track slot width for smooth pill positioning
  useEffect(() => {
    const measure = () => {
      if (!trackRef.current) return;
      const width = trackRef.current.getBoundingClientRect().width;
      if (width > 0) {
        setSlotWidthPx(width / NAV_ITEMS.length);
      }
    };
    measure();
    if (typeof ResizeObserver !== "undefined" && trackRef.current) {
      const ro = new ResizeObserver(measure);
      ro.observe(trackRef.current);
      return () => ro.disconnect();
    }
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [hasMounted, isAuthenticated, pathname, isLandingShowing]);

  const activeIndex = NAV_ITEMS.findIndex(
    (item) =>
      (item.href === "/play" && (pathname === "/" || pathname === "/play")) ||
      (item.href === "/openings" && pathname?.startsWith("/openings")) ||
      (item.href === "/practice" && pathname === "/practice") ||
      (item.href === "/stats" && (pathname === "/stats" || pathname === "/profile"))
  );

  const triggerTabNavigation = useCallback(
    (href: string, e?: React.MouseEvent) => {
      haptics.trigger("button");
      if (!isAuthenticated) {
        e?.preventDefault();
        window.dispatchEvent(
          new CustomEvent("open-auth-modal", { detail: { tab: "login" } })
        );
        return;
      }
      if (href === "/stats" && (pathname === "/play" || pathname === "/")) {
        e?.preventDefault();
        window.dispatchEvent(new Event("open-profile-modal"));
        return;
      }
      if (href === "/practice" && !isPro) {
        e?.preventDefault();
        window.dispatchEvent(
          new CustomEvent("open-quota-paywall", { detail: { reason: "practice" } })
        );
        return;
      }
      if (!e) {
        router.push(href);
      }
    },
    [isAuthenticated, isPro, pathname, router]
  );

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    if (suppressClickRef.current) {
      e.preventDefault();
      suppressClickRef.current = false;
      return;
    }
    triggerTabNavigation(href, e);
  };

  const getIndexFromClientX = (clientX: number, rectLeft: number, rectWidth: number): number => {
    if (rectWidth <= 0) return Math.max(0, activeIndex);
    const relX = Math.max(0, Math.min(rectWidth - 0.01, clientX - rectLeft));
    const idx = Math.floor((relX / rectWidth) * NAV_ITEMS.length);
    return Math.max(0, Math.min(NAV_ITEMS.length - 1, idx));
  };

  const getClampedLensLeft = (clientX: number, rectLeft: number, rectWidth: number): number => {
    const slotW = rectWidth / NAV_ITEMS.length;
    const rawLeft = clientX - rectLeft - slotW / 2;
    return Math.max(0, Math.min(rectWidth - slotW, rawLeft));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    setSlotWidthPx(rect.width / NAV_ITEMS.length);
    pointerDownRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      didScrub: false,
      rectLeft: rect.left,
      rectWidth: rect.width,
    };
    const idx = getIndexFromClientX(e.clientX, rect.left, rect.width);
    lastHoveredRef.current = idx;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = pointerDownRef.current;
    if (!state.active || state.pointerId !== e.pointerId) return;

    const dx = Math.abs(e.clientX - state.startX);
    if (!state.didScrub && dx >= SCRUB_THRESHOLD_PX) {
      state.didScrub = true;
      setIsScrubbing(true);
      try {
        trackRef.current?.setPointerCapture(e.pointerId);
      } catch {}
    }

    if (!state.didScrub) return;

    const nextIdx = getIndexFromClientX(e.clientX, state.rectLeft, state.rectWidth);
    const nextLeft = getClampedLensLeft(e.clientX, state.rectLeft, state.rectWidth);
    setScrubLeftPx(nextLeft);
    setHoveredIndex(nextIdx);

    if (lastHoveredRef.current !== nextIdx) {
      lastHoveredRef.current = nextIdx;
      try {
        navigator.vibrate?.(8);
      } catch {}
    }
  };

  const finishPointerInteraction = (e: React.PointerEvent<HTMLDivElement>, cancelled: boolean) => {
    const state = pointerDownRef.current;
    if (!state.active || state.pointerId !== e.pointerId) return;

    const didScrub = state.didScrub;
    const targetIdx =
      hoveredIndex ??
      lastHoveredRef.current ??
      getIndexFromClientX(e.clientX, state.rectLeft, state.rectWidth);

    pointerDownRef.current.active = false;
    pointerDownRef.current.didScrub = false;

    try {
      if (trackRef.current?.hasPointerCapture(e.pointerId)) {
        trackRef.current.releasePointerCapture(e.pointerId);
      }
    } catch {}

    setIsScrubbing(false);
    setScrubLeftPx(null);
    setHoveredIndex(null);
    lastHoveredRef.current = null;

    if (didScrub) {
      suppressClickRef.current = true;
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 120);

      if (!cancelled) {
        const targetItem = NAV_ITEMS[targetIdx];
        if (targetItem) {
          triggerTabNavigation(targetItem.href);
        }
      }
    }
  };

  // Hide dock on admin console, reading/trust pages, unauthenticated visitors, and landing page
  if (
    !hasMounted ||
    pathname?.startsWith("/admin") ||
    pathname?.startsWith("/guides") ||
    pathname?.startsWith("/about") ||
    pathname?.startsWith("/privacy") ||
    pathname?.startsWith("/terms") ||
    pathname?.startsWith("/contact") ||
    !isAuthenticated ||
    pathname === "/" ||
    isLandingShowing
  ) {
    return null;
  }

  const displayedPillIndex = isScrubbing && hoveredIndex !== null ? hoveredIndex : activeIndex;
  const showPill = displayedPillIndex >= 0 || isScrubbing;
  const pillWidth = slotWidthPx > 0 ? slotWidthPx : 96;
  const targetLeft =
    isScrubbing && scrubLeftPx !== null
      ? scrubLeftPx
      : displayedPillIndex >= 0
      ? displayedPillIndex * pillWidth
      : 0;

  return (
    <nav
      aria-label="Bottom Navigation"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1.5rem)] max-w-[410px] pb-[env(safe-area-inset-bottom)] pointer-events-none"
    >
      {/* Floating Liquid Glass Capsule Shell */}
      <div
        className="relative pointer-events-auto rounded-full p-1.5 bg-[#12100e]/65 backdrop-blur-2xl backdrop-saturate-150 border border-white/15 shadow-[inset_0_1px_1px_rgba(255,255,255,0.22),0_12px_32px_rgba(0,0,0,0.65)]"
      >
        {/* Subtle top specular glass refraction hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-0 h-px rounded-full bg-gradient-to-r from-transparent via-white/30 to-transparent"
        />

        {/* Interactive Track (supports Tap + Horizontal Drag-to-Scrub) */}
        <div
          ref={trackRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={(e) => finishPointerInteraction(e, false)}
          onPointerCancel={(e) => finishPointerInteraction(e, true)}
          className="relative grid grid-cols-4 items-center touch-none select-none"
        >
          {/* Sliding Active Pill / Magnified Liquid Glass Lens Bubble */}
          {showPill && (
            <motion.div
              aria-hidden="true"
              initial={false}
              animate={{
                x: targetLeft,
                scale: isScrubbing ? 1.18 : 1,
                y: isScrubbing ? -2 : 0,
              }}
              transition={
                isScrubbing
                  ? {
                      x: { type: "spring", stiffness: 680, damping: 42, mass: 0.45 },
                      scale: { type: "spring", stiffness: 520, damping: 28 },
                      y: { type: "spring", stiffness: 520, damping: 28 },
                    }
                  : LENS_SPRING
              }
              style={{
                width: `${pillWidth}px`,
                backgroundImage: isScrubbing
                  ? "radial-gradient(circle at 35% 22%, rgba(255,255,255,0.32) 0%, rgba(194,155,120,0.16) 46%, rgba(255,255,255,0.06) 100%)"
                  : undefined,
              }}
              className={`pointer-events-none absolute top-0 bottom-0 left-0 rounded-full z-0 ${
                isScrubbing
                  ? "border border-white/35 backdrop-blur-md shadow-[0_10px_28px_rgba(0,0,0,0.55),inset_0_1px_1.5px_rgba(255,255,255,0.45),inset_0_-2px_6px_rgba(194,155,120,0.18)]"
                  : "bg-white/12 border border-white/15 shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.2)]"
              }`}
            />
          )}

          {NAV_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            const isActive = idx === activeIndex;
            const isLensHovered = isScrubbing && hoveredIndex === idx;
            const isHighlighted = isScrubbing ? isLensHovered : isActive;

            const isProfile = item.name === "Profile";
            const rawImage =
              userAccount?.image || userAccount?.avatarUrl || userAccount?.avatar;
            const userImage = isSafeImageSrc(rawImage) ? rawImage : null;

            return (
              <Link
                key={item.href}
                href={item.href}
                draggable={false}
                data-testid={`bottom-nav-${item.name.toLowerCase()}`}
                data-nav-item={item.name.toLowerCase()}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`relative z-10 h-11 rounded-full flex flex-col items-center justify-center gap-0.5 transition-colors select-none group cursor-pointer ${
                  isHighlighted
                    ? "text-[#c29b78]"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                <label
                  htmlFor="doomchess-taptic-switch"
                  className="contents cursor-pointer"
                >
                  <motion.div
                    animate={{
                      scale: isLensHovered ? 1.12 : 1,
                      y: isLensHovered ? -1 : 0,
                    }}
                    transition={LENS_SPRING}
                    className="flex flex-col items-center justify-center gap-0.5"
                  >
                    <div className="relative flex items-center justify-center">
                      {isProfile ? (
                        userImage && !avatarError ? (
                          <img
                            src={userImage}
                            alt="Profile"
                            draggable={false}
                            data-testid="bottom-nav-profile-avatar"
                            onError={() => setAvatarError(true)}
                            className={`w-5 h-5 rounded-full object-cover transition-all ${
                              isPro
                                ? "ring-1.5 ring-[#c29b78] shadow-[0_0_6px_rgba(194,155,120,0.35)]"
                                : isHighlighted
                                ? "ring-1.5 ring-[#c29b78]"
                                : "ring-1 ring-white/25"
                            }`}
                          />
                        ) : (
                          <div
                            data-testid="bottom-nav-profile-avatar"
                            className={`w-5 h-5 rounded-full flex items-center justify-center transition-all ${
                              isPro
                                ? "ring-1.5 ring-[#c29b78] text-[#c29b78] shadow-[0_0_6px_rgba(194,155,120,0.35)]"
                                : isHighlighted
                                ? "ring-1.5 ring-[#c29b78] text-[#c29b78]"
                                : "ring-1 ring-white/25 text-zinc-400 group-hover:text-zinc-200"
                            }`}
                          >
                            <User className="w-3.5 h-3.5" strokeWidth={1.75} />
                          </div>
                        )
                      ) : (
                        <Icon
                          className={`w-4 h-4 transition-colors duration-200 ${
                            isHighlighted
                              ? "stroke-[2.2] text-[#c29b78]"
                              : "stroke-[1.8] text-zinc-400 group-hover:text-zinc-200"
                          }`}
                        />
                      )}
                      {hasMounted && item.href === "/practice" && !isPro && (
                        <span
                          data-testid="bottom-nav-practice-lock"
                          className="absolute -top-1.5 -right-4 px-1 py-[1px] text-[8px] font-bold tracking-widest uppercase rounded-full bg-[#c29b78]/15 text-[#c29b78] border border-[#c29b78]/30"
                          title="Pro only"
                        >
                          PRO
                        </span>
                      )}
                    </div>

                    <span
                      className={`text-[10px] tracking-wider uppercase leading-none transition-colors ${
                        isHighlighted
                          ? "font-semibold text-[#c29b78]"
                          : "font-medium text-zinc-400 group-hover:text-zinc-200"
                      }`}
                    >
                      {item.name}
                    </span>
                  </motion.div>
                </label>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
