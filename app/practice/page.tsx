"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import {
  ChevronRight,
  CircleDot,
  Crosshair,
  Eye,
  Flame,
  GitFork,
  Hourglass,
  Lock,
  Shield,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";
import type { PuzzleData } from "@/components/PuzzleCard";
import { PracticeTrainer } from "@/components/PracticeTrainer";
import { QuotaPaywallModal } from "@/components/QuotaPaywallModal";
import { isGuestAccount } from "@/lib/guestAccount";
import { useTierQuota } from "@/lib/useTierQuota";

interface MotifStat {
  attempted: number;
  solved: number;
}

type PracticeStatsMap = Record<string, MotifStat>;

const STATS_STORAGE_KEY = "doomchess_practice_stats_v1";

interface PracticeMotif {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}

const PRACTICE_MOTIFS: PracticeMotif[] = [
  { id: "mateIn1", label: "Mate in 1", icon: Crosshair },
  { id: "mateIn2", label: "Mate in 2", icon: Flame },
  { id: "fork", label: "Fork", icon: GitFork },
  { id: "pin", label: "Pin", icon: Target },
  { id: "skewer", label: "Skewer", icon: Zap },
  { id: "discoveredAttack", label: "Discovered Attack", icon: Eye },
  { id: "backRankMate", label: "Back Rank", icon: Shield },
  { id: "hangingPiece", label: "Hanging Piece", icon: CircleDot },
  { id: "endgame", label: "Endgame", icon: Hourglass },
  { id: "crushing", label: "Crushing", icon: Sparkles },
];

type RatingBracketId = "all" | "beginner" | "club" | "master";

const RATING_BRACKETS: Array<{
  id: RatingBracketId;
  label: string;
  min: number;
  max: number;
  meta: string;
}> = [
  { id: "all", label: "All", min: 800, max: 2400, meta: "ELO 800-2400" },
  { id: "beginner", label: "800-1400", min: 800, max: 1400, meta: "ELO 800-1400" },
  { id: "club", label: "1400-1900", min: 1400, max: 1900, meta: "ELO 1400-1900" },
  { id: "master", label: "1900+", min: 1900, max: 2600, meta: "ELO 1900+" },
];

const FALLBACK_PRACTICE_PUZZLE: PuzzleData = {
  id: "practice_default",
  fen: "r1bqkb1r/pppp1ppp/2n5/4p3/2B1n3/5N2/PPPP1PPP/RNBQ1RK1 w kq - 0 5",
  moves: "d2d4 e5d4 f1e1",
  rating: 1200,
  ratingDeviation: 75,
  popularity: 95,
  nbPlays: 120,
  themes: "opening pin fork",
  gameUrl: "https://lichess.org",
  openingTags: "Italian Game",
};

function readPracticeStats(): PracticeStatsMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STATS_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as PracticeStatsMap) : {};
  } catch {
    return {};
  }
}

function savePracticeStats(stats: PracticeStatsMap): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STATS_STORAGE_KEY, JSON.stringify(stats));
  } catch {}
}

