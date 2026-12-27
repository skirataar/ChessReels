"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight, Lock } from "lucide-react";
import { OPENINGS, isOpeningUnlocked, type Opening } from "@/lib/openings";
import {
  getOpeningStageSummary,
  loadAndSyncOpeningProgress,
  readLocalOpeningProgress,
  type OpeningProgressMap,
} from "@/lib/openingProgress";
import { isGuestAccount } from "@/lib/guestAccount";
import { useTierQuota } from "@/lib/useTierQuota";
import { QuotaPaywallModal } from "@/components/QuotaPaywallModal";

type SideFilter = "all" | "w" | "b";

function SideSwatch({ side }: { side: "w" | "b" }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block w-2.5 h-2.5 rounded-sm shrink-0 ${
        side === "w"
          ? "bg-[#f0d9b5] border border-white/40"
          : "bg-[#1a1816] border border-white/30"
      }`}
    />
  );
}

export default function OpeningsPage() {
  const [sideFilter, setSideFilter] = useState<SideFilter>("all");
  const [progressMap, setProgressMap] = useState<OpeningProgressMap>({});
  const [hasMounted, setHasMounted] = useState(false);
  const [account, setAccount] = useState<{ id?: string; plan?: string; isPro?: boolean } | null>(null);
  const [isPaywallOpen, setIsPaywallOpen] = useState(false);

  const readAccount = useCallback(() => {
    try {
      const raw = window.localStorage.getItem("chess_reel_account");
      if (!raw) {
        setAccount(null);
        return;
      }
      const parsed = JSON.parse(raw);
      if (isGuestAccount(parsed) || !parsed?.id) {
        setAccount(null);
        return;
      }
      setAccount(parsed);
    } catch {
      setAccount(null);
    }
  }, []);

  useEffect(() => {
    setHasMounted(true);
    readAccount();
    setProgressMap(readLocalOpeningProgress());
    loadAndSyncOpeningProgress().then((merged) => {
      setProgressMap(merged);
    });

    const handleProgressUpdate = (e: Event) => {
      const custom = e as CustomEvent<OpeningProgressMap>;
      if (custom.detail) {
        setProgressMap(custom.detail);
      } else {
        setProgressMap(readLocalOpeningProgress());
      }
    };

    window.addEventListener("opening-progress-updated", handleProgressUpdate);
    window.addEventListener("account-updated", readAccount);
    window.addEventListener("plan-updated", readAccount);
    window.addEventListener("storage", readAccount);
    return () => {
      window.removeEventListener("opening-progress-updated", handleProgressUpdate);
      window.removeEventListener("account-updated", readAccount);
      window.removeEventListener("plan-updated", readAccount);
      window.removeEventListener("storage", readAccount);
    };
  }, [readAccount]);

  const { isPro, refreshSubscription } = useTierQuota(
    account?.id || "guest_openings",
    account?.plan
  );

  // Guests are strictly non-Pro; prevent SSR mismatch before mount
  const effectiveIsPro = hasMounted && Boolean(account?.id) && isPro;

  const filteredOpenings = useMemo(() => {
    if (sideFilter === "all") return OPENINGS;
    return OPENINGS.filter((opening) => opening.side === sideFilter);
  }, [sideFilter]);

  const handleLockedClick = () => {
    setIsPaywallOpen(true);
  };

  const getOpeningStats = (opening: Opening) => {
    if (!hasMounted) {
      return { masteredCount: 0, completedStages: 0, totalStages: opening.lines.length * 3, percent: 0 };
    }
    return getOpeningStageSummary(
      progressMap,
      opening.slug,
      opening.lines.map((line) => line.id)
    );
  };

  return (
    <div className="min-h-screen w-full bg-[#0a0908] text-[#f5f5f5] selection:bg-[#c29b78] selection:text-[#0a0908]">
      <div className="max-w-3xl mx-auto px-4 pt-8 sm:pt-12 pb-28">
        {/* Minimalist Header */}
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#f5f5f5]">
              Openings
            </h1>
            <p className="text-sm text-zinc-500 mt-1">
              Master lines move by move
            </p>
          </div>

          {/* Sleek Segmented Pill Toggle: All | White | Black */}
          <div
            role="tablist"
            aria-label="Filter openings by side"
            className="relative inline-grid grid-cols-3 p-1 rounded-full bg-white/5 border border-white/[0.07] w-full sm:w-auto sm:min-w-[236px]"
          >
            {(
              [
                { value: "all", label: "All" },
                { value: "w", label: "White" },
                { value: "b", label: "Black" },
              ] as const
            ).map((opt) => {
              const active = sideFilter === opt.value;
              return (
                <button
                  key={opt.value}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSideFilter(opt.value)}
                  className={`relative z-10 h-8 px-4 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    active ? "text-[#f5f5f5]" : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="openings-filter-pill"
                      transition={{ type: "spring", stiffness: 480, damping: 36 }}
                      className="absolute inset-0 rounded-full bg-white/12 border border-white/10"
                    />
                  )}
                  <span className="relative z-10">{opt.label}</span>
                </button>
              );
            })}
          </div>
        </header>

        {/* Minimalist Opening Rows */}
        <section className="rounded-2xl bg-[#11100e]/60 border border-white/[0.07] divide-y divide-white/[0.07] overflow-hidden">
          {filteredOpenings.map((opening) => {
            const unlocked = isOpeningUnlocked(opening, effectiveIsPro);
            const totalLines = opening.lines.length;
            const stats = getOpeningStats(opening);
            const isOpeningMastered = stats.masteredCount === totalLines && totalLines > 0;

            const rowContent = (
              <div className="flex items-center justify-between gap-4 px-4 sm:px-5 py-4">
                {/* Left: Side dot, Name, ECO + line count */}
                <div className="flex items-center gap-3.5 min-w-0">
                  <SideSwatch side={opening.side} />
                  <div className="min-w-0">
                    <div className="text-[15px] font-medium text-[#f5f5f5] truncate">
                      {opening.name}
                    </div>
                    <div className="flex items-center gap-2 mt-0.5 text-xs text-zinc-500">
                      <span className="font-mono text-zinc-400">{opening.eco}</span>
                      <span
                        aria-hidden="true"
                        className="w-1 h-1 rounded-full bg-zinc-700"
                      />
                      <span>{totalLines} lines</span>
                    </div>
                  </div>
                </div>

                {/* Right: Progress + Chevron (Unlocked) OR Lock + PRO pill (Locked) */}
                {unlocked ? (
                  <div className="flex items-center gap-3.5 shrink-0">
                    <div className="flex flex-col items-end gap-1.5">
                      <div className="flex items-center gap-2">
                        {isOpeningMastered && (
                          <span className="inline-flex items-center gap-0.5" aria-label="All lines mastered">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#c29b78]" />
                            <span className="w-1.5 h-1.5 rounded-full bg-[#c29b78]" />
                            <span className="w-1.5 h-1.5 rounded-full bg-[#c29b78]" />
                          </span>
                        )}
                        <span className="font-mono text-xs text-zinc-400 leading-none">
                          {stats.masteredCount}/{totalLines}
                        </span>
                      </div>
                      <div className="w-14 h-[2px] rounded-full bg-white/[0.08] overflow-hidden">
                        <div
                          style={{ width: `${stats.percent}%` }}
                          className="h-full rounded-full bg-[#c29b78] transition-all duration-300"
                        />
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-zinc-600 group-hover:text-[#c29b78] group-hover:translate-x-0.5 transition-all" />
                  </div>
                ) : (
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold tracking-wider uppercase text-[#c29b78] border border-[#c29b78]/30 bg-[#c29b78]/5">
                      PRO
                    </span>
                    <Lock className="w-3.5 h-3.5 text-zinc-400" strokeWidth={1.9} />
                  </div>
                )}
              </div>
            );

            if (unlocked) {
              return (
                <Link
                  key={opening.slug}
                  href={`/openings/${opening.slug}`}
                  className="group block bg-transparent hover:bg-[#171512] transition-colors"
                >
                  {rowContent}
                </Link>
              );
            }

            return (
              <button
                key={opening.slug}
                type="button"
                onClick={handleLockedClick}
                className="group block w-full text-left bg-transparent hover:bg-[#171512] opacity-65 hover:opacity-90 transition-all cursor-pointer"
              >
                {rowContent}
              </button>
            );
          })}
        </section>
      </div>

      {/* Razorpay Pro Paywall Modal */}
      <QuotaPaywallModal
        isOpen={isPaywallOpen}
        onClose={() => setIsPaywallOpen(false)}
        onUpgradeComplete={async () => {
          await refreshSubscription();
          readAccount();
          setIsPaywallOpen(false);
        }}
        userId={account?.id}
        resetsInMs={0}
        reason="openings"
      />
    </div>
  );
}
