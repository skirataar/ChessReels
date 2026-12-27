"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  Layers,
  Sparkles,
} from "lucide-react";
import { OPENINGS, type Opening } from "@/lib/openings";
import {
  loadAndSyncOpeningProgress,
  readLocalOpeningProgress,
  type OpeningProgressMap,
} from "@/lib/openingProgress";

type SideFilter = "w" | "b";

function DifficultyPill({ difficulty }: { difficulty: Opening["difficulty"] }) {
  const styles: Record<Opening["difficulty"], string> = {
    Beginner: "bg-emerald-500/10 text-emerald-400 border-emerald-500/25",
    Intermediate: "bg-[#c29b78]/12 text-[#c29b78] border-[#c29b78]/30",
    Club: "bg-amber-500/10 text-amber-300 border-amber-500/25",
  };
  return (
    <span
      className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider border ${styles[difficulty]}`}
    >
      {difficulty}
    </span>
  );
}

function SideSwatch({ side }: { side: "w" | "b" }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block w-2.5 h-2.5 rounded-[3px] shrink-0 ${
        side === "w"
          ? "bg-[#f0d9b5] border border-white/40 shadow-[0_0_6px_rgba(240,217,181,0.3)]"
          : "bg-[#1a1816] border border-white/35"
      }`}
    />
  );
}

