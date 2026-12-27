"use client";

import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { Chess, type Square } from "chess.js";
import { Chessboard, defaultArrowOptions } from "react-chessboard";
import {
  ArrowRight,
  ArrowUpDown,
  ChevronLeft,
  Flame,
  Lightbulb,
  RotateCcw,
  Volume2,
  VolumeX,
} from "lucide-react";
import type { PuzzleData } from "@/components/PuzzleCard";
import { useBoardTheme } from "@/lib/boardThemes";
import { soundManager } from "@/lib/audio";
import { haptics } from "@/lib/haptics";

interface PracticeTrainerProps {
  motifId: string;
  motifLabel: string;
  puzzle: PuzzleData | null;
  isLoading: boolean;
  streak: number;
  onBack: () => void;
  onResult: (solved: boolean, motifId: string, puzzleId: string) => void;
  onNextPuzzle: () => void;
}

function parseUciMove(uci: string): { from: Square; to: Square; promotion?: "q" | "r" | "b" | "n" } | null {
  const clean = uci.trim();
  if (!/^[a-h][1-8][a-h][1-8][qrbnQRBN]?$/.test(clean)) return null;
  return {
    from: clean.slice(0, 2) as Square,
    to: clean.slice(2, 4) as Square,
    promotion: clean[4] ? (clean[4].toLowerCase() as "q" | "r" | "b" | "n") : undefined,
  };
}

function initializePuzzleState(puzzle: PuzzleData | null): {
  game: Chess;
  orientation: "white" | "black";
  moves: string[];
  setupMove: { from: string; to: string } | null;
  solutionStartIndex: number;
} {
  if (!puzzle || !puzzle.fen || !puzzle.moves) {
    return {
      game: new Chess(),
      orientation: "white",
      moves: [],
      setupMove: null,
      solutionStartIndex: 0,
    };
  }

  let game: Chess;
  try {
    game = new Chess(puzzle.fen);
  } catch {
    game = new Chess();
  }

  const moves = puzzle.moves.trim().split(/\s+/).filter(Boolean);
  const initialTurn = game.turn();
  let playerSide: "white" | "black" = initialTurn === "w" ? "black" : "white";
  let setupMove: { from: string; to: string } | null = null;
  let solutionStartIndex = 0;

  if (moves.length % 2 === 0 && moves.length > 0) {
    const parsed = parseUciMove(moves[0]);
    if (parsed) {
      try {
        const applied = game.move(parsed);
        if (applied) {
          setupMove = { from: applied.from, to: applied.to };
          solutionStartIndex = 1;
          playerSide = game.turn() === "w" ? "white" : "black";
        }
      } catch {}
    }
  } else {
    playerSide = initialTurn === "w" ? "white" : "black";
  }

  return { game, orientation: playerSide, moves, setupMove, solutionStartIndex };
}

type DrillStatus = "playing" | "solved" | "failed";

