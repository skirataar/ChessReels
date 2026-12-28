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
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  Crown,
  Lightbulb,
  Lock,
  RotateCcw,
  Shuffle,
} from "lucide-react";
import { isOpeningUnlocked, type Opening } from "@/lib/openings";
import {
  advanceLineStage,
  getLineStage,
  loadAndSyncOpeningProgress,
  readLocalOpeningProgress,
  type OpeningProgressMap,
  type OpeningStage,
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

function createShuffledQueue(length: number, avoidFirst?: number): number[] {
  const arr = Array.from({ length }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  if (avoidFirst !== undefined && arr.length > 1 && arr[0] === avoidFirst) {
    const swapIdx = 1 + Math.floor(Math.random() * (arr.length - 1));
    [arr[0], arr[swapIdx]] = [arr[swapIdx], arr[0]];
  }
  return arr;
}

function getRandomCheckpointPly(moves: string[], side: "w" | "b"): number {
  const targetTurn = side === "w" ? 0 : 1;
  const minPly = 2; // always after move 1
  const maxPly = Math.max(minPly, moves.length - 4); // leave at least 2+ player moves
  const candidates: number[] = [];

  for (let p = minPly; p <= maxPly; p++) {
    if (p % 2 === targetTurn) {
      candidates.push(p);
    }
  }

  if (candidates.length === 0) {
    const fallback = Math.max(0, Math.min(moves.length - 2, 2));
    return fallback % 2 === targetTurn ? fallback : Math.max(0, fallback - 1);
  }

  return candidates[Math.floor(Math.random() * candidates.length)];
}

function buildStagePosition(
  moves: string[],
  startPly: number
): { game: Chess; lastMove: { from: string; to: string } | null } {
  const game = new Chess();
  let lastMove: { from: string; to: string } | null = null;
  for (let i = 0; i < startPly && i < moves.length; i++) {
    const res = game.move(moves[i]);
    if (!res) break;
    lastMove = { from: res.from, to: res.to };
  }
  return { game, lastMove };
}

function StageDots({ stage }: { stage: OpeningStage }) {
  return (
    <div
      className="flex items-center gap-1"
      aria-label={`Mastery stage ${stage} of 3`}
    >
      {[1, 2, 3].map((step) => (
        <span
          key={step}
          className={`w-3.5 h-[3px] rounded-full transition-colors ${
            stage >= step ? "bg-[#c29b78]" : "bg-white/15"
          }`}
        />
      ))}
    </div>
  );
}

type LineCompletionState = "none" | "advanced" | "mastered" | "mistakes" | "drill-done";

export function OpeningTrainer({ opening }: { opening: Opening }) {
  const [boardTheme] = useBoardTheme();
  const [hasMounted, setHasMounted] = useState(false);

  const [account, setAccount] = useState<{ id?: string; plan?: string; isPro?: boolean } | null>(null);
  const [isPaywallOpen, setIsPaywallOpen] = useState(false);
  const [isLineMenuOpen, setIsLineMenuOpen] = useState(false);
  const lineMenuRef = useRef<HTMLDivElement | null>(null);

  const [progressMap, setProgressMap] = useState<OpeningProgressMap>({});
  const [progressLoaded, setProgressLoaded] = useState(false);
  const [selectedLineIndex, setSelectedLineIndex] = useState(0);
  const [isRandomRecall, setIsRandomRecall] = useState(false);
  const [recallPositionNum, setRecallPositionNum] = useState(1);
  const [recallStreak, setRecallStreak] = useState(0);
  const activeLine = opening.lines[selectedLineIndex] || opening.lines[0];

  // Current run stage (0 = Learn, 1 = Recall, 2 = Pattern Drill, 3 = Mastered Replay Drill)
  const [activeRunStage, setActiveRunStage] = useState<OpeningStage>(0);
  const [isPatternDrillStart, setIsPatternDrillStart] = useState(false);
  const [startPly, setStartPly] = useState(0);

  // Drill state
  const gameRef = useRef<Chess>(new Chess());
  const opponentTimerRef = useRef<number | null>(null);
  const wrongFlashTimerRef = useRef<number | null>(null);
  const shakeTimerRef = useRef<number | null>(null);
  const autoNextTimerRef = useRef<number | null>(null);
  const recallQueueRef = useRef<number[]>([]);
  const lastInitKeyRef = useRef<string>("");
  const didAutoEnterRecallRef = useRef<boolean>(false);

  const [fen, setFen] = useState<string>(() => new Chess().fen());
  const [moveIndex, setMoveIndex] = useState<number>(0);
  const [runNonce, setRunNonce] = useState<number>(0);
  const [hadMistake, setHadMistake] = useState<boolean>(false);
  const [consecutiveMisses, setConsecutiveMisses] = useState<number>(0);
  const [completionState, setCompletionState] = useState<LineCompletionState>("none");
  const [lastNote, setLastNote] = useState<{ san: string; note: string } | null>(null);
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
    if (autoNextTimerRef.current !== null) {
      window.clearTimeout(autoNextTimerRef.current);
      autoNextTimerRef.current = null;
    }
  }, []);

  const popNextFromRecallQueue = useCallback(
    (avoidIdx?: number): { index: number; posInCycle: number } => {
      if (opening.lines.length === 0) return { index: 0, posInCycle: 1 };
      if (recallQueueRef.current.length === 0) {
        recallQueueRef.current = createShuffledQueue(opening.lines.length, avoidIdx);
      }
      const nextIndex = recallQueueRef.current.shift() ?? 0;
      const posInCycle = opening.lines.length - recallQueueRef.current.length;
      return { index: nextIndex, posInCycle };
    },
    [opening.lines.length]
  );

  const startLineRun = useCallback(
    (lineMoves: string[], runStage: OpeningStage) => {
      clearTimers();
      const useMidLine = runStage === 2 || runStage === 3;
      const checkpoint = useMidLine
        ? getRandomCheckpointPly(lineMoves, opening.side)
        : 0;

      const { game, lastMove } = buildStagePosition(lineMoves, checkpoint);
      gameRef.current = game;
      setActiveRunStage(runStage);
      setStartPly(checkpoint);
      setIsPatternDrillStart(useMidLine);
      setFen(game.fen());
      setMoveIndex(checkpoint);
      setRunNonce((n) => n + 1);
      setHadMistake(false);
      setConsecutiveMisses(0);
      setCompletionState("none");
      setLastNote(null);
      setStatusMessage(null);
      setIsWrongFlash(false);
      setWrongSquare(null);
      setIsShaking(false);
      setLastMoveSquares(lastMove);
      setSelectedSquare(null);
      setLegalTargets([]);
    },
    [clearTimers, opening.side]
  );

  // Hydrate account & progress map (set progressLoaded only after local + remote sync resolves)
  useEffect(() => {
    let cancelled = false;
    setHasMounted(true);
    readAccount();

    const local = readLocalOpeningProgress();
    setProgressMap(local);

    loadAndSyncOpeningProgress()
      .then((merged) => {
        if (!cancelled) {
          setProgressMap(merged);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) {
          setProgressLoaded(true);
        }
      });

    const handleUpdate = (e: Event) => {
      const custom = e as CustomEvent<OpeningProgressMap>;
      if (custom.detail) {
        setProgressMap(custom.detail);
      }
    };
    window.addEventListener("opening-progress-updated", handleUpdate);
    window.addEventListener("account-updated", readAccount);
    window.addEventListener("plan-updated", readAccount);
    window.addEventListener("storage", readAccount);
    return () => {
      cancelled = true;
      window.removeEventListener("opening-progress-updated", handleUpdate);
      window.removeEventListener("account-updated", readAccount);
      window.removeEventListener("plan-updated", readAccount);
      window.removeEventListener("storage", readAccount);
    };
  }, [readAccount]);

  const launchNextRandomRecall = useCallback(
    (avoidIdx?: number) => {
      const { index: nextIdx, posInCycle } = popNextFromRecallQueue(avoidIdx);
      const nextLine = opening.lines[nextIdx] || opening.lines[0];
      lastInitKeyRef.current = `${opening.slug}:${nextLine.id}`;
      setIsRandomRecall(true);
      setRecallPositionNum(posInCycle);
      setSelectedLineIndex(nextIdx);
      startLineRun(nextLine.moves, 3);
    },
    [opening.lines, opening.slug, popNextFromRecallQueue, startLineRun]
  );

  // Initialize board AFTER progressLoaded hydrates: auto-enter Mastery Recall if all lines are stage 3
  useEffect(() => {
    if (!hasMounted || !progressLoaded) return;
    if (!didAutoEnterRecallRef.current) {
      didAutoEnterRecallRef.current = true;
      const isOpeningMastered =
        opening.lines.length > 0 &&
        opening.lines.every((l) => getLineStage(progressMap, opening.slug, l.id) >= 3);

      if (isOpeningMastered) {
        recallQueueRef.current = createShuffledQueue(opening.lines.length);
        setRecallStreak(0);
        launchNextRandomRecall();
        return () => clearTimers();
      }
    }

    const key = `${opening.slug}:${activeLine.id}`;
    if (lastInitKeyRef.current === key) return;
    lastInitKeyRef.current = key;
    const savedStage = getLineStage(progressMap, opening.slug, activeLine.id);
    startLineRun(activeLine.moves, savedStage);
    return () => clearTimers();
  }, [
    hasMounted,
    progressLoaded,
    progressMap,
    opening.slug,
    opening.lines,
    activeLine.id,
    activeLine.moves,
    launchNextRandomRecall,
    startLineRun,
    clearTimers,
  ]);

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

  const savedLineStage = hasMounted
    ? getLineStage(progressMap, opening.slug, activeLine.id)
    : 0;

  // Handle line completion based on active 3-stage mode
  const completeLine = useCallback(
    (madeMistake: boolean) => {
      if (activeRunStage === 0) {
        // Stage 0 (Learn Mode) always advances to Stage 1
        setCompletionState("advanced");
        soundManager.playSuccess();
        haptics.trigger("solve");
        advanceLineStage(opening.slug, activeLine.id, 1).then(setProgressMap);
        return;
      }

      if (activeRunStage === 1) {
        if (madeMistake) {
          setCompletionState("mistakes");
          soundManager.play("move-opponent");
          return;
        }
        setCompletionState("advanced");
        soundManager.playSuccess();
        haptics.trigger("solve");
        advanceLineStage(opening.slug, activeLine.id, 2).then(setProgressMap);
        return;
      }

      if (activeRunStage === 2) {
        if (madeMistake) {
          setCompletionState("mistakes");
          soundManager.play("move-opponent");
          return;
        }
        setCompletionState("mastered");
        soundManager.playSuccess();
        haptics.trigger("solve");
        advanceLineStage(opening.slug, activeLine.id, 3).then(setProgressMap);
        try {
          confetti({
            particleCount: 44,
            spread: 58,
            origin: { y: 0.62 },
            colors: ["#c29b78", "#e8d3b9", "#f5f5f5", "#10b981"],
          });
        } catch {}
        return;
      }

      // Stage 3 replay / Mastery Recall drill
      if (isRandomRecall) {
        if (madeMistake) {
          setRecallStreak(0);
          setCompletionState("mistakes");
          soundManager.play("move-opponent");
          return;
        }
        setRecallStreak((s) => s + 1);
        setCompletionState("drill-done");
        soundManager.playSuccess();
        haptics.trigger("solve");
        if (autoNextTimerRef.current !== null) window.clearTimeout(autoNextTimerRef.current);
        autoNextTimerRef.current = window.setTimeout(() => {
          launchNextRandomRecall(selectedLineIndex);
        }, 900);
        return;
      }

      if (madeMistake) {
        setCompletionState("mistakes");
        soundManager.play("move-opponent");
        return;
      }
      setCompletionState("drill-done");
      soundManager.playSuccess();
      haptics.trigger("solve");
    },
    [activeRunStage, activeLine.id, opening.slug, isRandomRecall, launchNextRandomRecall, selectedLineIndex]
  );

  // Opponent auto-play after 300ms whenever it's opponent's turn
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
  }, [
    hasMounted,
    isUnlocked,
    moveIndex,
    runNonce,
    activeLine,
    opening.side,
    completionState,
    hadMistake,
    completeLine,
  ]);

  // Derived read-only Chess view from FEN so render stays pure
  const boardView = useMemo(() => {
    try {
      return new Chess(fen);
    } catch {
      return new Chess();
    }
  }, [fen]);

  const isPlayerTurn =
    completionState === "none" &&
    moveIndex < activeLine.moves.length &&
    boardView.turn() === opening.side;

  // Stage 0 (Learn Mode) shows guided hint upfront; Stages 1-3 show hint only after 2 consecutive misses
  const shouldShowGuidedHint = activeRunStage === 0 && isPlayerTurn;
  const shouldShowMistakeHint = consecutiveMisses >= 2 && isPlayerTurn;

  const activeHintCoords = useMemo(() => {
    if (!shouldShowGuidedHint && !shouldShowMistakeHint) return null;
    if (moveIndex >= activeLine.moves.length) return null;
    return resolveExpectedMoveCoords(fen, activeLine.moves[moveIndex]);
  }, [shouldShowGuidedHint, shouldShowMistakeHint, moveIndex, activeLine.moves, fen]);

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
              ? `Hint: play ${expectedSan}`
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
      setLastNote(note ? { san: applied.san, note } : null);

      setFen(game.fen());
      setLastMoveSquares({ from: applied.from, to: applied.to });
      setConsecutiveMisses(0);
      setStatusMessage(null);
      setIsPatternDrillStart(false);
      setIsWrongFlash(false);
      setWrongSquare(null);
      setSelectedSquare(null);
      setLegalTargets([]);

      const nextIndex = moveIndex + 1;
      const isLastPly = nextIndex >= activeLine.moves.length;
      soundManager.playSoundForMove(applied, game, false, isLastPly && (!hadMistake || activeRunStage === 0));
      haptics.trigger(applied.captured ? "capture" : "move");

      setMoveIndex(nextIndex);

      if (isLastPly) {
        completeLine(hadMistake);
      }

      return true;
    },
    [isUnlocked, completionState, moveIndex, activeLine, opening.side, hadMistake, activeRunStage, completeLine]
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
      styles[lastMoveSquares.from] = { backgroundColor: "rgba(194, 155, 120, 0.24)" };
      styles[lastMoveSquares.to] = { backgroundColor: "rgba(194, 155, 120, 0.36)" };
    }

    if (activeHintCoords) {
      styles[activeHintCoords.from] = {
        backgroundColor: "rgba(194, 155, 120, 0.45)",
        boxShadow: "inset 0 0 0 3px rgba(194, 155, 120, 0.95)",
      };
      styles[activeHintCoords.to] = {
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

    if (isWrongFlash && wrongSquare) {
      styles[wrongSquare] = {
        backgroundColor: "rgba(239, 68, 68, 0.48)",
        boxShadow: "inset 0 0 0 3px rgba(239, 68, 68, 0.95)",
      };
    }

    return styles;
  }, [lastMoveSquares, activeHintCoords, selectedSquare, legalTargets, isWrongFlash, wrongSquare, boardView]);

  const hintArrows = useMemo(() => {
    if (!activeHintCoords) return [];
    return [
      {
        startSquare: activeHintCoords.from,
        endSquare: activeHintCoords.to,
        color: "#c29b78",
      },
    ];
  }, [activeHintCoords]);

  const nextLineIndex =
    selectedLineIndex + 1 < opening.lines.length ? selectedLineIndex + 1 : null;

  // Loading state during mount & progress hydration to avoid flashes / stale mode checks
  if (!hasMounted || !progressLoaded) {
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

  // Stage label for the minimalist top bar
  const stageBadge = isRandomRecall
    ? { counter: "3/3", label: "Mastery Recall" }
    : activeRunStage === 0
    ? { counter: "Stage 1/3", label: "Learn" }
    : activeRunStage === 1
    ? { counter: "Stage 2/3", label: "Recall" }
    : activeRunStage === 2
    ? { counter: "Stage 3/3", label: "Pattern Drill" }
    : { counter: "3/3", label: "Pattern Drill" };

  // Single unobtrusive 1-line strip content
  const learnPrompt = (() => {
    if (!isPlayerTurn || moveIndex >= activeLine.moves.length) return null;
    const expected = activeLine.moves[moveIndex];
    const note = activeLine.notes?.[moveIndex];
    return note || `Play ${expected}`;
  })();

  const stripText =
    completionState === "none" && statusMessage
      ? statusMessage
      : activeRunStage === 0 && isPlayerTurn && learnPrompt
      ? learnPrompt
      : lastNote
      ? `${lastNote.san}: ${lastNote.note}`
      : isPatternDrillStart && isPlayerTurn
      ? "Pattern Drill — continue from here"
      : isPlayerTurn
      ? `Your move as ${opening.side === "w" ? "White" : "Black"}`
      : completionState === "none"
      ? "Opponent replying..."
      : null;

  const remainingPlies = Math.max(0, activeLine.moves.length - moveIndex);
  const donePlies = Math.max(0, moveIndex - startPly);
  const totalRunPlies = Math.max(1, activeLine.moves.length - startPly);
  const runPct = Math.round((donePlies / totalRunPlies) * 100);

  return (
    <div className="min-h-screen w-full bg-[#0a0908] text-[#f5f5f5] selection:bg-[#c29b78] selection:text-[#0a0908]">
      <div className="max-w-md mx-auto px-4 pt-6 sm:pt-8 pb-28">
        {/* Sleek Single-Row Top Bar (Full-width anchor for dropdown) */}
        <header ref={lineMenuRef} className="relative z-[60] mb-2">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 min-w-0">
              <Link
                href="/openings"
                aria-label="Back to Openings"
                className="inline-flex items-center justify-center w-8 h-8 -ml-1.5 rounded-full text-zinc-400 hover:text-[#f5f5f5] hover:bg-white/[0.06] transition-colors shrink-0"
              >
                <ChevronLeft className="w-5 h-5" />
              </Link>
              <Link
                href={`/openings/${opening.slug}/guide`}
                title={`${opening.name} Guide`}
                className="group inline-flex items-center gap-1.5 min-w-0 hover:text-[#c29b78] transition-colors"
              >
                <h1 className="text-base sm:text-lg font-semibold tracking-tight text-[#f5f5f5] group-hover:text-[#c29b78] truncate transition-colors">
                  {opening.name}
                </h1>
                <BookOpen className="w-3.5 h-3.5 text-[#c29b78]/80 group-hover:text-[#c29b78] shrink-0 transition-colors" />
              </Link>
            </div>

            {/* Compact Non-Truncating Line Selector Pill */}
            <button
              type="button"
              onClick={() => setIsLineMenuOpen((prev) => !prev)}
              aria-expanded={isLineMenuOpen}
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.12] text-xs font-medium text-zinc-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {isRandomRecall ? (
                <>
                  <Shuffle className="w-3 h-3 text-[#c29b78] shrink-0" />
                  <span className="text-[#c29b78]">Random Recall</span>
                </>
              ) : (
                <span className="font-mono text-[#e6c9a8]">
                  Line {selectedLineIndex + 1} / {opening.lines.length}
                </span>
              )}
              <ChevronDown
                className={`w-3.5 h-3.5 text-zinc-400 shrink-0 transition-transform ${
                  isLineMenuOpen ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>

          {/* Full-Width Dropdown Panel aligned to board width */}
          <AnimatePresence>
            {isLineMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.99 }}
                transition={{ duration: 0.14 }}
                className="absolute left-0 right-0 w-full mt-2 rounded-xl bg-[#141210]/95 backdrop-blur-xl border border-white/15 shadow-2xl py-1.5 z-[60] max-h-[60vh] overflow-y-auto"
              >
                <button
                  type="button"
                  onClick={() => {
                    setIsLineMenuOpen(false);
                    if (!isRandomRecall) {
                      recallQueueRef.current = createShuffledQueue(
                        opening.lines.length,
                        selectedLineIndex
                      );
                      setRecallStreak(0);
                    }
                    launchNextRandomRecall(selectedLineIndex);
                  }}
                  className={`w-full px-4 py-3 flex items-center justify-between gap-3 text-left text-xs border-b border-white/[0.08] transition-colors cursor-pointer ${
                    isRandomRecall
                      ? "bg-[#c29b78]/12 text-[#c29b78] font-medium"
                      : "text-zinc-200 hover:bg-white/[0.05] hover:text-[#c29b78]"
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <Shuffle className="w-3.5 h-3.5 shrink-0" />
                    <span>Random Recall Mode</span>
                  </span>
                  <span className="font-mono text-[10px] text-zinc-500 shrink-0">
                    {opening.lines.length} lines
                  </span>
                </button>

                {opening.lines.map((line, idx) => {
                  const isSelected = !isRandomRecall && idx === selectedLineIndex;
                  const lineStage = getLineStage(progressMap, opening.slug, line.id);
                  return (
                    <button
                      key={line.id}
                      type="button"
                      onClick={() => {
                        setIsRandomRecall(false);
                        lastInitKeyRef.current = "";
                        setSelectedLineIndex(idx);
                        setIsLineMenuOpen(false);
                      }}
                      className={`w-full px-4 py-3 flex items-center justify-between gap-3 text-left text-xs transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-white/[0.08] text-[#f5f5f5] font-medium"
                          : "text-zinc-300 hover:bg-white/[0.05] hover:text-white"
                      }`}
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <span className="font-mono text-zinc-500 shrink-0 w-5 text-right">
                          {idx + 1}.
                        </span>
                        <span className="line-clamp-1">{line.name}</span>
                      </span>
                      <div className="shrink-0">
                        <StageDots stage={lineStage} />
                      </div>
                    </button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        {/* Active Line Name & Minimalist Stage / Recall Indicator Row */}
        <div className="flex items-center justify-between gap-3 px-0.5 mb-2.5">
          {isRandomRecall ? (
            <>
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs font-medium text-[#c29b78]">
                  <span>Mastery Recall</span>
                  <span aria-hidden="true" className="w-1 h-1 rounded-full bg-[#c29b78]/60" />
                  <span className="text-zinc-300 font-normal">Random Positions</span>
                </div>
                <div className="text-xs text-zinc-500 mt-0.5 line-clamp-1">
                  {activeLine.name}
                </div>
              </div>

              <div className="flex flex-col items-end gap-0.5 shrink-0 font-mono text-[11px]">
                <span className="text-zinc-300">
                  Position {recallPositionNum} / {opening.lines.length}
                </span>
                {recallStreak > 0 && (
                  <span className="text-[#c29b78]">{recallStreak} streak</span>
                )}
              </div>
            </>
          ) : (
            <>
              <div className="min-w-0">
                <div className="text-sm font-medium text-zinc-100 leading-snug line-clamp-1">
                  {activeLine.name}
                </div>
                <div className="flex items-center gap-2 text-xs mt-0.5">
                  <span className="font-mono text-[#c29b78] font-medium">
                    {stageBadge.counter}
                  </span>
                  <span aria-hidden="true" className="w-1 h-1 rounded-full bg-zinc-700" />
                  <span className="text-zinc-400">{stageBadge.label}</span>
                  {savedLineStage === 3 && (
                    <>
                      <span aria-hidden="true" className="w-1 h-1 rounded-full bg-zinc-700" />
                      <span className="text-[10px] uppercase tracking-wider text-[#c29b78]">
                        Mastered
                      </span>
                    </>
                  )}
                </div>
              </div>

              <div className="shrink-0 self-end pb-1">
                <StageDots stage={savedLineStage} />
              </div>
            </>
          )}
        </div>

        {/* Thin Run Progress Bar */}
        <div className="h-[2px] w-full rounded-full bg-white/[0.07] overflow-hidden mb-3">
          <div
            style={{ width: `${runPct}%` }}
            className={`h-full rounded-full transition-all duration-200 ${
              hadMistake && activeRunStage > 0 ? "bg-amber-400" : "bg-[#c29b78]"
            }`}
          />
        </div>

        {/* Pattern Drill Checkpoint Pill */}
        {isPatternDrillStart && completionState === "none" && (
          <div className="mb-2.5 inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#c29b78]/10 border border-[#c29b78]/25 text-[11px] font-medium text-[#e6c9a8]">
            <span>Pattern Drill</span>
            <span aria-hidden="true" className="w-1 h-1 rounded-full bg-[#c29b78]" />
            <span>Continue from here ({remainingPlies} plies left)</span>
          </div>
        )}

        {/* Interactive Chessboard (Sharp 90-degree corners, isolated stacking context) */}
        <div
          className={`relative z-0 isolate w-full aspect-square rounded-none border shadow-[0_18px_42px_rgba(0,0,0,0.65)] transition-colors ${
            isWrongFlash
              ? "border-rose-500/80"
              : completionState === "mastered" || completionState === "advanced"
              ? "border-[#c29b78]/60"
              : "border-white/[0.09]"
          } ${isShaking ? "animate-board-shake" : ""}`}
        >
          <Chessboard
            options={{
              id: `opening-trainer-${opening.slug}-${activeLine.id}-${activeRunStage}-${runNonce}`,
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
          <div className="mt-3.5 flex items-start justify-between gap-3 px-0.5">
            <div className="flex items-start gap-2 min-w-0">
              {(shouldShowGuidedHint || shouldShowMistakeHint) && (
                <Lightbulb className="w-3.5 h-3.5 text-[#c29b78] shrink-0 mt-0.5" />
              )}
              {statusMessage && !shouldShowMistakeHint && !shouldShowGuidedHint && (
                <AlertCircle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
              )}
              <p
                className={`text-sm leading-snug ${
                  statusMessage && !shouldShowMistakeHint
                    ? "text-rose-300"
                    : "text-neutral-300"
                }`}
              >
                {stripText}
              </p>
            </div>

            <button
              type="button"
              onClick={() => startLineRun(activeLine.moves, activeRunStage)}
              aria-label="Reset line"
              className="inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-[#f5f5f5] transition-colors shrink-0 mt-0.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        )}

        {/* Instant Completion Action Strip (Zero Interstitials / Ads) */}
        <AnimatePresence mode="wait">
          {completionState === "advanced" && (
            <motion.div
              key="stage-advanced"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="mt-4 flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#11100e]/90 border border-[#c29b78]/30"
            >
              <div className="flex items-center gap-2 min-w-0">
                <CheckCircle2 className="w-4 h-4 text-[#c29b78] shrink-0" />
                <span className="text-sm text-neutral-200 truncate">
                  {activeRunStage === 0
                    ? "Stage 1 complete — ready to recall"
                    : "Stage 2 complete — ready for drill"}
                </span>
              </div>
              <button
                type="button"
                onClick={() =>
                  startLineRun(activeLine.moves, (activeRunStage + 1) as OpeningStage)
                }
                className="h-8 px-3.5 rounded-lg bg-[#c29b78] hover:bg-[#d4b08f] text-[#0a0908] text-xs font-bold inline-flex items-center gap-1 transition-colors shrink-0 cursor-pointer whitespace-nowrap"
              >
                <span>
                  {activeRunStage === 0 ? "Continue to Stage 2/3" : "Continue to Stage 3/3"}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          )}

          {completionState === "mastered" && (
            <motion.div
              key="stage-mastered"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="mt-4 flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#11100e]/90 border border-[#c29b78]/35"
            >
              <div className="flex items-center gap-2 min-w-0">
                <CheckCircle2 className="w-4 h-4 text-[#c29b78] shrink-0" />
                <span className="text-sm text-neutral-200 truncate">
                  Line mastered (3/3)
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => startLineRun(activeLine.moves, 3)}
                  aria-label="Replay random drill"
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

          {completionState === "drill-done" && (
            <motion.div
              key="drill-done"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="mt-4 flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#11100e]/90 border border-[#c29b78]/30"
            >
              <div className="flex items-center gap-2 min-w-0">
                <CheckCircle2 className="w-4 h-4 text-[#c29b78] shrink-0" />
                <span className="text-sm text-neutral-200 truncate">
                  {isRandomRecall ? "Clean recall" : "Clean pattern drill"}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {isRandomRecall ? (
                  <button
                    type="button"
                    onClick={() => launchNextRandomRecall(selectedLineIndex)}
                    className="h-8 px-3.5 rounded-lg bg-[#c29b78] hover:bg-[#d4b08f] text-[#0a0908] text-xs font-bold inline-flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Next Position</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => startLineRun(activeLine.moves, 3)}
                      className="h-8 px-2.5 rounded-lg text-xs text-zinc-300 hover:text-[#f5f5f5] transition-colors cursor-pointer"
                    >
                      Again
                    </button>
                    {nextLineIndex !== null && (
                      <button
                        type="button"
                        onClick={() => setSelectedLineIndex(nextLineIndex)}
                        className="h-8 px-3.5 rounded-lg bg-[#c29b78] hover:bg-[#d4b08f] text-[#0a0908] text-xs font-bold inline-flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <span>Next Line</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </>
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
                {isRandomRecall
                  ? "Completed with mistakes"
                  : "Line complete with mistakes — run it again cleanly to advance."}
              </p>
              <div className="flex items-center gap-2 shrink-0">
                {isRandomRecall ? (
                  <>
                    <button
                      type="button"
                      onClick={() => startLineRun(activeLine.moves, 3)}
                      aria-label="Retry"
                      className="h-8 px-2.5 rounded-lg text-xs text-zinc-300 hover:text-[#f5f5f5] transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => launchNextRandomRecall(selectedLineIndex)}
                      className="h-8 px-3.5 rounded-lg bg-[#c29b78] hover:bg-[#d4b08f] text-[#0a0908] text-xs font-bold inline-flex items-center justify-center gap-1 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <span>Next Position</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => startLineRun(activeLine.moves, activeRunStage)}
                    className="h-8 px-3.5 rounded-lg bg-[#c29b78] hover:bg-[#d4b08f] text-[#0a0908] text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Retry</span>
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
