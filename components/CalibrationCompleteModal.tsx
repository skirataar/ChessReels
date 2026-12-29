"use client";

import React, { useEffect } from "react";
import confetti from "canvas-confetti";
import { Trophy, ArrowRight } from "lucide-react";
import { sounds } from "@/lib/audio";
import { EloShareCard } from "@/components/EloShareCard";

interface CalibrationCompleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  calibratedElo: number;
  username: string;
  placementResults?: boolean[];
  referralCode?: string | null;
}

export function CalibrationCompleteModal({
  isOpen,
  onClose,
  calibratedElo,
  username,
  placementResults,
  referralCode,
}: CalibrationCompleteModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    try {
      sounds.playSuccess();
    } catch {
      // Audio autoplay may be silenced by browser policy
    }

    // Trigger subtle gold/champagne victory confetti burst
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#c29b78", "#dfb48c", "#f5f2eb", "#a8a29e"],
      });
    } catch {
      // Confetti fallback
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      data-testid="calibration-complete-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto"
    >
      <div
        data-testid="calibration-complete-modal"
        className="bg-[#12100e] border border-white/[0.08] rounded-2xl p-6 shadow-2xl max-w-[360px] w-full text-center relative animate-in zoom-in-95 duration-200 space-y-4 my-auto"
        role="dialog"
        aria-modal="true"
      >
        <div className="space-y-1">
          <div className="w-10 h-10 rounded-xl bg-[#c29b78]/10 border border-[#c29b78]/20 flex items-center justify-center mx-auto mb-2.5">
            <Trophy className="w-4 h-4 text-[#c29b78]" strokeWidth={1.6} />
          </div>
          <h2 className="text-lg font-semibold text-[#f5f2eb] tracking-tight">
            Calibration Complete
          </h2>
          <p className="text-xs text-[#78716c]">
            Great tactical work, <span className="text-[#f5f2eb] font-medium">{username}</span>.
          </p>
        </div>

        {/* Minimalist 1-Tap Placement ELO Share Card */}
        <EloShareCard
          compact
          mode="placement"
          elo={calibratedElo}
          placementResults={placementResults}
          username={username}
          referralCode={referralCode}
        />

        {/* Primary CTA Button */}
        <button
          data-testid="calibration-start-reels-btn"
          onClick={onClose}
          className="w-full py-3 rounded-xl bg-[#c29b78] hover:bg-[#d4af8c] active:scale-[0.99] text-[#0a0908] font-semibold text-xs tracking-wide uppercase transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-lg shadow-[#c29b78]/10"
        >
          <span>Start Tactical Puzzles</span>
          <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
        </button>
      </div>
    </div>
  );
}