export function PracticeTrainer({
  motifId,
  motifLabel,
  puzzle,
  isLoading,
  streak,
  onBack,
  onResult,
  onNextPuzzle,
}: PracticeTrainerProps) {
  const [boardTheme] = useBoardTheme();
  const [hasMounted, setHasMounted] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const gameRef = useRef<Chess>(new Chess());
  const replyTimerRef = useRef<number | null>(null);
  const wrongTimerRef = useRef<number | null>(null);
  const shakeTimerRef = useRef<number | null>(null);
  const reportedRef = useRef<boolean>(false);

  const [fen, setFen] = useState<string>(() => new Chess().fen());
  const [moves, setMoves] = useState<string[]>([]);
  const [moveIndex, setMoveIndex] = useState<number>(0);
  const [playerColor, setPlayerColor] = useState<"w" | "b">("w");
  const [boardOrientation, setBoardOrientation] = useState<"white" | "black">("white");
  const [status, setStatus] = useState<DrillStatus>("playing");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [feedbackTone, setFeedbackTone] = useState<"neutral" | "success" | "error">("neutral");
  const [lastMoveSquares, setLastMoveSquares] = useState<{ from: string; to: string } | null>(null);
  const [wrongSquare, setWrongSquare] = useState<string | null>(null);
  const [isShaking, setIsShaking] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [selectedSquare, setSelectedSquare] = useState<Square | null>(null);
  const [legalTargets, setLegalTargets] = useState<string[]>([]);

  useEffect(() => {
    setHasMounted(true);
    setIsMuted(soundManager.getIsMuted());
  }, []);

  const clearTimers = useCallback(() => {
    if (replyTimerRef.current !== null) {
      window.clearTimeout(replyTimerRef.current);
      replyTimerRef.current = null;
    }
    if (wrongTimerRef.current !== null) {
      window.clearTimeout(wrongTimerRef.current);
      wrongTimerRef.current = null;
    }
    if (shakeTimerRef.current !== null) {
      window.clearTimeout(shakeTimerRef.current);
      shakeTimerRef.current = null;
    }
  }, []);

  const resetCurrentPuzzle = useCallback(() => {
    clearTimers();
    const init = initializePuzzleState(puzzle);
    gameRef.current = init.game;
    reportedRef.current = false;
    setFen(init.game.fen());
    setMoves(init.moves);
    setMoveIndex(init.solutionStartIndex);
    setPlayerColor(init.orientation === "white" ? "w" : "b");
    setBoardOrientation(init.orientation);
    setStatus("playing");
    setFeedback(null);
    setFeedbackTone("neutral");
    setLastMoveSquares(init.setupMove);
    setWrongSquare(null);
    setIsShaking(false);
    setShowHint(false);
    setSelectedSquare(null);
    setLegalTargets([]);
  }, [clearTimers, puzzle]);

  useEffect(() => {
    resetCurrentPuzzle();
    return () => clearTimers();
  }, [puzzle?.id, resetCurrentPuzzle, clearTimers]);

  const boardView = useMemo(() => {
    try {
      return new Chess(fen);
    } catch {
      return new Chess();
    }
  }, [fen]);

  const isPlayerTurn =
    !isLoading &&
    status === "playing" &&
    moveIndex < moves.length &&
    boardView.turn() === playerColor;

  // Auto-play opponent replies after 280ms
  useEffect(() => {
    if (isLoading || status !== "playing") return;
    if (moveIndex >= moves.length) return;
    if (gameRef.current.turn() === playerColor) return;

    const uci = moves[moveIndex];
    const parsed = parseUciMove(uci);
    if (!parsed) return;

    replyTimerRef.current = window.setTimeout(() => {
      try {
        const res = gameRef.current.move(parsed);
        if (!res) return;
        setFen(gameRef.current.fen());
        setLastMoveSquares({ from: res.from, to: res.to });
        setSelectedSquare(null);
        setLegalTargets([]);
        soundManager.playSoundForMove(res, gameRef.current, true, false);
        setMoveIndex((i) => i + 1);
      } catch {}
    }, 280);

    return () => {
      if (replyTimerRef.current !== null) {
        window.clearTimeout(replyTimerRef.current);
        replyTimerRef.current = null;
      }
    };
  }, [isLoading, status, moveIndex, moves, playerColor]);

  const hintCoords = useMemo(() => {
    if (!showHint || !isPlayerTurn || moveIndex >= moves.length) return null;
    const parsed = parseUciMove(moves[moveIndex]);
    return parsed ? { from: parsed.from, to: parsed.to } : null;
  }, [showHint, isPlayerTurn, moveIndex, moves]);

  const attemptMove = useCallback(
    (sourceSquare: Square, targetSquare: Square): boolean => {
      if (isLoading || status !== "playing" || !puzzle) return false;
      if (moveIndex >= moves.length) return false;
      const game = gameRef.current;
      if (game.turn() !== playerColor) return false;

      const piece = game.get(sourceSquare);
      if (!piece || piece.color !== playerColor) return false;

      const expected = parseUciMove(moves[moveIndex]);
      if (!expected) return false;

      let promotion: "q" | "r" | "b" | "n" | undefined;
      if (piece.type === "p" && (targetSquare[1] === "8" || targetSquare[1] === "1")) {
        promotion = expected.promotion || "q";
      }

      // Check legality on a probe board first
      const probe = new Chess(game.fen());
      let played;
      try {
        played = probe.move({ from: sourceSquare, to: targetSquare, promotion });
      } catch {
        return false;
      }
      if (!played) return false;

      const matchesMove =
        played.from === expected.from &&
        played.to === expected.to &&
        (!expected.promotion || played.promotion === expected.promotion);

      // Also accept immediate checkmate as a valid solution!
      const isMate = probe.isCheckmate();

      if (!matchesMove && !isMate) {
        soundManager.playIllegal();
        haptics.trigger("blunder");
        setFeedback("Incorrect — try again");
        setFeedbackTone("error");
        setWrongSquare(targetSquare);
        setIsShaking(true);
        setSelectedSquare(null);
        setLegalTargets([]);

        if (!reportedRef.current) {
          reportedRef.current = true;
          onResult(false, motifId, puzzle.id);
        }

        if (wrongTimerRef.current !== null) window.clearTimeout(wrongTimerRef.current);
        wrongTimerRef.current = window.setTimeout(() => setWrongSquare(null), 500);
        if (shakeTimerRef.current !== null) window.clearTimeout(shakeTimerRef.current);
        shakeTimerRef.current = window.setTimeout(() => setIsShaking(false), 400);
        return false;
      }

      const applied = game.move({ from: sourceSquare, to: targetSquare, promotion });
      if (!applied) return false;

      setFen(game.fen());
      setLastMoveSquares({ from: applied.from, to: applied.to });
      setShowHint(false);
      setWrongSquare(null);
      setSelectedSquare(null);
      setLegalTargets([]);

      const nextIdx = moveIndex + 1;
      const done = isMate || nextIdx >= moves.length;

      soundManager.playSoundForMove(applied, game, false, done);
      haptics.trigger(done ? "solve" : applied.captured ? "capture" : "move");

      if (done) {
        setMoveIndex(moves.length);
        setStatus("solved");
        setFeedback("Solved");
        setFeedbackTone("success");
        if (!reportedRef.current) {
          reportedRef.current = true;
          onResult(true, motifId, puzzle.id);
        }
      } else {
        setMoveIndex(nextIdx);
        setFeedback("Correct — keep going");
        setFeedbackTone("success");
      }

      return true;
    },
    [isLoading, status, puzzle, moveIndex, moves, playerColor, motifId, onResult]
  );

  const handleSquareClick = useCallback(
    (square: Square) => {
      if (!isPlayerTurn) return;
      if (selectedSquare && legalTargets.includes(square)) {
        attemptMove(selectedSquare, square);
        return;
      }
      if (selectedSquare === square) {
        setSelectedSquare(null);
        setLegalTargets([]);
        return;
      }
      const piece = gameRef.current.get(square);
      if (piece && piece.color === playerColor) {
        setSelectedSquare(square);
        setLegalTargets(gameRef.current.moves({ square, verbose: true }).map((m) => m.to));
      } else {
        setSelectedSquare(null);
        setLegalTargets([]);
      }
    },
    [isPlayerTurn, selectedSquare, legalTargets, attemptMove, playerColor]
  );

  const handleToggleSound = () => {
    const nextMuted = soundManager.toggleMute();
    setIsMuted(nextMuted);
  };

  const handleHint = () => {
    if (!isPlayerTurn || moveIndex >= moves.length) return;
    setShowHint(true);
    setFeedback("Hint highlighted on the board");
    setFeedbackTone("neutral");
  };

  const customSquareStyles = useMemo(() => {
    const styles: Record<string, React.CSSProperties> = {};
    if (lastMoveSquares) {
      styles[lastMoveSquares.from] = { backgroundColor: "rgba(194, 155, 120, 0.24)" };
      styles[lastMoveSquares.to] = { backgroundColor: "rgba(194, 155, 120, 0.36)" };
    }
    if (hintCoords) {
      styles[hintCoords.from] = {
        backgroundColor: "rgba(194, 155, 120, 0.45)",
        boxShadow: "inset 0 0 0 3px rgba(194, 155, 120, 0.95)",
      };
      styles[hintCoords.to] = {
        backgroundColor: "rgba(194, 155, 120, 0.32)",
        boxShadow: "inset 0 0 0 3px rgba(194, 155, 120, 0.88)",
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
    if (wrongSquare) {
      styles[wrongSquare] = {
        backgroundColor: "rgba(239, 68, 68, 0.48)",
        boxShadow: "inset 0 0 0 3px rgba(239, 68, 68, 0.95)",
      };
    }
    return styles;
  }, [lastMoveSquares, hintCoords, selectedSquare, legalTargets, wrongSquare, boardView]);

  const hintArrows = useMemo(() => {
    if (!hintCoords) return [];
    return [{ startSquare: hintCoords.from, endSquare: hintCoords.to, color: "#c29b78" }];
  }, [hintCoords]);

  const turnLabel = playerColor === "w" ? "White to move" : "Black to move";

  const statusText =
    feedback || (isLoading ? "Loading puzzle..." : status === "solved" ? "Solved" : turnLabel);

  return (
    <div className="max-w-md mx-auto w-full px-4 pt-6 sm:pt-8 pb-28">
      {/* Single-Row Top Bar aligned to board width */}
      <header className="flex items-center justify-between gap-3 mb-3.5">
        <div className="flex items-center gap-1.5 min-w-0">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to Practice"
            className="inline-flex items-center justify-center w-8 h-8 -ml-1.5 rounded-full text-zinc-400 hover:text-[#f5f5f5] hover:bg-white/[0.06] transition-colors shrink-0 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h1 className="text-base sm:text-lg font-semibold tracking-tight text-[#f5f5f5] truncate">
            {motifLabel}
          </h1>
          {puzzle?.rating && !isLoading && (
            <span className="font-mono text-[11px] text-zinc-500 shrink-0">
              {puzzle.rating}
            </span>
          )}
        </div>

        {/* Single muted status pill */}
        <div className="inline-flex items-center gap-1.5 h-7 px-2.5 rounded-full bg-white/[0.05] border border-white/[0.08] text-[11px] font-medium text-zinc-300 shrink-0">
          {streak > 0 ? (
            <>
              <Flame className="w-3 h-3 text-[#c29b78]" />
              <span className="font-mono text-[#c29b78]">{streak}</span>
            </>
          ) : (
            <span>{turnLabel}</span>
          )}
        </div>
      </header>

      {/* Chessboard Focal Point (Sharp 90-degree corners) */}
      <div
        className={`relative w-full aspect-square rounded-none border shadow-[0_18px_42px_rgba(0,0,0,0.65)] transition-colors ${
          wrongSquare
            ? "border-rose-500/80"
            : status === "solved"
            ? "border-[#c29b78]/60"
            : "border-white/[0.09]"
        } ${isShaking ? "animate-board-shake" : ""}`}
      >
        {hasMounted && !isLoading && puzzle ? (
          <Chessboard
            options={{
              id: `practice-board-${puzzle.id}`,
              position: fen,
              boardOrientation,
              allowDragging: isPlayerTurn,
              dragActivationDistance: 5,
              canDragPiece: ({ piece }) =>
                isPlayerTurn && piece.pieceType.startsWith(playerColor),
              onPieceDrop: ({ sourceSquare, targetSquare }) => {
                if (!targetSquare) return false;
                return attemptMove(sourceSquare as Square, targetSquare as Square);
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
          <div className="w-full h-full bg-[#11100e] flex items-center justify-center">
            <div className="w-7 h-7 rounded-full border-2 border-[#c29b78] border-t-transparent animate-spin" />
          </div>
        )}
      </div>

      {/* Single Unobtrusive 1-Line Feedback Strip (zero layout shift) */}
      <div className="mt-3 min-h-[24px] flex items-center justify-between px-0.5">
        <p
          className={`text-sm truncate ${
            feedbackTone === "error"
              ? "text-rose-300"
              : feedbackTone === "success"
              ? "text-[#e6c9a8]"
              : "text-zinc-400"
          }`}
        >
          {statusText}
        </p>
      </div>

      {/* Streamlined Bottom Action Strip (44px+ mobile touch targets) */}
      <div className="mt-2.5 grid grid-cols-5 rounded-xl bg-[#11100e]/75 border border-white/10 overflow-hidden divide-x divide-white/[0.06]">
        <button
          type="button"
          onClick={handleHint}
          disabled={!isPlayerTurn}
          aria-label="Hint"
          className="min-h-[46px] flex flex-col items-center justify-center gap-0.5 text-zinc-400 hover:text-[#c29b78] hover:bg-white/[0.04] disabled:opacity-35 transition-colors cursor-pointer"
        >
          <Lightbulb className="w-4 h-4" />
          <span className="text-[10px] font-medium">Hint</span>
        </button>

        <button
          type="button"
          onClick={resetCurrentPuzzle}
          aria-label="Reset"
          className="min-h-[46px] flex flex-col items-center justify-center gap-0.5 text-zinc-400 hover:text-[#f5f5f5] hover:bg-white/[0.04] transition-colors cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span className="text-[10px] font-medium">Retry</span>
        </button>

        <button
          type="button"
          onClick={() => setBoardOrientation((o) => (o === "white" ? "black" : "white"))}
          aria-label="Flip board"
          className="min-h-[46px] flex flex-col items-center justify-center gap-0.5 text-zinc-400 hover:text-[#f5f5f5] hover:bg-white/[0.04] transition-colors cursor-pointer"
        >
          <ArrowUpDown className="w-4 h-4" />
          <span className="text-[10px] font-medium">Flip</span>
        </button>

        <button
          type="button"
          onClick={handleToggleSound}
          aria-label={isMuted ? "Unmute sound" : "Mute sound"}
          className="min-h-[46px] flex flex-col items-center justify-center gap-0.5 text-zinc-400 hover:text-[#f5f5f5] hover:bg-white/[0.04] transition-colors cursor-pointer"
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          <span className="text-[10px] font-medium">Sound</span>
        </button>

        <button
          type="button"
          onClick={onNextPuzzle}
          aria-label={status === "solved" ? "Next puzzle" : "Skip puzzle"}
          className={`min-h-[46px] flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
            status === "solved"
              ? "bg-[#c29b78] text-[#0a0908] hover:bg-[#d4b08f] font-semibold"
              : "text-zinc-300 hover:text-[#c29b78] hover:bg-white/[0.04]"
          }`}
        >
          <ArrowRight className="w-4 h-4" />
          <span className="text-[10px] font-medium">
            {status === "solved" ? "Next" : "Skip"}
          </span>
        </button>
      </div>
    </div>
  );
}
