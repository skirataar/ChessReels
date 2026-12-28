"use client";

import React, { useState, useEffect, useMemo, useCallback, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Lock, Search, X } from "lucide-react";
import { OPENINGS, isOpeningUnlocked, type Opening, type OpeningDifficulty } from "@/lib/openings";
import {
  getOpeningStageSummary,
  loadAndSyncOpeningProgress,
  readLocalOpeningProgress,
  type OpeningProgressMap,
} from "@/lib/openingProgress";
import { isGuestAccount } from "@/lib/guestAccount";
import { useTierQuota } from "@/lib/useTierQuota";
import { QuotaPaywallModal } from "@/components/QuotaPaywallModal";

type SideFilter = "w" | "b";

const IOS_EASE = [0.22, 1, 0.36, 1] as const;
const IOS_SPRING = { type: "spring" as const, stiffness: 380, damping: 32 };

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

function DifficultyIndicator({ difficulty }: { difficulty: OpeningDifficulty }) {
  const level = difficulty === "Beginner" ? 1 : difficulty === "Intermediate" ? 2 : 3;
  const bars = ["h-1.5", "h-2.5", "h-3.5"] as const;

  return (
    <span className="inline-flex items-center gap-1.5" title={`Difficulty: ${difficulty}`}>
      <span aria-hidden="true" className="inline-flex items-end gap-[2px]">
        {bars.map((heightClass, idx) => (
          <span
            key={heightClass}
            className={`w-[3px] rounded-full ${heightClass} ${
              idx < level ? "bg-[#c29b78]" : "bg-white/15"
            }`}
          />
        ))}
      </span>
      <span className="text-zinc-400">{difficulty}</span>
    </span>
  );
}

