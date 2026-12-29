"use client";

import React, { useState, useCallback, useEffect, useRef } from "react";
import { Check, Copy, Share2 } from "lucide-react";
import { getTier } from "@/components/LeaderboardModal";

export interface EloShareCardProps {
  elo: number;
  placementResults?: boolean[]; // Length up to 6 for placement runs
  username?: string | null;
  referralCode?: string | null;
  mode?: "placement" | "profile";
  compact?: boolean;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function renderShareCardToBlob(params: {
  elo: number;
  placementResults?: boolean[];
  username?: string | null;
  mode: "placement" | "profile";
}): Promise<Blob | null> {
  return new Promise((resolve) => {
    try {
      const width = 1080;
      const height = 1350;
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        resolve(null);
        return;
      }

      // 1. Deep Obsidian Background
      ctx.fillStyle = "#0a0908";
      ctx.fillRect(0, 0, width, height);

      // 2. Subtle Brushed-Gold Radial Ambient Glow
      const glow = ctx.createRadialGradient(
        width / 2,
        height * 0.42,
        40,
        width / 2,
        height * 0.42,
        620
      );
      glow.addColorStop(0, "rgba(194, 155, 120, 0.16)");
      glow.addColorStop(0.55, "rgba(194, 155, 120, 0.04)");
      glow.addColorStop(1, "rgba(10, 9, 8, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // 3. Outer & Inner Hairline Specular Borders
      drawRoundedRect(ctx, 44, 44, width - 88, height - 88, 48);
      ctx.fillStyle = "rgba(18, 16, 14, 0.72)";
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
      ctx.stroke();

      // Faint gold top accent rule
      const lineGrad = ctx.createLinearGradient(width * 0.3, 108, width * 0.7, 108);
      lineGrad.addColorStop(0, "rgba(194, 155, 120, 0)");
      lineGrad.addColorStop(0.5, "rgba(194, 155, 120, 0.55)");
      lineGrad.addColorStop(1, "rgba(194, 155, 120, 0)");
      ctx.strokeStyle = lineGrad;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(width * 0.28, 108);
      ctx.lineTo(width * 0.72, 108);
      ctx.stroke();

      // 4. Top Brand Wordmark & Micro Label
      ctx.textAlign = "center";
      ctx.fillStyle = "#f5f2eb";
      ctx.font = "700 44px Inter, system-ui, -apple-system, sans-serif";
      ctx.fillText("D O O M C H E S S", width / 2, 198);

      ctx.fillStyle = "#c29b78";
      ctx.font = "600 22px Inter, system-ui, -apple-system, sans-serif";
      const microLabel =
        params.mode === "placement" ? "T A C T I C A L   P L A C E M E N T" : "T A C T I C A L   R A T I N G";
      ctx.fillText(microLabel, width / 2, 248);

      // 5. Center Oversized ELO Metric
      ctx.fillStyle = "#f5f2eb";
      ctx.font = "800 224px ui-monospace, SFMono-Regular, Menlo, Monaco, monospace";
      ctx.fillText(String(params.elo), width / 2, 620);

      ctx.fillStyle = "#a8a29e";
      ctx.font = "600 28px Inter, system-ui, -apple-system, sans-serif";
      ctx.fillText("T A C T I C A L   E L O", width / 2, 682);

      // 6. Placement Dots OR Division Badge
      const hasResults =
        Array.isArray(params.placementResults) && params.placementResults.length > 0;

      if (hasResults) {
        const results = params.placementResults!.slice(0, 6);
        const solvedCount = results.filter(Boolean).length;
        const dotRadius = 22;
        const spacing = 74;
        const totalSpan = (results.length - 1) * spacing;
        const startX = width / 2 - totalSpan / 2;
        const dotY = 820;

        results.forEach((solved, idx) => {
          const cx = startX + idx * spacing;
          ctx.beginPath();
          ctx.arc(cx, dotY, dotRadius, 0, Math.PI * 2);
          ctx.fillStyle = solved
            ? "rgba(52, 211, 153, 0.22)"
            : "rgba(251, 113, 133, 0.16)";
          ctx.fill();
          ctx.lineWidth = 3;
          ctx.strokeStyle = solved ? "#34d399" : "#fb7185";
          ctx.stroke();

          // Vector checkmark or cross inside circle (zero unicode chars)
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          ctx.lineWidth = 3.5;
          if (solved) {
            ctx.beginPath();
            ctx.moveTo(cx - 8, dotY + 1);
            ctx.lineTo(cx - 2, dotY + 7);
            ctx.lineTo(cx + 9, dotY - 6);
            ctx.stroke();
          } else {
            ctx.beginPath();
            ctx.moveTo(cx - 6, dotY - 6);
            ctx.lineTo(cx + 6, dotY + 6);
            ctx.moveTo(cx + 6, dotY - 6);
            ctx.lineTo(cx - 6, dotY + 6);
            ctx.stroke();
          }
        });

        ctx.fillStyle = "#e6c9a8";
        ctx.font = "600 32px Inter, system-ui, -apple-system, sans-serif";
        ctx.fillText(`${solvedCount} / ${results.length} Solved`, width / 2, 912);
      } else {
        const tier = getTier(params.elo);
        drawRoundedRect(ctx, width / 2 - 190, 775, 380, 68, 34);
        ctx.fillStyle = "rgba(194, 155, 120, 0.12)";
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = "rgba(194, 155, 120, 0.38)";
        ctx.stroke();

        ctx.fillStyle = "#e6c9a8";
        ctx.font = "600 26px Inter, system-ui, -apple-system, sans-serif";
        ctx.fillText(`${tier.name.toUpperCase()} DIVISION`, width / 2, 818);
      }

      // 7. Bottom Footer (@handle + doomchess.online)
      ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(140, height - 185);
      ctx.lineTo(width - 140, height - 185);
      ctx.stroke();

      const cleanHandle = params.username
        ? `@${params.username.replace(/^@/, "").trim()}`
        : null;

      if (cleanHandle) {
        ctx.fillStyle = "#f5f2eb";
        ctx.font = "600 30px ui-monospace, SFMono-Regular, Menlo, monospace";
        ctx.fillText(cleanHandle, width / 2, height - 122);

        ctx.fillStyle = "#78716c";
        ctx.font = "500 22px ui-monospace, SFMono-Regular, Menlo, monospace";
        ctx.fillText("doomchess.online", width / 2, height - 82);
      } else {
        ctx.fillStyle = "#a8a29e";
        ctx.font = "500 28px ui-monospace, SFMono-Regular, Menlo, monospace";
        ctx.fillText("doomchess.online", width / 2, height - 105);
      }

      canvas.toBlob((blob) => resolve(blob), "image/png", 1.0);
    } catch {
      resolve(null);
    }
  });
}

export function EloShareCard({
  elo,
  placementResults,
  username,
  referralCode,
  mode = "placement",
  compact = false,
}: EloShareCardProps) {
  const [shareState, setShareState] = useState<"idle" | "busy" | "copied">("idle");
  const [linkCopied, setLinkCopied] = useState(false);
  const timerRef = useRef<number | null>(null);
  const linkTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      if (linkTimerRef.current !== null) window.clearTimeout(linkTimerRef.current);
    };
  }, []);

  const shareUrl = referralCode
    ? `https://doomchess.online/?ref=${encodeURIComponent(referralCode)}`
    : "https://doomchess.online";

  const shareText =
    mode === "placement"
      ? `I placed at ${elo} Tactical ELO on DoomChess. Think you can beat it?`
      : `My Tactical ELO on DoomChess is ${elo}. Think you can beat it?`;

  const hasResults = Array.isArray(placementResults) && placementResults.length > 0;
  const results = hasResults ? placementResults.slice(0, 6) : [];
  const solvedCount = results.filter(Boolean).length;
  const tier = getTier(elo);
  const cleanHandle = username ? `@${username.replace(/^@/, "").trim()}` : null;

  const handleCopyLink = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setLinkCopied(true);
      if (linkTimerRef.current !== null) window.clearTimeout(linkTimerRef.current);
      linkTimerRef.current = window.setTimeout(() => setLinkCopied(false), 2000);
    } catch {}
  }, [shareUrl]);

  const handleShareRating = useCallback(async () => {
    if (shareState === "busy") return;
    setShareState("busy");

    try {
      const blob = await renderShareCardToBlob({
        elo,
        placementResults,
        username,
        mode,
      });

      if (blob && typeof navigator !== "undefined" && navigator.share) {
        const file = new File([blob], `doomchess-elo-${elo}.png`, {
          type: "image/png",
        });
        const canShareFiles =
          typeof navigator.canShare === "function" &&
          navigator.canShare({ files: [file] });

        if (canShareFiles) {
          try {
            await navigator.share({
              files: [file],
              title: "DoomChess Tactical ELO",
              text: shareText,
              url: shareUrl,
            });
            setShareState("idle");
            return;
          } catch (err) {
            if ((err as Error)?.name === "AbortError") {
              setShareState("idle");
              return;
            }
          }
        }
      }

      // Desktop / Fallback: copy text + URL cleanly and download PNG
      try {
        await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
      } catch {}

      if (blob) {
        const objectUrl = URL.createObjectURL(blob);
        const anchor = document.createElement("a");
        anchor.href = objectUrl;
        anchor.download = `doomchess-elo-${elo}.png`;
        document.body.appendChild(anchor);
        anchor.click();
        anchor.remove();
        window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
      }

      setShareState("copied");
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setShareState("idle"), 2000);
    } catch {
      setShareState("idle");
    }
  }, [shareState, elo, placementResults, username, mode, shareText, shareUrl]);

  return (
    <div className="w-full space-y-3">
      {/* Compact Live Preview */}
      <div
        className={`relative overflow-hidden rounded-2xl bg-[#0a0908] border border-white/[0.08] text-center shadow-[0_14px_36px_rgba(0,0,0,0.55)] ${
          compact ? "px-4 py-4" : "px-5 py-6"
        }`}
      >
        {/* Subtle radial brushed-gold ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(194,155,120,0.16),transparent_68%)]"
        />

        <div className="relative z-10 flex flex-col items-center">
          <span className="text-[10px] font-bold tracking-[0.26em] uppercase text-[#f5f2eb]">
            DOOMCHESS
          </span>
          <span className="mt-0.5 text-[9px] font-semibold tracking-[0.22em] uppercase text-[#c29b78]">
            {mode === "placement" ? "TACTICAL PLACEMENT" : "TACTICAL RATING"}
          </span>

          <div className="mt-3 flex flex-col items-center">
            <span
              className={`font-mono font-extrabold tabular-nums tracking-tight text-[#f5f2eb] leading-none ${
                compact ? "text-4xl" : "text-5xl"
              }`}
            >
              {elo}
            </span>
            <span className="mt-1.5 text-[10px] uppercase tracking-[0.18em] text-zinc-400">
              Tactical ELO
            </span>
          </div>

          {hasResults ? (
            <div className="mt-3.5 flex flex-col items-center gap-1.5">
              <div className="flex items-center justify-center gap-1.5">
                {results.map((solved, idx) => (
                  <span
                    key={idx}
                    className={`w-3.5 h-3.5 rounded-full border ${
                      solved
                        ? "bg-emerald-400/25 border-emerald-400"
                        : "bg-rose-400/20 border-rose-400/80"
                    }`}
                  />
                ))}
              </div>
              <span className="text-[11px] font-medium text-[#e6c9a8] tabular-nums">
                {solvedCount} / {results.length} Solved
              </span>
            </div>
          ) : (
            <span className="mt-3.5 inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#c29b78]/12 border border-[#c29b78]/35 text-[10px] uppercase tracking-widest text-[#e6c9a8] font-medium">
              {tier.name} Division
            </span>
          )}

          <div className="mt-3.5 pt-2.5 w-full border-t border-white/[0.06] flex items-center justify-between text-[10px] font-mono text-zinc-500">
            <span className="truncate">{cleanHandle || "Challenger"}</span>
            <span>doomchess.online</span>
          </div>
        </div>
      </div>

      {/* 1-Tap Share Rating + Secondary Copy Link Buttons */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleShareRating}
          disabled={shareState === "busy"}
          className="flex-1 h-10 px-4 rounded-xl bg-[#c29b78]/15 border border-[#c29b78]/40 hover:bg-[#c29b78]/25 text-[#e6c5a3] text-xs font-semibold tracking-wide inline-flex items-center justify-center gap-1.5 active:scale-[0.98] transition-all cursor-pointer disabled:opacity-60"
        >
          {shareState === "copied" ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span>Copied &amp; Saved</span>
            </>
          ) : (
            <>
              <Share2 className="w-3.5 h-3.5" />
              <span>Share Rating</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleCopyLink}
          aria-label="Copy referral link"
          title="Copy link"
          className="w-10 h-10 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.08] text-zinc-300 hover:text-[#e6c5a3] inline-flex items-center justify-center active:scale-[0.97] transition-all cursor-pointer shrink-0"
        >
          {linkCopied ? (
            <Check className="w-4 h-4 text-emerald-400" />
          ) : (
            <Copy className="w-4 h-4" />
          )}
        </button>
      </div>
    </div>
  );
}
