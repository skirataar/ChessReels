"use client";

import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import Link from "next/link";
import { Chess, type Square } from "chess.js";
import { Chessboard, defaultArrowOptions } from "react-chessboard";
import confetti from "canvas-confetti";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  Crown,
  Lightbulb,
  Lock,
  RotateCcw,
} from "lucide-react";
import { isOpeningUnlocked, type Opening } from "@/lib/openings";
import {
  loadAndSyncOpeningProgress,
  markLineMastered,
  readLocalOpeningProgress,
} from "@/lib/openingProgress";
import { useBoardTheme } from "@/lib/boardThemes";
import { soundManager } from "@/lib/audio";
import { haptics } from "@/lib/haptics";
import { isGuestAccount } from "@/lib/guestAccount";
import { useTierQuota } from "@/lib/useTierQuota";
import { QuotaPaywallModal } from "@/components/QuotaPaywallModal";

function normalizeSan(san: string): string {
  return san.replace(/[+#!?]/g, "").trim();
}

function resolveExpectedMoveCoords(
  fen: string,
  expectedSan: string
): { from: Square; to: Square } | null {
  try {
    const temp = new Chess(fen);
    const res = temp.move(expectedSan);
    if (res) return { from: res.from as Square, to: res.to as Square };
  } catch {}
  return null;
}

type LineCompletionState = "none" | "clean" | "mistakes";

export function OpeningTrainer({ opening }: { opening: Opening }) {
  const [boardTheme] = useBoardTheme();
  const [hasMounted, setHasMounted] = useState(false);

  const [account, setAccount] = useState<{ id?: string; plan?: string; isPro?: boolean } | null>(null);
  const [isPaywallOpen, setIsPaywallOpen] = useState(false);
  const [isLineMenuOpen, setIsLineMenuOpen] = useState(false);
  const lineMenuRef = useRef<HTMLDivElement | null>(null);

  const [selectedLineIndex, setSelectedLineIndex] = useState(0);
  const [masteredIds, setMasteredIds] = useState<string[]>([]);

  const activeLine = opening.lines[selectedLineIndex] || opening.lines[0];

  // Drill state
  const gameRef = useRef<Chess>(new Chess());
  const opponentTimerRef = useRef<number | null>(null);
  const wrongFlashTimerRef = useRef<number | null>(null);
  const shakeTimerRef = useRef<number | null>(null);

  const [fen, setFen] = useState<string>(() => new Chess().fen());
  const [moveIndex, setMoveIndex] = useState<number>(0);
  const [runNonce, setRunNonce] = useState<number>(0);
  const [hadMistake, setHadMistake] = useState<boolean>(false);
  const [consecutiveMisses, setConsecutiveMisses] = useState<number>(0);
  const [completionState, setCompletionState] = useState<LineCompletionState>("none");
  const [coachingNote, setCoachingNote] = useState<{ san: string; note: string } | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isWrongFlash, setIsWrongFlash] = useState<boolean>(false);
  const [wrongSquare, setWrongSquare] = useState<string | null>(null);
  const [isShaking, setIsShaking] = useState<boolean>(false);
  const [lastMoveSquares, setLastMoveSquares] = useState<{ from: string; to: string } | null>(null);
  const [selectedSquare, setSelectedSquare] = useState<Square | null>(null);
  const [legalTargets, setLegalTargets] = useState<string[]>([]);

  const boardOrientation: "white" | "black" = opening.side === "w" ? "white" : "black";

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

  // Hydrate account & mastered lines
  useEffect(() => {
    setHasMounted(true);
    readAccount();

    const local = readLocalOpeningProgress();
    setMasteredIds(local[opening.slug] || []);

    loadAndSyncOpeningProgress().then((merged) => {
      setMasteredIds(merged[opening.slug] || []);
    });

    const handleUpdate = (e: Event) => {
      const custom = e as CustomEvent<Record<string, string[]>>;
      if (custom.detail) {
        setMasteredIds(custom.detail[opening.slug] || []);
      }
    };
    window.addEventListener("opening-progress-updated", handleUpdate);
    window.addEventListener("account-updated", readAccount);
    window.addEventListener("plan-updated", readAccount);
    window.addEventListener("storage", readAccount);
    return () => {
      window.removeEventListener("opening-progress-updated", handleUpdate);
      window.removeEventListener("account-updated", readAccount);
      window.removeEventListener("plan-updated", readAccount);
      window.removeEventListener("storage", readAccount);
    };
  }, [opening.slug, readAccount]);

  // Close line menu on outside click
  useEffect(() => {
    if (!isLineMenuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (lineMenuRef.current && !lineMenuRef.current.contains(e.target as Node)) {
        setIsLineMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [isLineMenuOpen]);

  const { isPro, refreshSubscription } = useTierQuota(
    account?.id || "guest_openings",
    account?.plan
  );

  const effectiveIsPro = hasMounted && Boolean(account?.id) && isPro;
  const isUnlocked = isOpeningUnlocked(opening, effectiveIsPro);

  const clearTimers = useCallback(() => {
    if (opponentTimerRef.current !== null) {
      window.clearTimeout(opponentTimerRef.current);
      opponentTimerRef.current = null;
    }
    if (wrongFlashTimerRef.current !== null) {
      window.clearTimeout(wrongFlashTimerRef.current);
      wrongFlashTimerRef.current = null;
    }
    if (shakeTimerRef.current !== null) {
      window.clearTimeout(shakeTimerRef.current);
      shakeTimerRef.current = null;
    }
  }, []);

  const resetLine = useCallback(
    (preserveNote = false) => {
      clearTimers();
      const fresh = new Chess();
      gameRef.current = fresh;
      setFen(fresh.fen());
      setMoveIndex(0);
      setRunNonce((n) => n + 1);
      setHadMistake(false);
      setConsecutiveMisses(0);
      setCompletionState("none");
      if (!preserveNote) setCoachingNote(null);
      setStatusMessage(null);
      setIsWrongFlash(false);
      setWrongSquare(null);
      setIsShaking(false);
      setLastMoveSquares(null);
      setSelectedSquare(null);
      setLegalTargets([]);
    },
    [clearTimers]
  );

  // Reset when changing line
  useEffect(() => {
    resetLine(false);
    return () => clearTimers();
  }, [selectedLineIndex, opening.slug, resetLine, clearTimers]);

  // Handle line completion
  const completeLine = useCallback(
    (madeMistake: boolean) => {
      if (madeMistake) {
        setCompletionState("mistakes");
        setStatusMessage("Line complete with mistakes — run it again cleanly to master.");
        soundManager.play("move-opponent");
        return;
      }

      setCompletionState("clean");
      setStatusMessage("Line mastered cleanly.");
      soundManager.playSuccess();
      haptics.trigger("solve");

      markLineMastered(opening.slug, activeLine.id).then((updatedMap) => {
        setMasteredIds(updatedMap[opening.slug] || []);
      });

      try {
        confetti({
          particleCount: 44,
          spread: 58,
          origin: { y: 0.62 },
          colors: ["#c29b78", "#e8d3b9", "#f5f5f5", "#10b981"],
        });
      } catch {}
    },
    [activeLine.id, opening.slug]
  );

  // Opponent auto-play after 300ms whenever it's the opponent's turn
  useEffect(() => {
    if (!hasMounted || !isUnlocked) return;
    if (completionState !== "none") return;
    if (moveIndex >= activeLine.moves.length) return;

    const currentTurn = gameRef.current.turn();
    if (currentTurn === opening.side) return;

    const expectedSan = activeLine.moves[moveIndex];
    opponentTimerRef.current = window.setTimeout(() => {
      const game = gameRef.current;
      if (game.turn() === opening.side) return;

      try {
        const res = game.move(expectedSan);
        if (!res) return;
        setFen(game.fen());
        setLastMoveSquares({ from: res.from, to: res.to });
        setSelectedSquare(null);
        setLegalTargets([]);
        soundManager.playSoundForMove(res, game, true, false);

        const nextIndex = moveIndex + 1;
        setMoveIndex(nextIndex);

        if (nextIndex >= activeLine.moves.length) {
          completeLine(hadMistake);
        }
      } catch {}
    }, 300);

    return () => {
      if (opponentTimerRef.current !== null) {
        window.clearTimeout(opponentTimerRef.current);
        opponentTimerRef.current = null;
      }
    };
  }, [hasMounted, isUnlocked, moveIndex, runNonce, activeLine, opening.side, completionState, hadMistake, completeLine]);

  // Derived read-only Chess view from FEN so render stays pure
  const boardView = useMemo(() => {
    try {
      return new Chess(fen);
    } catch {
      return new Chess();
    }
  }, [fen]);

  // Compute hint move after 2 consecutive misses on the same ply
  const hintCoords = useMemo(() => {
    if (consecutiveMisses < 2) return null;
    if (completionState !== "none") return null;
    if (moveIndex >= activeLine.moves.length) return null;
    if (boardView.turn() !== opening.side) return null;
    return resolveExpectedMoveCoords(fen, activeLine.moves[moveIndex]);
  }, [consecutiveMisses, completionState, moveIndex, activeLine.moves, boardView, opening.side, fen]);

  // Validate and attempt player move
  const attemptUserMove = useCallback(
    (sourceSquare: Square, targetSquare: Square): boolean => {
      if (!isUnlocked || completionState !== "none") return false;
      if (moveIndex >= activeLine.moves.length) return false;

      const game = gameRef.current;
      if (game.turn() !== opening.side) return false;

      const piece = game.get(sourceSquare);
      if (!piece || piece.color !== opening.side) return false;

      const expectedSan = activeLine.moves[moveIndex];

      let promotion: "q" | "r" | "b" | "n" | undefined;
      if (piece.type === "p" && (targetSquare[1] === "8" || targetSquare[1] === "1")) {
        const promoMatch = expectedSan.match(/=([QRBN])/i);
        promotion = promoMatch
          ? (promoMatch[1].toLowerCase() as "q" | "r" | "b" | "n")
          : "q";
      }

      const probe = new Chess(game.fen());
      let played;
      try {
        played = probe.move({ from: sourceSquare, to: targetSquare, promotion });
      } catch {
        return false;
      }
      if (!played) return false;

      if (normalizeSan(played.san) !== normalizeSan(expectedSan)) {
        soundManager.playIllegal();
        haptics.trigger("blunder");
        setHadMistake(true);
        setConsecutiveMisses((prev) => {
          const next = prev + 1;
          setStatusMessage(
            next >= 2
              ? "Hint revealed on the board."
              : "Not the repertoire move — try again."
          );
          return next;
        });
        setIsWrongFlash(true);
        setWrongSquare(targetSquare);
        setIsShaking(true);
        setSelectedSquare(null);
        setLegalTargets([]);

        if (wrongFlashTimerRef.current !== null) window.clearTimeout(wrongFlashTimerRef.current);
        wrongFlashTimerRef.current = window.setTimeout(() => {
          setIsWrongFlash(false);
          setWrongSquare(null);
        }, 550);

        if (shakeTimerRef.current !== null) window.clearTimeout(shakeTimerRef.current);
        shakeTimerRef.current = window.setTimeout(() => {
          setIsShaking(false);
        }, 420);

        return false;
      }

      const applied = game.move({ from: sourceSquare, to: targetSquare, promotion });
      if (!applied) return false;

      const note = activeLine.notes?.[moveIndex];
      if (note) {
        setCoachingNote({ san: applied.san, note });
      } else {
        setCoachingNote(null);
      }

      setFen(game.fen());
      setLastMoveSquares({ from: applied.from, to: applied.to });
      setConsecutiveMisses(0);
      setStatusMessage(null);
      setIsWrongFlash(false);
      setWrongSquare(null);
      setSelectedSquare(null);
      setLegalTargets([]);

      const nextIndex = moveIndex + 1;
      const isLastPly = nextIndex >= activeLine.moves.length;
      soundManager.playSoundForMove(applied, game, false, isLastPly && !hadMistake);
      haptics.trigger(applied.captured ? "capture" : "move");

      setMoveIndex(nextIndex);

      if (isLastPly) {
        completeLine(hadMistake);
      }

      return true;
    },
    [isUnlocked, completionState, moveIndex, activeLine, opening.side, hadMistake, completeLine]
  );

  const handleSquareClick = useCallback(
    (square: Square) => {
      if (!isUnlocked || completionState !== "none") return;
      const game = gameRef.current;
      if (game.turn() !== opening.side) return;

      if (selectedSquare && legalTargets.includes(square)) {
        attemptUserMove(selectedSquare, square);
        return;
      }

      if (selectedSquare === square) {
        setSelectedSquare(null);
        setLegalTargets([]);
        return;
      }

      const piece = game.get(square);
      if (piece && piece.color === opening.side) {
        setSelectedSquare(square);
        const moves = game.moves({ square, verbose: true });
        setLegalTargets(moves.map((m) => m.to));
      } else {
        setSelectedSquare(null);
        setLegalTargets([]);
      }
    },
    [isUnlocked, completionState, opening.side, selectedSquare, legalTargets, attemptUserMove]
  );

  const customSquareStyles = useMemo(() => {
    const styles: Record<string, React.CSSProperties> = {};

    if (lastMoveSquares) {
      styles[lastMoveSquares.from] = { backgroundColor: "rgba(194, 155, 120, 0.28)" };
      styles[lastMoveSquares.to] = { backgroundColor: "rgba(194, 155, 120, 0.4)" };
    }

    if (hintCoords) {
      styles[hintCoords.from] = {
        backgroundColor: "rgba(194, 155, 120, 0.48)",
        boxShadow: "inset 0 0 0 3px rgba(194, 155, 120, 0.95)",
      };
      styles[hintCoords.to] = {
        backgroundColor: "rgba(194, 155, 120, 0.34)",
        boxShadow: "inset 0 0 0 3px rgba(194, 155, 120, 0.85)",
      };
    }

    if (selectedSquare) {
      styles[selectedSquare] = {
        backgroundColor: "rgba(194, 155, 120, 0.45)",
        boxShadow: "inset 0 0 0 2px rgba(245, 245, 245, 0.7)",
      };
    }

    for (const target of legalTargets) {
      const hasPiece = Boolean(boardView.get(target as Square));
      styles[target] = {
        ...(styles[target] || {}),
        background: hasPiece
          ? "radial-gradient(circle, transparent 58%, rgba(194, 155, 120, 0.75) 62%, transparent 72%)"
          : "radial-gradient(circle, rgba(194, 155, 120, 0.65) 20%, transparent 22%)",
      };
    }

    if (isWrongFlash && wrongSquare) {
      styles[wrongSquare] = {
        backgroundColor: "rgba(239, 68, 68, 0.48)",
        boxShadow: "inset 0 0 0 3px rgba(239, 68, 68, 0.95)",
      };
    }

    return styles;
  }, [lastMoveSquares, hintCoords, selectedSquare, legalTargets, isWrongFlash, wrongSquare, boardView]);

  const hintArrows = useMemo(() => {
    if (!hintCoords) return [];
    return [
      {
        startSquare: hintCoords.from,
        endSquare: hintCoords.to,
        color: "#c29b78",
      },
    ];
  }, [hintCoords]);

  const isPlayerTurn =
    completionState === "none" &&
    moveIndex < activeLine.moves.length &&
    boardView.turn() === opening.side;

  const nextLineIndex =
    selectedLineIndex + 1 < opening.lines.length ? selectedLineIndex + 1 : null;

  // Loading state during mount to avoid Pro lock-screen flash
  if (!hasMounted) {
    return (
      <div className="min-h-screen w-full bg-[#0a0908] flex items-center justify-center pb-28">
        <div className="w-7 h-7 rounded-full border-2 border-[#c29b78] border-t-transparent animate-spin" />
      </div>
    );
  }

  // Route Guard: Locked Opening for Free / Guest Users
  if (!isUnlocked) {
    return (
      <div className="min-h-screen w-full bg-[#0a0908] text-[#f5f5f5] selection:bg-[#c29b78] selection:text-[#0a0908]">
        <div className="max-w-md mx-auto px-4 pt-12 pb-28 flex flex-col">
          <Link
            href="/openings"
            className="inline-flex items-center gap-1 text-xs font-medium text-zinc-400 hover:text-[#f5f5f5] transition-colors self-start mb-12"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Openings</span>
          </Link>

          <div className="rounded-2xl bg-[#11100e]/80 border border-white/[0.08] p-7 text-center">
            <div className="w-12 h-12 rounded-2xl bg-[#c29b78]/10 border border-[#c29b78]/30 flex items-center justify-center text-[#c29b78] mx-auto mb-5">
              <Lock className="w-5 h-5" strokeWidth={1.9} />
            </div>

            <span className="font-mono text-[11px] uppercase tracking-widest text-[#c29b78]">
              {opening.eco} / PRO
            </span>
            <h1 className="text-xl font-bold tracking-tight text-white mt-1.5">
              {opening.name}
            </h1>
            <p className="text-sm text-zinc-400 leading-relaxed mt-2 mb-7">
              {opening.description}
            </p>

            <button
              type="button"
              onClick={() => setIsPaywallOpen(true)}
              className="w-full h-11 rounded-xl bg-[#c29b78] hover:bg-[#d4b08f] text-[#0a0908] text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Crown className="w-4 h-4" strokeWidth={2.2} />
              <span>Unlock All Openings with Pro</span>
            </button>

            <Link
              href="/openings"
              className="inline-flex items-center justify-center mt-4 text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
            >
              Back to free openings
            </Link>
          </div>
        </div>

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

  // Single unobtrusive 1-line strip content
  const stripText =
    completionState === "none" && statusMessage
      ? statusMessage
      : coachingNote
      ? `${coachingNote.san}: ${coachingNote.note}`
      : isPlayerTurn
      ? `Your move as ${opening.side === "w" ? "White" : "Black"}`
      : completionState === "none"
      ? "Opponent replying..."
      : null;

  return (
    <div className="min-h-screen w-full bg-[#0a0908] text-[#f5f5f5] selection:bg-[#c29b78] selection:text-[#0a0908]">
      <div className="max-w-md mx-auto px-4 pt-6 sm:pt-8 pb-28">
        {/* Sleek Single-Row Top Bar */}
        <header className="relative z-20 flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-1.5 min-w-0">
            <Link
              href="/openings"
              aria-label="Back to Openings"
              className="inline-flex items-center justify-center w-8 h-8 -ml-1.5 rounded-full text-zinc-400 hover:text-[#f5f5f5] hover:bg-white/[0.06] transition-colors shrink-0"
            >
              <ChevronLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-base sm:text-lg font-semibold tracking-tight text-[#f5f5f5] truncate">
              {opening.name}
            </h1>
          </div>

          {/* Compact Line Selector Pill / Dropdown */}
          <div ref={lineMenuRef} className="relative shrink-0">
            <button
              type="button"
              onClick={() => setIsLineMenuOpen((prev) => !prev)}
              aria-expanded={isLineMenuOpen}
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.09] text-xs font-medium text-zinc-200 transition-colors cursor-pointer max-w-[190px]"
            >
              <span className="truncate">
                Line {selectedLineIndex + 1} of {opening.lines.length}
              </span>
              <span
                aria-hidden="true"
                className="w-1 h-1 rounded-full bg-zinc-500 shrink-0"
              />
              <span className="truncate text-[#c29b78]">{activeLine.name}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-zinc-400 shrink-0 transition-transform ${
                  isLineMenuOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {isLineMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.98 }}
                  transition={{ duration: 0.14 }}
                  className="absolute right-0 mt-2 w-60 rounded-xl bg-[#141210]/95 backdrop-blur-xl border border-white/12 shadow-[0_16px_40px_rgba(0,0,0,0.75)] py-1 z-30"
                >
                  {opening.lines.map((line, idx) => {
                    const isSelected = idx === selectedLineIndex;
                    const isMastered = masteredIds.includes(line.id);
                    return (
                      <button
                        key={line.id}
                        type="button"
                        onClick={() => {
                          setSelectedLineIndex(idx);
                          setIsLineMenuOpen(false);
                        }}
                        className={`w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-left text-xs transition-colors cursor-pointer ${
                          isSelected
                            ? "bg-white/[0.08] text-[#f5f5f5]"
                            : "text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200"
                        }`}
                      >
                        <span className="truncate">
                          <span className="font-mono text-zinc-500 mr-2">{idx + 1}.</span>
                          {line.name}
                        </span>
                        {isMastered && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#c29b78] shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </header>

        {/* Interactive Chessboard */}
        <div
          className={`relative w-full aspect-square rounded-2xl overflow-hidden border shadow-[0_18px_42px_rgba(0,0,0,0.65)] transition-colors ${
            isWrongFlash
              ? "border-rose-500/80"
              : completionState === "clean"
              ? "border-[#c29b78]/60"
              : "border-white/[0.09]"
          } ${isShaking ? "animate-board-shake" : ""}`}
        >
          <Chessboard
            options={{
              id: `opening-trainer-${opening.slug}-${activeLine.id}`,
              position: fen,
              boardOrientation,
              allowDragging: isPlayerTurn,
              dragActivationDistance: 5,
              canDragPiece: ({ piece }) =>
                isPlayerTurn && piece.pieceType.startsWith(opening.side),
              onPieceDrop: ({ sourceSquare, targetSquare }) => {
                if (!targetSquare) return false;
                return attemptUserMove(sourceSquare as Square, targetSquare as Square);
              },
              onPieceClick: ({ square }) => {
                if (square) handleSquareClick(square as Square);
              },
              onSquareClick: ({ square }) => {
                handleSquareClick(square as Square);
              },
              squareStyles: customSquareStyles,
              animationDurationInMs: 220,
              showNotation: true,
              darkSquareStyle: { backgroundColor: boardTheme.dark },
              lightSquareStyle: { backgroundColor: boardTheme.light },
              darkSquareNotationStyle: {
                color: boardTheme.light,
                fontWeight: 700,
              },
              lightSquareNotationStyle: {
                color: boardTheme.dark,
                fontWeight: 700,
              },
              boardStyle: { borderRadius: "0px" },
              dropSquareStyle: {
                boxShadow: "inset 0 0 1px 3px rgba(194, 155, 120, 0.9)",
              },
              arrows: hintArrows,
              arrowOptions: {
                ...defaultArrowOptions,
                color: "#c29b78",
              },
            }}
          />
        </div>

        {/* Single Unobtrusive Coaching / Status Line + Minimal Reset */}
        {completionState === "none" && (
          <div className="mt-3.5 flex items-center justify-between gap-3 px-1">
            <div className="flex items-center gap-2 min-w-0">
              {consecutiveMisses >= 2 && statusMessage ? (
                <Lightbulb className="w-3.5 h-3.5 text-[#c29b78] shrink-0" />
              ) : statusMessage ? (
                <AlertCircle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
              ) : null}
              <p
                className={`text-sm truncate ${
                  statusMessage && consecutiveMisses < 2
                    ? "text-rose-300"
                    : "text-neutral-300"
                }`}
              >
                {stripText}
              </p>
            </div>

            <button
              type="button"
              onClick={() => resetLine(false)}
              aria-label="Reset line"
              className="inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-[#f5f5f5] transition-colors shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        )}

        {/* Completion Action Strip */}
        <AnimatePresence mode="wait">
          {completionState === "clean" && (
            <motion.div
              key="complete-clean"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="mt-4 flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#11100e]/90 border border-[#c29b78]/30"
            >
              <div className="flex items-center gap-2 min-w-0">
                <CheckCircle2 className="w-4 h-4 text-[#c29b78] shrink-0" />
                <span className="text-sm text-neutral-200 truncate">
                  Line mastered cleanly
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => resetLine(false)}
                  aria-label="Replay line"
                  className="h-8 px-2.5 rounded-lg text-xs text-zinc-400 hover:text-[#f5f5f5] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                {nextLineIndex !== null ? (
                  <button
                    type="button"
                    onClick={() => setSelectedLineIndex(nextLineIndex)}
                    className="h-8 px-3.5 rounded-lg bg-[#c29b78] hover:bg-[#d4b08f] text-[#0a0908] text-xs font-bold inline-flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <span>Next Line</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <Link
                    href="/openings"
                    className="h-8 px-3.5 rounded-lg bg-[#c29b78] hover:bg-[#d4b08f] text-[#0a0908] text-xs font-bold inline-flex items-center gap-1 transition-colors"
                  >
                    <span>Done</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            </motion.div>
          )}

          {completionState === "mistakes" && (
            <motion.div
              key="complete-mistakes"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#11100e]/90 border border-white/12"
            >
              <p className="text-sm text-neutral-300">
                Line complete with mistakes — run it again cleanly to master.
              </p>
              <button
                type="button"
                onClick={() => resetLine(false)}
                className="h-8 px-3.5 rounded-lg bg-[#c29b78] hover:bg-[#d4b08f] text-[#0a0908] text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retry</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