export default function OpeningsPage() {
  const [sideFilter, setSideFilter] = useState<SideFilter>("w");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement | null>(null);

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

  useEffect(() => {
    if (isSearchOpen) {
      const timer = window.setTimeout(() => {
        searchInputRef.current?.focus();
      }, 60);
      return () => window.clearTimeout(timer);
    }
  }, [isSearchOpen]);

  const closeSearch = useCallback(() => {
    setSearchQuery("");
    setIsSearchOpen(false);
  }, []);

  const { isPro, refreshSubscription } = useTierQuota(
    account?.id || "guest_openings",
    account?.plan
  );

  // Guests are strictly non-Pro; prevent SSR mismatch before mount
  const effectiveIsPro = hasMounted && Boolean(account?.id) && isPro;

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const isSearching = normalizedQuery.length > 0;

  const filteredOpenings = useMemo(() => {
    if (isSearching) {
      return OPENINGS.filter(
        (opening) =>
          opening.name.toLowerCase().includes(normalizedQuery) ||
          opening.eco.toLowerCase().includes(normalizedQuery)
      );
    }
    return OPENINGS.filter((opening) => opening.side === sideFilter);
  }, [isSearching, normalizedQuery, sideFilter]);

  const groupedSections = useMemo(() => {
    const repertoire = filteredOpenings.filter(
      (opening) => (opening.category ?? "repertoire") === "repertoire"
    );
    const counters = filteredOpenings.filter(
      (opening) => opening.category === "counter"
    );
    const showHeaders = repertoire.length > 0 && counters.length > 0;

    return [
      { id: "repertoire", label: "REPERTOIRE", items: repertoire, showHeader: showHeaders },
      { id: "counter", label: "COUNTERS", items: counters, showHeader: showHeaders },
    ].filter((section) => section.items.length > 0);
  }, [filteredOpenings]);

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
        {/* Minimalist iOS-style Header */}
        <header className="mb-7 space-y-5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#f5f5f5]">
                Openings
              </h1>
              <p className="text-sm text-zinc-500 mt-1">
                Master lines move by move
              </p>
            </div>

            {/* Animated Expanding Search Pill / Button */}
            <div className="flex items-center justify-end shrink-0">
              <AnimatePresence mode="wait" initial={false}>
                {isSearchOpen ? (
                  <motion.div
                    key="search-expanded"
                    initial={{ width: 36, opacity: 0.4 }}
                    animate={{ width: 236, opacity: 1 }}
                    exit={{ width: 36, opacity: 0 }}
                    transition={IOS_SPRING}
                    className="flex items-center h-9 px-3 rounded-full bg-[#12100e]/85 backdrop-blur-xl border border-white/15 shadow-[0_8px_24px_rgba(0,0,0,0.45)] overflow-hidden"
                  >
                    <Search className="w-3.5 h-3.5 text-[#c29b78] shrink-0 mr-2" />
                    <input
                      ref={searchInputRef}
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Escape") {
                          e.preventDefault();
                          closeSearch();
                        }
                      }}
                      placeholder="Search openings or ECO..."
                      aria-label="Search openings or ECO"
                      className="w-full bg-transparent text-xs text-[#f5f5f5] placeholder:text-zinc-500 focus:outline-none min-w-0"
                    />
                    <button
                      type="button"
                      onClick={closeSearch}
                      aria-label="Close search"
                      className="ml-1.5 w-5 h-5 rounded-full inline-flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 active:scale-95 transition-all shrink-0 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </motion.div>
                ) : (
                  <motion.button
                    key="search-collapsed"
                    type="button"
                    onClick={() => setIsSearchOpen(true)}
                    aria-label="Search openings"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    transition={IOS_SPRING}
                    className="w-9 h-9 rounded-full bg-white/[0.06] hover:bg-white/[0.1] border border-white/10 flex items-center justify-center text-zinc-300 hover:text-[#c29b78] active:scale-[0.97] transition-colors cursor-pointer"
                  >
                    <Search className="w-4 h-4" strokeWidth={1.9} />
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Two-Option iOS Segmented Control: White | Black */}
          <div className="flex items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Filter openings by side"
              className={`relative inline-grid grid-cols-2 p-1 rounded-full bg-[#12100e]/80 backdrop-blur-xl border border-white/[0.07] w-full sm:w-auto sm:min-w-[200px] transition-opacity ${
                isSearching ? "opacity-50" : "opacity-100"
              }`}
            >
              {(
                [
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
                    onClick={() => {
                      setSideFilter(opt.value);
                      if (isSearching) setSearchQuery("");
                    }}
                    className={`relative z-10 h-8 px-5 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap active:scale-[0.97] ${
                      active ? "text-[#f5f5f5]" : "text-zinc-500 hover:text-zinc-300"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="openings-filter-pill"
                        transition={IOS_SPRING}
                        className="absolute inset-0 rounded-full bg-white/12 border border-white/12 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      <SideSwatch side={opt.value} />
                      <span>{opt.label}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            {isSearching && (
              <span className="text-xs font-mono tabular-nums text-zinc-500 shrink-0">
                {filteredOpenings.length} {filteredOpenings.length === 1 ? "match" : "matches"}
              </span>
            )}
          </div>
        </header>

        {/* Minimalist Opening Rows with Staggered Fade-Up */}
        {filteredOpenings.length === 0 ? (
          <div className="rounded-2xl bg-[#12100e]/80 backdrop-blur-xl border border-white/[0.06] px-5 py-12 text-center">
            <p className="text-sm text-zinc-400">
              No openings matching &ldquo;{searchQuery.trim()}&rdquo;
            </p>
            <button
              type="button"
              onClick={closeSearch}
              className="mt-3 text-xs font-medium text-[#c29b78] hover:text-[#dfb892] transition-colors cursor-pointer"
            >
              Clear search
            </button>
          </div>
        ) : (
          <div
            key={isSearching ? `search-${normalizedQuery}` : `side-${sideFilter}`}
            className="space-y-6"
          >
            {groupedSections.map((section, sectionIdx) => {
              const baseIdx = groupedSections
                .slice(0, sectionIdx)
                .reduce((acc, s) => acc + s.items.length, 0);

              return (
                <div key={section.id}>
                  {section.showHeader && (
                    <div className="flex items-center gap-3 px-1 mb-2.5">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
                        {section.label}
                      </span>
                      <div className="h-px flex-1 bg-white/[0.06]" />
                      <span className="font-mono tabular-nums text-[10px] text-zinc-600">
                        {section.items.length}
                      </span>
                    </div>
                  )}

                  <section className="rounded-2xl bg-[#12100e]/80 backdrop-blur-xl border border-white/[0.06] divide-y divide-white/[0.06] overflow-hidden shadow-[0_12px_36px_rgba(0,0,0,0.4)]">
                    {section.items.map((opening, itemIdx) => {
                      const idx = baseIdx + itemIdx;
                      const unlocked = isOpeningUnlocked(opening, effectiveIsPro);
                      const totalLines = opening.lines.length;
                      const stats = getOpeningStats(opening);
                      const isOpeningMastered =
                        stats.masteredCount === totalLines && totalLines > 0;

                      const rowContent = (
                        <div className="flex items-center justify-between gap-4 px-4 sm:px-5 py-4">
                          {/* Left: Side dot, Name, Difficulty + line count */}
                          <div className="flex items-center gap-3.5 min-w-0">
                            <SideSwatch side={opening.side} />
                            <div className="min-w-0">
                              <div className="text-[15px] font-medium tracking-tight text-[#f5f5f5] truncate">
                                {opening.name}
                              </div>
                              <div className="flex items-center gap-2 mt-0.5 text-xs text-zinc-500">
                                <DifficultyIndicator difficulty={opening.difficulty} />
                                <span
                                  aria-hidden="true"
                                  className="w-1 h-1 rounded-full bg-zinc-700"
                                />
                                <span className="tabular-nums">{totalLines} lines</span>
                                {isSearching && (
                                  <>
                                    <span
                                      aria-hidden="true"
                                      className="w-1 h-1 rounded-full bg-zinc-700"
                                    />
                                    <span>{opening.side === "w" ? "White" : "Black"}</span>
                                  </>
                                )}
                              </div>
                            </div>
                          </div>

                          {/* Right: Progress + Chevron (Unlocked) OR Lock + PRO pill (Locked) */}
                          {unlocked ? (
                            <div className="flex items-center gap-3.5 shrink-0">
                              <div className="flex flex-col items-end gap-1.5">
                                <div className="flex items-center gap-2">
                                  {isOpeningMastered && (
                                    <span
                                      className="inline-flex items-center gap-0.5"
                                      aria-label="All lines mastered"
                                    >
                                      <span className="w-1.5 h-1.5 rounded-full bg-[#c29b78]" />
                                      <span className="w-1.5 h-1.5 rounded-full bg-[#c29b78]" />
                                      <span className="w-1.5 h-1.5 rounded-full bg-[#c29b78]" />
                                    </span>
                                  )}
                                  <span className="font-mono tabular-nums text-xs text-zinc-400 leading-none">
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

                      return (
                        <motion.div
                          key={opening.slug}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.22,
                            delay: Math.min(idx * 0.025, 0.25),
                            ease: IOS_EASE,
                          }}
                        >
                          {unlocked ? (
                            <Link
                              href={`/openings/${opening.slug}`}
                              className="group block bg-transparent hover:bg-[#191613] active:scale-[0.985] transition-all"
                            >
                              {rowContent}
                            </Link>
                          ) : (
                            <button
                              type="button"
                              onClick={handleLockedClick}
                              className="group block w-full text-left bg-transparent hover:bg-[#191613] opacity-65 hover:opacity-90 active:scale-[0.985] transition-all cursor-pointer"
                            >
                              {rowContent}
                            </button>
                          )}
                        </motion.div>
                      );
                    })}
                  </section>
                </div>
              );
            })}
          </div>
        )}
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