export default function OpeningsPage() {
  const [sideFilter, setSideFilter] = useState<SideFilter>("w");
  const [progressMap, setProgressMap] = useState<OpeningProgressMap>({});
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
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
    return () => {
      window.removeEventListener("opening-progress-updated", handleProgressUpdate);
    };
  }, []);

  const filteredOpenings = useMemo(
    () => OPENINGS.filter((opening) => opening.side === sideFilter),
    [sideFilter]
  );

  const totalLinesAll = useMemo(
    () => OPENINGS.reduce((sum, op) => sum + op.lines.length, 0),
    []
  );

  const masteredLinesAll = useMemo(() => {
    if (!hasMounted) return 0;
    return OPENINGS.reduce((sum, op) => {
      const mastered = new Set(progressMap[op.slug] || []);
      return sum + op.lines.filter((line) => mastered.has(line.id)).length;
    }, 0);
  }, [hasMounted, progressMap]);

  const sideStats = useMemo(() => {
    const compute = (side: SideFilter) => {
      const list = OPENINGS.filter((op) => op.side === side);
      const total = list.reduce((sum, op) => sum + op.lines.length, 0);
      const mastered = hasMounted
        ? list.reduce((sum, op) => {
            const set = new Set(progressMap[op.slug] || []);
            return sum + op.lines.filter((l) => set.has(l.id)).length;
          }, 0)
        : 0;
      return { total, mastered };
    };
    return { w: compute("w"), b: compute("b") };
  }, [hasMounted, progressMap]);

  const overallPercent =
    totalLinesAll > 0 ? Math.round((masteredLinesAll / totalLinesAll) * 100) : 0;

  return (
    <div className="min-h-screen w-full bg-[#0a0908] text-[#f5f5f5] pb-28 relative overflow-x-hidden selection:bg-[#c29b78] selection:text-[#0a0908]">
      {/* Subtle obsidian & brushed-gold ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[560px] h-[300px] rounded-full bg-gradient-to-b from-[#c29b78]/14 via-[#c29b78]/4 to-transparent blur-[110px]"
      />

      <div className="relative z-10 max-w-3xl mx-auto px-4 pt-6 sm:pt-10">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-3 mb-7">
          <Link
            href="/play"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#12100e]/80 backdrop-blur-md border border-white/10 text-xs font-semibold text-zinc-300 hover:text-[#c29b78] hover:border-[#c29b78]/35 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Play</span>
          </Link>

          <Link
            href="/guides"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-[#c29b78] transition-colors"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#c29b78]" />
            <span>Guides</span>
          </Link>
        </div>

        {/* Hero Heading */}
        <header className="mb-7">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#c29b78]/10 border border-[#c29b78]/25 text-[#c29b78] text-[11px] font-semibold uppercase tracking-wider mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Openings Teacher</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white mb-2">
            Build Your <span className="text-[#c29b78]">Starter Repertoire</span>
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-xl leading-relaxed">
            Drill essential lines move-by-move with instant feedback and coaching notes.
            Complete any line without a single mistake to mark it mastered.
          </p>

          {/* Overall mastery bar */}
          <div className="mt-5 p-3.5 rounded-2xl bg-[#12100e]/75 backdrop-blur-xl border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="font-semibold text-zinc-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#c29b78]" />
                <span>Repertoire Mastery</span>
              </span>
              <span className="font-mono text-[#c29b78] font-bold">
                {masteredLinesAll} / {totalLinesAll} lines mastered
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-white/[0.07] overflow-hidden">
              <motion.div
                initial={false}
                animate={{ width: `${overallPercent}%` }}
                transition={{ type: "spring", stiffness: 260, damping: 28 }}
                className="h-full rounded-full bg-gradient-to-r from-[#c29b78] to-[#e0c09f]"
              />
            </div>
          </div>
        </header>

        {/* White / Black Side Filter Toggle */}
        <div className="flex items-center justify-between gap-3 mb-6">
          <div
            role="tablist"
            aria-label="Filter openings by color"
            className="relative grid grid-cols-2 p-1 rounded-full bg-[#12100e]/80 backdrop-blur-xl border border-white/12 shadow-[inset_0_1px_1px_rgba(255,255,255,0.08)] w-full max-w-[290px]"
          >
            {(["w", "b"] as SideFilter[]).map((side) => {
              const active = sideFilter === side;
              const stats = sideStats[side];
              return (
                <button
                  key={side}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSideFilter(side)}
                  className={`relative z-10 h-9 rounded-full flex items-center justify-center gap-2 text-xs font-semibold transition-colors cursor-pointer ${
                    active ? "text-[#f5f5f5]" : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="openings-side-pill"
                      transition={{ type: "spring", stiffness: 460, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-white/12 border border-white/15 shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.2)]"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <SideSwatch side={side} />
                    <span>{side === "w" ? "White" : "Black"}</span>
                    <span className="font-mono text-[10px] text-[#c29b78]">
                      {stats.mastered}/{stats.total}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Openings Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredOpenings.map((opening) => {
            const masteredSet = new Set(hasMounted ? progressMap[opening.slug] || [] : []);
            const masteredCount = opening.lines.filter((line) => masteredSet.has(line.id)).length;
            const totalLines = opening.lines.length;
            const pct = totalLines > 0 ? Math.round((masteredCount / totalLines) * 100) : 0;
            const isComplete = masteredCount === totalLines && totalLines > 0;

            return (
              <Link
                key={opening.slug}
                href={`/openings/${opening.slug}`}
                className="group relative flex flex-col justify-between p-5 rounded-2xl bg-[#12100e]/80 backdrop-blur-xl border border-white/10 hover:border-[#c29b78]/45 transition-all duration-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_10px_28px_rgba(0,0,0,0.45)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_14px_32px_rgba(0,0,0,0.6)]"
              >
                <div>
                  {/* Card Meta Row */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded-md bg-[#c29b78]/12 border border-[#c29b78]/25 font-mono text-[11px] font-bold text-[#c29b78]">
                        {opening.eco}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/10 text-[10px] font-semibold uppercase tracking-wider text-zinc-300">
                        <SideSwatch side={opening.side} />
                        {opening.side === "w" ? "White" : "Black"}
                      </span>
                    </div>

                    {isComplete && (
                      <CheckCircle2
                        className="w-4 h-4 text-[#c29b78] shrink-0"
                        aria-label="Opening mastered"
                      />
                    )}
                  </div>

                  {/* Title & Difficulty */}
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h2 className="text-base font-bold text-white group-hover:text-[#e6c9a8] transition-colors">
                      {opening.name}
                    </h2>
                  </div>

                  <div className="mb-3">
                    <DifficultyPill difficulty={opening.difficulty} />
                  </div>

                  <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                    {opening.description}
                  </p>
                </div>

                {/* Footer Progress */}
                <div className="pt-3 border-t border-white/[0.07]">
                  <div className="flex items-center justify-between text-[11px] mb-1.5">
                    <span className="inline-flex items-center gap-1 text-zinc-400 font-medium">
                      <Layers className="w-3 h-3 text-[#c29b78]" />
                      <span>
                        {masteredCount} / {totalLines} lines mastered
                      </span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-[#c29b78] group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-white/[0.07] overflow-hidden">
                    <div
                      style={{ width: `${pct}%` }}
                      className={`h-full rounded-full transition-all duration-300 ${
                        isComplete
                          ? "bg-emerald-400"
                          : "bg-gradient-to-r from-[#c29b78] to-[#dfb992]"
                      }`}
                    />
                  </div>
                </div>
              </Link>
            );
          })}
        </section>
      </div>
    </div>
  );
}
