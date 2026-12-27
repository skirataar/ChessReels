"use client";

import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import Link from "next/link";
import { Chess, type Square } from "chess.js";
import { Chessboard, defaultArrowOptions } from "react-chessboard";
import confetti from "canvas-confetti";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Trophy,
} from "lucide-react";
import type { Opening } from "@/lib/openings";
import {
  loadAndSyncOpeningProgress,
  markLineMastered,
  readLocalOpeningProgress,
} from "@/lib/openingProgress";
import { useBoardTheme } from "@/lib/boardThemes";
import { soundManager } from "@/lib/audio";
import { haptics } from "@/lib/haptics";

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

function SideSwatch({ side }: { side: "w" | "b" }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block w-2.5 h-2.5 rounded-[3px] shrink-0 ${
        side === "w"
          ? "bg-[#f0d9b5] border border-white/40"
          : "bg-[#1a1816] border border-white/35"
      }`}
    />
  );
}

type LineCompletionState = "none" | "clean" | "mistakes";

export function OpeningTrainer({ opening }: { opening: Opening }) {
  const [boardTheme] = useBoardTheme();
  const [hasMounted, setHasMounted] = useState(false);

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

  // Hydrate mastered lines from localStorage + API sync
  useEffect(() => {
    setHasMounted(true);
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
    return () => {
      window.removeEventListener("opening-progress-updated", handleUpdate);
    };
  }, [opening.slug]);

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
          particleCount: 48,
          spread: 60,
          origin: { y: 0.62 },
          colors: ["#c29b78", "#e8d3b9", "#f5f5f5", "#10b981"],
        });
      } catch {}
    },
    [activeLine.id, opening.slug]
  );

  // Opponent auto-play after 300ms whenever it's the opponent's turn
  useEffect(() => {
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
  }, [moveIndex, runNonce, activeLine, opening.side, completionState, hadMistake, completeLine]);

  // Derived read-only Chess view from FEN so render stays pure
  const boardView = useMemo(() => {
    try {
      return new Chess(fen);
    } catch {
      return new Chess();
    }
  }, [fen]);

  // Compute hint move when user misses 2+ consecutive times on the same ply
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
      if (completionState !== "none") return false;
      if (moveIndex >= activeLine.moves.length) return false;

      const game = gameRef.current;
      if (game.turn() !== opening.side) return false;

      const piece = game.get(sourceSquare);
      if (!piece || piece.color !== opening.side) return false;

      const expectedSan = activeLine.moves[moveIndex];

      // Determine promotion piece if moving pawn to last rank
      let promotion: "q" | "r" | "b" | "n" | undefined;
      if (piece.type === "p" && (targetSquare[1] === "8" || targetSquare[1] === "1")) {
        const promoMatch = expectedSan.match(/=([QRBN])/i);
        promotion = promoMatch
          ? (promoMatch[1].toLowerCase() as "q" | "r" | "b" | "n")
          : "q";
      }

      // Test move on a clone so wrong moves never corrupt state
      const probe = new Chess(game.fen());
      let played;
      try {
        played = probe.move({ from: sourceSquare, to: targetSquare, promotion });
      } catch {
        return false;
      }
      if (!played) return false;

      if (normalizeSan(played.san) !== normalizeSan(expectedSan)) {
        // Wrong move feedback
        soundManager.playIllegal();
        haptics.trigger("blunder");
        setHadMistake(true);
        setConsecutiveMisses((prev) => {
          const next = prev + 1;
          setStatusMessage(
            next >= 2
              ? "Not quite — follow the gold arrow hint on the board."
              : "Not the repertoire move. Try again."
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

      // Correct move!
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
    [completionState, moveIndex, activeLine, opening.side, hadMistake, completeLine]
  );

  // Click-to-move support
  const handleSquareClick = useCallback(
    (square: Square) => {
      if (completionState !== "none") return;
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
    [completionState, opening.side, selectedSquare, legalTargets, attemptUserMove]
  );

  // Custom square styles (last move, selection, legal dots, wrong flash, hint highlight)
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

  const isCurrentLineMastered = hasMounted && masteredIds.includes(activeLine.id);
  const nextLineIndex =
    selectedLineIndex + 1 < opening.lines.length ? selectedLineIndex + 1 : null;
  const totalPlies = activeLine.moves.length;
  const progressPct = totalPlies > 0 ? Math.round((moveIndex / totalPlies) * 100) : 0;

  // Group played moves into standard numbered pairs for display
  const movePairs = useMemo(() => {
    const pairs: Array<{ moveNumber: number; white?: string; black?: string; wIdx: number; bIdx: number }> = [];
    for (let i = 0; i < moveIndex; i += 2) {
      pairs.push({
        moveNumber: Math.floor(i / 2) + 1,
        white: activeLine.moves[i],
        black: activeLine.moves[i + 1],
        wIdx: i,
        bIdx: i + 1,
      });
    }
    return pairs;
  }, [activeLine.moves, moveIndex]);

  const masteredCountForOpening = useMemo(() => {
    if (!hasMounted) return 0;
    const set = new Set(masteredIds);
    return opening.lines.filter((l) => set.has(l.id)).length;
  }, [hasMounted, masteredIds, opening.lines]);

  return (
    <div className="min-h-screen w-full bg-[#0a0908] text-[#f5f5f5] pb-28 relative overflow-x-hidden selection:bg-[#c29b78] selection:text-[#0a0908]">
      {/* Ambient brushed-gold glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[500px] h-[260px] rounded-full bg-gradient-to-b from-[#c29b78]/14 via-transparent to-transparent blur-[100px]"
      />

      <div className="relative z-10 max-w-md mx-auto px-4 pt-5 sm:pt-7">
        {/* Header Bar */}
        <header className="mb-4">
          <div className="flex items-center justify-between gap-2 mb-3">
            <Link
              href="/openings"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#12100e]/80 backdrop-blur-md border border-white/10 text-xs font-semibold text-zinc-300 hover:text-[#c29b78] hover:border-[#c29b78]/35 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Openings</span>
            </Link>

            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#12100e]/80 border border-white/10 text-[11px] font-mono text-[#c29b78] font-bold">
              {masteredCountForOpening}/{opening.lines.length} mastered
            </span>
          </div>

          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h1 className="text-xl font-black tracking-tight text-white">
                  {opening.name}
                </h1>
                <span className="px-1.5 py-0.5 rounded bg-[#c29b78]/12 border border-[#c29b78]/25 font-mono text-[10px] font-bold text-[#c29b78]">
                  {opening.eco}
                </span>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-zinc-400">
                <span className="inline-flex items-center gap-1.5 font-medium text-zinc-300">
                  <SideSwatch side={opening.side} />
                  Playing as {opening.side === "w" ? "White" : "Black"}
                </span>
                <span className="text-zinc-700">|</span>
                <span>{opening.difficulty}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Line Selector Strip */}
        <div
          role="tablist"
          aria-label="Opening variations"
          className="flex items-center gap-2 overflow-x-auto pb-2 mb-3 scrollbar-none"
        >
          {opening.lines.map((line, idx) => {
            const isSelected = idx === selectedLineIndex;
            const isMastered = hasMounted && masteredIds.includes(line.id);
            return (
              <button
                key={line.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setSelectedLineIndex(idx)}
                className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                  isSelected
                    ? "bg-[#c29b78]/20 text-[#f5f5f5] border-[#c29b78]/50 shadow-[0_0_16px_rgba(194,155,120,0.18)]"
                    : "bg-[#12100e]/80 text-zinc-400 border-white/10 hover:text-zinc-200 hover:border-white/20"
                }`}
              >
                {isMastered && (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                )}
                <span>{line.name}</span>
              </button>
            );
          })}
        </div>

        {/* Turn & Progress Status Bar */}
        <div className="flex items-center justify-between gap-2 mb-2.5 px-1">
          <div className="flex items-center gap-2 text-xs">
            <span
              className={`w-2 h-2 rounded-full ${
                completionState === "clean"
                  ? "bg-emerald-400"
                  : completionState === "mistakes"
                  ? "bg-amber-400"
                  : isPlayerTurn
                  ? "bg-[#c29b78] animate-pulse"
                  : "bg-zinc-500"
              }`}
            />
            <span className="font-semibold text-zinc-200">
              {completionState === "clean"
                ? "Line Mastered"
                : completionState === "mistakes"
                ? "Run Again Cleanly"
                : isPlayerTurn
                ? `Your move (${opening.side === "w" ? "White" : "Black"})`
                : "Opponent replying..."}
            </span>
            {hadMistake && completionState === "none" && (
              <span className="px-1.5 py-0.5 rounded bg-rose-500/12 border border-rose-500/25 text-[10px] font-semibold text-rose-400">
                Mistake
              </span>
            )}
            {isCurrentLineMastered && completionState === "none" && (
              <span className="px-1.5 py-0.5 rounded bg-emerald-500/12 border border-emerald-500/25 text-[10px] font-semibold text-emerald-400">
                Mastered
              </span>
            )}
          </div>

          <span className="font-mono text-[11px] text-zinc-400">
            {moveIndex}/{totalPlies} plies
          </span>
        </div>

        {/* Thin progress track */}
        <div className="h-1 w-full rounded-full bg-white/[0.06] overflow-hidden mb-3">
          <motion.div
            initial={false}
            animate={{ width: `${progressPct}%` }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className={`h-full rounded-full ${
              completionState === "clean"
                ? "bg-emerald-400"
                : hadMistake
                ? "bg-amber-400"
                : "bg-[#c29b78]"
            }`}
          />
        </div>

        {/* Interactive Chessboard */}
        <div
          className={`relative w-full aspect-square rounded-2xl overflow-hidden border shadow-[0_18px_42px_rgba(0,0,0,0.65)] transition-colors ${
            isWrongFlash
              ? "border-rose-500/80"
              : completionState === "clean"
              ? "border-emerald-500/50"
              : "border-white/15"
          } ${isShaking ? "animate-board-shake" : ""}`}
        >
          {hasMounted ? (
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
          ) : (
            <div className="w-full h-full bg-[#12100e] flex items-center justify-center">
              <div className="w-8 h-8 rounded-full border-2 border-[#c29b78] border-t-transparent animate-spin" />
            </div>
          )}
        </div>

        {/* Feedback / Completion Banner */}
        <AnimatePresence mode="wait">
          {completionState === "clean" && (
            <motion.div
              key="complete-clean"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="mt-4 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 backdrop-blur-xl"
            >
              <div className="flex items-start gap-3 mb-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-500/35 flex items-center justify-center text-emerald-400 shrink-0">
                  <Trophy className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-white">Line Mastered</h2>
                  <p className="text-xs text-zinc-300 mt-0.5 leading-relaxed">
                    Clean run on <span className="font-semibold text-white">{activeLine.name}</span>.
                    Saved to your repertoire progress.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {nextLineIndex !== null ? (
                  <button
                    type="button"
                    onClick={() => setSelectedLineIndex(nextLineIndex)}
                    className="flex-1 h-10 rounded-xl bg-[#c29b78] hover:bg-[#d4b08f] text-[#0a0908] text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>Next Line</span>
                    <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                  </button>
                ) : (
                  <Link
                    href="/openings"
                    className="flex-1 h-10 rounded-xl bg-[#c29b78] hover:bg-[#d4b08f] text-[#0a0908] text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>All Openings</span>
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => resetLine(false)}
                  className="h-10 px-3.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/12 text-zinc-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Replay</span>
                </button>
              </div>
            </motion.div>
          )}

          {completionState === "mistakes" && (
            <motion.div
              key="complete-mistakes"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="mt-4 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 backdrop-blur-xl"
            >
              <div className="flex items-start gap-3 mb-3">
                <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-300 shrink-0">
                  <AlertCircle className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-white">Almost Mastered</h2>
                  <p className="text-xs text-zinc-300 mt-0.5 leading-relaxed">
                    Line complete with mistakes — run it again cleanly to master.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => resetLine(false)}
                  className="flex-1 h-10 rounded-xl bg-[#c29b78] hover:bg-[#d4b08f] text-[#0a0908] text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>Run Again Cleanly</span>
                </button>
                {nextLineIndex !== null && (
                  <button
                    type="button"
                    onClick={() => setSelectedLineIndex(nextLineIndex)}
                    className="h-10 px-3.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/12 text-zinc-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>Skip</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </motion.div>
          )}

          {completionState === "none" && statusMessage && (
            <motion.div
              key={`status-${consecutiveMisses}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className={`mt-3.5 px-3.5 py-2.5 rounded-xl border flex items-center gap-2 text-xs ${
                consecutiveMisses >= 2
                  ? "bg-[#c29b78]/12 border-[#c29b78]/35 text-[#e6c9a8]"
                  : "bg-rose-500/10 border-rose-500/30 text-rose-300"
              }`}
            >
              {consecutiveMisses >= 2 ? (
                <Lightbulb className="w-4 h-4 text-[#c29b78] shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              )}
              <span>{statusMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Coaching Note Card */}
        <AnimatePresence mode="wait">
          {coachingNote && (
            <motion.div
              key={`note-${coachingNote.san}-${moveIndex}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="mt-3 p-3.5 rounded-2xl bg-[#12100e]/85 backdrop-blur-xl border border-[#c29b78]/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
            >
              <div className="flex items-start gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-[#c29b78]/15 border border-[#c29b78]/30 flex items-center justify-center text-[#c29b78] shrink-0 mt-0.5">
                  <BookOpen className="w-3.5 h-3.5" />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#c29b78] mb-0.5">
                    Coaching Note — <span className="font-mono">{coachingNote.san}</span>
                  </div>
                  <p className="text-xs text-zinc-200 leading-relaxed">
                    {coachingNote.note}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Move History & Controls */}
        <div className="mt-3.5 p-3.5 rounded-2xl bg-[#12100e]/75 backdrop-blur-xl border border-white/10">
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
              Move Sequence
            </span>
            <button
              type="button"
              onClick={() => resetLine(false)}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-zinc-400 hover:text-[#c29b78] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>

          {movePairs.length === 0 ? (
            <p className="text-xs text-zinc-500 font-mono">
              {opening.side === "w"
                ? "Play White's opening move to begin."
                : "Waiting for White's opening move..."}
            </p>
          ) : (
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs">
              {movePairs.map((pair) => (
                <div key={pair.moveNumber} className="flex items-center gap-1">
                  <span className="text-zinc-600">{pair.moveNumber}.</span>
                  {pair.white && (
                    <span
                      className={`px-1.5 py-0.5 rounded ${
                        pair.wIdx === moveIndex - 1
                          ? "bg-[#c29b78]/20 text-[#e6c9a8] font-bold"
                          : "text-zinc-200"
                      }`}
                    >
                      {pair.white}
                    </span>
                  )}
                  {pair.black && (
                    <span
                      className={`px-1.5 py-0.5 rounded ${
                        pair.bIdx === moveIndex - 1
                          ? "bg-[#c29b78]/20 text-[#e6c9a8] font-bold"
                          : "text-zinc-300"
                      }`}
                    >
                      {pair.black}
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