export default function PracticePage() {
  const [hasMounted, setHasMounted] = useState(false);
  const [account, setAccount] = useState<{ id?: string; plan?: string; isPro?: boolean } | null>(null);
  const [isPaywallOpen, setIsPaywallOpen] = useState(false);

  const [bracketId, setBracketId] = useState<RatingBracketId>("all");
  const [activeMotif, setActiveMotif] = useState<PracticeMotif | null>(null);
  const [currentPuzzle, setCurrentPuzzle] = useState<PuzzleData | null>(null);
  const [isLoadingPuzzle, setIsLoadingPuzzle] = useState(false);
  const [statsMap, setStatsMap] = useState<PracticeStatsMap>({});
  const [sessionStreak, setSessionStreak] = useState(0);

  const activeBracket =
    RATING_BRACKETS.find((b) => b.id === bracketId) || RATING_BRACKETS[0];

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
    setStatsMap(readPracticeStats());

    const handlePaywall = () => setIsPaywallOpen(true);
    window.addEventListener("open-quota-paywall", handlePaywall);
    window.addEventListener("account-updated", readAccount);
    window.addEventListener("plan-updated", readAccount);
    window.addEventListener("storage", readAccount);
    return () => {
      window.removeEventListener("open-quota-paywall", handlePaywall);
      window.removeEventListener("account-updated", readAccount);
      window.removeEventListener("plan-updated", readAccount);
      window.removeEventListener("storage", readAccount);
    };
  }, [readAccount]);

  const { isPro, refreshSubscription } = useTierQuota(
    account?.id || "guest_practice",
    account?.plan
  );

  const effectiveIsPro = hasMounted && Boolean(account?.id) && isPro;

  const fetchMotifPuzzle = useCallback(
    async (motifId: string, minRating: number, maxRating: number, excludeId?: string) => {
      setIsLoadingPuzzle(true);
      try {
        const params = new URLSearchParams({
          themes: motifId,
          minRating: String(minRating),
          maxRating: String(maxRating),
        });
        if (excludeId) params.set("excludeIds", excludeId);

        const res = await fetch(`/api/puzzle/random?${params.toString()}`, {
          cache: "no-store",
        });
        if (res.ok) {
          const data = (await res.json()) as PuzzleData;
          setCurrentPuzzle(data);
          return;
        }

        const fallbackRes = await fetch(
          `/api/puzzle/random?minRating=${minRating}&maxRating=${maxRating}`,
          { cache: "no-store" }
        );
        if (fallbackRes.ok) {
          const data = (await fallbackRes.json()) as PuzzleData;
          setCurrentPuzzle(data);
          return;
        }
        setCurrentPuzzle(FALLBACK_PRACTICE_PUZZLE);
      } catch {
        setCurrentPuzzle(FALLBACK_PRACTICE_PUZZLE);
      } finally {
        setIsLoadingPuzzle(false);
      }
    },
    []
  );

  const handleSelectMotif = (motif: PracticeMotif) => {
    if (!effectiveIsPro) {
      setIsPaywallOpen(true);
      return;
    }
    setActiveMotif(motif);
    setSessionStreak(0);
    fetchMotifPuzzle(motif.id, activeBracket.min, activeBracket.max);
  };

  const handlePuzzleResult = useCallback((solved: boolean, motifId: string) => {
    setStatsMap((prev) => {
      const existing = prev[motifId] || { attempted: 0, solved: 0 };
      const updated: PracticeStatsMap = {
        ...prev,
        [motifId]: {
          attempted: existing.attempted + 1,
          solved: existing.solved + (solved ? 1 : 0),
        },
      };
      savePracticeStats(updated);
      return updated;
    });
    setSessionStreak((s) => (solved ? s + 1 : 0));
  }, []);

  // Focused Active Practice Board View
  if (activeMotif && effectiveIsPro) {
    return (
      <div className="min-h-screen w-full bg-[#0a0908] text-[#f5f5f5] selection:bg-[#c29b78] selection:text-[#0a0908]">
        <PracticeTrainer
          motifId={activeMotif.id}
          motifLabel={activeMotif.label}
          puzzle={currentPuzzle}
          isLoading={isLoadingPuzzle}
          streak={sessionStreak}
          onBack={() => {
            setActiveMotif(null);
            setCurrentPuzzle(null);
          }}
          onResult={handlePuzzleResult}
          onNextPuzzle={() =>
            fetchMotifPuzzle(
              activeMotif.id,
              activeBracket.min,
              activeBracket.max,
              currentPuzzle?.id
            )
          }
        />
      </div>
    );
  }

  // Minimalist Practice Hub (aligned with /openings)
  return (
    <div className="min-h-screen w-full bg-[#0a0908] text-[#f5f5f5] selection:bg-[#c29b78] selection:text-[#0a0908]">
      <div className="max-w-3xl mx-auto px-4 pt-8 sm:pt-12 pb-28">
        {/* Minimalist Header */}
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#f5f5f5]">
              Practice
            </h1>
            <p className="text-sm text-zinc-500 mt-1">
              Targeted tactical drills
            </p>
          </div>

          {/* Low-Profile Segmented Elo Pill Bar */}
          <div
            role="tablist"
            aria-label="Filter puzzles by Elo rating"
            className="inline-flex items-center p-1 rounded-full bg-white/5 border border-white/[0.07] overflow-x-auto max-w-full scrollbar-none"
          >
            {RATING_BRACKETS.map((bracket) => {
              const active = bracketId === bracket.id;
              return (
                <button
                  key={bracket.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setBracketId(bracket.id)}
                  className={`relative z-10 h-8 px-3 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active ? "text-[#c29b78]" : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="practice-bracket-pill"
                      transition={{ type: "spring", stiffness: 480, damping: 36 }}
                      className="absolute inset-0 rounded-full bg-white/12 border border-white/10"
                    />
                  )}
                  <span className="relative z-10">{bracket.label}</span>
                </button>
              );
            })}
          </div>
        </header>

        {/* Minimalist Motif / Drill Rows */}
        <section className="rounded-2xl bg-[#11100e]/60 border border-white/[0.07] divide-y divide-white/[0.07] overflow-hidden">
          {PRACTICE_MOTIFS.map((motif) => {
            const Icon = motif.icon;
            const stat = hasMounted ? statsMap[motif.id] : undefined;
            const attempted = stat?.attempted || 0;
            const solved = stat?.solved || 0;
            const accuracy = attempted > 0 ? Math.round((solved / attempted) * 100) : 0;

            return (
              <button
                key={motif.id}
                type="button"
                onClick={() => handleSelectMotif(motif)}
                className={`group w-full text-left flex items-center justify-between gap-4 px-4 sm:px-5 py-4 transition-colors cursor-pointer ${
                  effectiveIsPro
                    ? "bg-transparent hover:bg-[#171512]"
                    : "bg-transparent hover:bg-[#171512] opacity-65 hover:opacity-90"
                }`}
              >
                {/* Left: Subtle 16px vector icon, Name, compact Elo tag */}
                <div className="flex items-center gap-3.5 min-w-0">
                  <Icon
                    className={`w-4 h-4 shrink-0 transition-colors ${
                      effectiveIsPro
                        ? "text-zinc-400 group-hover:text-[#c29b78]"
                        : "text-zinc-500"
                    }`}
                    strokeWidth={1.8}
                  />
                  <div className="min-w-0">
                    <div className="text-[15px] font-medium text-[#f5f5f5] truncate">
                      {motif.label}
                    </div>
                    <div className="font-mono text-xs text-zinc-500 mt-0.5">
                      {activeBracket.meta}
                    </div>
                  </div>
                </div>

                {/* Right: Minimal progress indicator + Chevron OR PRO + Lock */}
                {effectiveIsPro ? (
                  <div className="flex items-center gap-3.5 shrink-0">
                    <div className="flex flex-col items-end gap-1.5">
                      <span className="font-mono text-xs text-zinc-400 leading-none">
                        {attempted > 0 ? `${accuracy}%` : "0/0"}
                      </span>
                      <div className="w-14 h-[2px] rounded-full bg-white/[0.08] overflow-hidden">
                        <div
                          style={{ width: `${accuracy}%` }}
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
        reason="practice"
      />
    </div>
  );
}
