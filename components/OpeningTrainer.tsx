"use client";

import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import Link from "next/link";
import { Chess, type Square } from "chess.js";
import { Chessboard } from "react-chessboard";
import confetti from "canvas-confetti";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Crown,
  Flame,
  Lightbulb,
  Lock,
  RotateCcw,
  Shuffle,
} from "lucide-react";
import { isOpeningUnlocked, type Opening } from "@/lib/openings";
import {
  advanceLineStage,
  getLineStage,
  isOpeningFullyMastered,
  loadAndSyncOpeningProgress,
  readLocalOpeningProgress,
  touchOpeningDailyStreak,
  type OpeningProgressMap,
  type OpeningStage,
} from "@/lib/openingProgress";
import { getBoardHintPalette, useBoardTheme } from "@/lib/boardThemes";
import { BoardHintArrow } from "@/components/BoardHintArrow";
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

/**
 * Builds FEN and last-move square history from ply 0 up to `uptoPly` (inclusive).
 * Length of `fens` and `squares` is `uptoPly + 1`.
 */
function buildLineHistoryUpTo(
  moves: string[],
  uptoPly: number
): {
  game: Chess;
  fens: string[];
  squares: Array<{ from: string; to: string } | null>;
} {
  const game = new Chess();
  const fens: string[] = [game.fen()];
  const squares: Array<{ from: string; to: string } | null> = [null];
  const limit = Math.max(0, Math.min(uptoPly, moves.length));

  for (let i = 0; i < limit; i++) {
    const res = game.move(moves[i]);
    if (!res) break;
    fens.push(game.fen());
    squares.push({ from: res.from, to: res.to });
  }

  return { game, fens, squares };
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

function formatElapsedTimer(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

const IOS_SPRING = { type: "spring" as const, stiffness: 380, damping: 32 };
const IOS_EASE = [0.22, 1, 0.36, 1] as const;
const RECALL_RUN_SIZE = 5;

type LineCompletionState =
  | "none"
  | "advanced"
  | "mastered"
  | "drill-done"
  | "recall-missed";
type RecallSegmentStatus = "pending" | "clean" | "missed";
type StepStatus = "upcoming" | "skipped" | "correct" | "missed";
type DrillPhase = "normal" | "reviewing-mistakes";

export function OpeningTrainer({ opening }: { opening: Opening }) {
  const [boardTheme] = useBoardTheme();
  const hintPalette = useMemo(
    () => getBoardHintPalette(boardTheme.id),
    [boardTheme.id]
  );

  const [hasMounted, setHasMounted] = useState(false);
  const [account, setAccount] = useState<{ id?: string; plan?: string; isPro?: boolean } | null>(null);
  const [isPaywallOpen, setIsPaywallOpen] = useState(false);
  const [isLineMenuOpen, setIsLineMenuOpen] = useState(false);
  const lineMenuRef = useRef<HTMLDivElement | null>(null);

  const [progressMap, setProgressMap] = useState<OpeningProgressMap>({});
  const [progressLoaded, setProgressLoaded] = useState(false);
  const [selectedLineIndex, setSelectedLineIndex] = useState(0);
  const [isRandomRecall, setIsRandomRecall] = useState(false);
  const [recallRunLines, setRecallRunLines] = useState<number[]>([]);
  const [recallRunIndex, setRecallRunIndex] = useState(0);
  const [recallRunResults, setRecallRunResults] = useState<RecallSegmentStatus[]>(() =>
    Array.from({ length: RECALL_RUN_SIZE }, () => "pending")
  );
  const [recallFlashIndex, setRecallFlashIndex] = useState<number | null>(null);
  const [recallStreak, setRecallStreak] = useState(0);
  const [recallBestStreak, setRecallBestStreak] = useState(0);
  const [recallElapsedSeconds, setRecallElapsedSeconds] = useState(0);
  const [recallPlayerMovesCount, setRecallPlayerMovesCount] = useState(0);
  const [isRecallSummaryOpen, setIsRecallSummaryOpen] = useState(false);
  const activeLine = opening.lines[selectedLineIndex] || opening.lines[0];

  // Current run stage (0 = Learn, 1 = Recall, 2 = Pattern Drill, 3 = Mastered Replay Drill)
  const [activeRunStage, setActiveRunStage] = useState<OpeningStage>(0);
  const [isPatternDrillStart, setIsPatternDrillStart] = useState(false);
  const [startPly, setStartPly] = useState(0);

  // Step circles & targeted mistake review state
  const [drillPhase, setDrillPhase] = useState<DrillPhase>("normal");
  const [stepStatuses, setStepStatuses] = useState<Record<number, StepStatus>>({});
  const [missedPlies, setMissedPlies] = useState<number[]>([]);
  const [reviewQueue, setReviewQueue] = useState<number[]>([]);

  // Board & history state
  const gameRef = useRef<Chess>(new Chess());
  const opponentTimerRef = useRef<number | null>(null);
  const wrongFlashTimerRef = useRef<number | null>(null);
  const shakeTimerRef = useRef<number | null>(null);
  const autoNextTimerRef = useRef<number | null>(null);
  const reviewJumpTimerRef = useRef<number | null>(null);
  const recallQueueRef = useRef<number[]>([]);
  const recallFlashTimerRef = useRef<number | null>(null);
  const lastInitKeyRef = useRef<string>("");
  const didAutoEnterRecallRef = useRef<boolean>(false);

  const [fenHistory, setFenHistory] = useState<string[]>(() => [new Chess().fen()]);
  const [moveSquaresHistory, setMoveSquaresHistory] = useState<
    Array<{ from: string; to: string } | null>
  >([null]);
  const [moveIndex, setMoveIndex] = useState<number>(0);
  const [viewPly, setViewPly] = useState<number>(0);

  const [runNonce, setRunNonce] = useState<number>(0);
  const [manualHint, setManualHint] = useState<boolean>(false);
  const [completionState, setCompletionState] = useState<LineCompletionState>("none");
  const [lastNote, setLastNote] = useState<{ san: string; note: string } | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isWrongFlash, setIsWrongFlash] = useState<boolean>(false);
  const [wrongSquare, setWrongSquare] = useState<string | null>(null);
  const [isShaking, setIsShaking] = useState<boolean>(false);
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
    const timers = [
      opponentTimerRef,
      wrongFlashTimerRef,
      shakeTimerRef,
      autoNextTimerRef,
      reviewJumpTimerRef,
      recallFlashTimerRef,
    ];
    for (const ref of timers) {
      if (ref.current !== null) {
        window.clearTimeout(ref.current);
        ref.current = null;
      }
    }
  }, []);

  const drawRecallRunSet = useCallback(
    (avoidIdx?: number): number[] => {
      const total = opening.lines.length;
      if (total === 0) return [0];
      const count = Math.min(RECALL_RUN_SIZE, total);
      const picked: number[] = [];
      for (let i = 0; i < count; i++) {
        if (recallQueueRef.current.length === 0) {
          recallQueueRef.current = createShuffledQueue(
            total,
            i === 0 ? avoidIdx : picked[picked.length - 1]
          );
        }
        let next = recallQueueRef.current.shift() ?? 0;
        if (picked.includes(next)) {
          const fallback = Array.from({ length: total }, (_, idx) => idx).find(
            (idx) => !picked.includes(idx)
          );
          if (fallback !== undefined) next = fallback;
        }
        picked.push(next);
      }
      return picked;
    },
    [opening.lines.length]
  );

  /**
   * Positions the board at `targetUserPly - 1` when `targetUserPly > 0` so the unified
   * opponent auto-move effect animates the opponent's preceding move cleanly after 350ms.
   */
  const jumpBoardToPlayerPly = useCallback(
    (lineMoves: string[], targetUserPly: number, onReadyNote?: string) => {
      if (opponentTimerRef.current !== null) {
        window.clearTimeout(opponentTimerRef.current);
        opponentTimerRef.current = null;
      }

      const prePly = targetUserPly > 0 ? targetUserPly - 1 : 0;
      const { game, fens, squares } = buildLineHistoryUpTo(lineMoves, prePly);
      gameRef.current = game;
      setFenHistory(fens);
      setMoveSquaresHistory(squares);
      setMoveIndex(prePly);
      setViewPly(prePly);
      setSelectedSquare(null);
      setLegalTargets([]);
      setManualHint(false);
      setIsWrongFlash(false);
      setWrongSquare(null);
      if (onReadyNote) setStatusMessage(onReadyNote);
    },
    []
  );

  const startLineRun = useCallback(
    (
      lineMoves: string[],
      runStage: OpeningStage,
      options?: { fixedStartPly?: number; statusBanner?: string }
    ) => {
      clearTimers();
      const useMidLine = runStage === 2 || runStage === 3;
      const firstUserPly =
        options?.fixedStartPly !== undefined
          ? options.fixedStartPly
          : useMidLine
          ? getRandomCheckpointPly(lineMoves, opening.side)
          : opening.side === "b"
          ? 1
          : 0;

      const initialStatuses: Record<number, StepStatus> = {};
      if (firstUserPly > 1) {
        const turnVal = opening.side === "w" ? 0 : 1;
        for (let p = turnVal; p < firstUserPly; p += 2) {
          initialStatuses[p] = "skipped";
        }
      }

      setActiveRunStage(runStage);
      setStartPly(firstUserPly);
      setIsPatternDrillStart(useMidLine);
      setDrillPhase("normal");
      setStepStatuses(initialStatuses);
      setMissedPlies([]);
      setReviewQueue([]);
      setRunNonce((n) => n + 1);
      setCompletionState("none");
      setLastNote(null);
      setStatusMessage(options?.statusBanner ?? null);
      setIsShaking(false);

      jumpBoardToPlayerPly(lineMoves, firstUserPly, options?.statusBanner);
    },
    [clearTimers, opening.side, jumpBoardToPlayerPly]
  );

  // Hydrate account & progress map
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

  const loadRecallRunPosition = useCallback(
    (posIndex: number, runLineIndices: number[]) => {
      const targetIdx = runLineIndices[posIndex] ?? 0;
      const targetLine = opening.lines[targetIdx] || opening.lines[0];
      lastInitKeyRef.current = `${opening.slug}:${targetLine.id}`;
      setIsRandomRecall(true);
      setIsRecallSummaryOpen(false);
      setRecallRunIndex(posIndex);
      setSelectedLineIndex(targetIdx);
      startLineRun(targetLine.moves, 3);
    },
    [opening.lines, opening.slug, startLineRun]
  );

  const startFreshRecallRun = useCallback(
    (avoidIdx?: number) => {
      const runSet = drawRecallRunSet(avoidIdx);
      setRecallRunLines(runSet);
      setRecallRunResults(Array.from({ length: runSet.length }, () => "pending"));
      setRecallFlashIndex(null);
      setRecallStreak(0);
      setRecallBestStreak(0);
      setRecallElapsedSeconds(0);
      setRecallPlayerMovesCount(0);
      setIsRecallSummaryOpen(false);
      loadRecallRunPosition(0, runSet);
    },
    [drawRecallRunSet, loadRecallRunPosition]
  );

  // Unmount-only cleanup so state transitions never cancel scheduled opponent moves
  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  // Initialize board AFTER progressLoaded hydrates
  useEffect(() => {
    if (!hasMounted || !progressLoaded) return;
    if (!didAutoEnterRecallRef.current) {
      didAutoEnterRecallRef.current = true;
      const lineIds = opening.lines.map((l) => l.id);
      const isOpeningMastered = isOpeningFullyMastered(
        progressMap,
        opening.slug,
        lineIds
      );

      if (isOpeningMastered) {
        recallQueueRef.current = createShuffledQueue(opening.lines.length);
        startFreshRecallRun();
        return;
      }

      // Resume partially mastered opening at the first unmastered line
      const masteredCount = lineIds.filter(
        (id) => getLineStage(progressMap, opening.slug, id) >= 3
      ).length;
      if (masteredCount > 0 && masteredCount < opening.lines.length) {
        const nextUnmasteredIdx = opening.lines.findIndex(
          (l) => getLineStage(progressMap, opening.slug, l.id) < 3
        );
        if (nextUnmasteredIdx > 0 && nextUnmasteredIdx !== selectedLineIndex) {
          setSelectedLineIndex(nextUnmasteredIdx);
          return;
        }
      }
    }

    const key = `${opening.slug}:${activeLine.id}`;
    if (lastInitKeyRef.current === key) return;
    lastInitKeyRef.current = key;
    const savedStage = getLineStage(progressMap, opening.slug, activeLine.id);
    startLineRun(activeLine.moves, savedStage);
  }, [
    hasMounted,
    progressLoaded,
    progressMap,
    opening.slug,
    opening.lines,
    selectedLineIndex,
    activeLine.id,
    activeLine.moves,
    startFreshRecallRun,
    startLineRun,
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
  const isOpeningMastered =
    hasMounted &&
    isOpeningFullyMastered(
      progressMap,
      opening.slug,
      opening.lines.map((l) => l.id)
    );

  // User plies across the ENTIRE line (1 circle per user move from start to finish)
  const userPlies = useMemo(() => {
    const targetTurn = opening.side === "w" ? 0 : 1;
    const list: number[] = [];
    for (let p = targetTurn; p < activeLine.moves.length; p += 2) {
      list.push(p);
    }
    return list;
  }, [activeLine.moves.length, opening.side]);

  const activeUserPly = moveIndex;
  const activeStepIdx = userPlies.indexOf(activeUserPly);
  const currentStepNumber =
    activeStepIdx >= 0
      ? activeStepIdx + 1
      : Math.min(userPlies.length, Math.max(1, userPlies.filter((p) => p <= activeUserPly).length));
  const totalUserSteps = userPlies.length;

  // Handle completing a normal line run
  const handleNormalLineFinished = useCallback(
    (finalMissedPlies: number[]) => {
      // Stage 0 (Learn Mode) always advances to Stage 1
      if (activeRunStage === 0) {
        setCompletionState("advanced");
        soundManager.playSuccess();
        haptics.trigger("solve");
        advanceLineStage(opening.slug, activeLine.id, 1).then(setProgressMap);
        return;
      }

      // 5-Position Recall Run handling (clean or mistake advances through the 5-set)
      if (isRandomRecall) {
        const isClean = finalMissedPlies.length === 0;
        const nextResults: RecallSegmentStatus[] = recallRunResults.map((r, i) =>
          i === recallRunIndex ? (isClean ? "clean" : "missed") : r
        );
        setRecallRunResults(nextResults);

        if (isClean) {
          const nextStreak = recallStreak + 1;
          setRecallStreak(nextStreak);
          setRecallBestStreak((prev) => Math.max(prev, nextStreak));
          setRecallFlashIndex(recallRunIndex);
          if (recallFlashTimerRef.current !== null) {
            window.clearTimeout(recallFlashTimerRef.current);
          }
          recallFlashTimerRef.current = window.setTimeout(() => {
            setRecallFlashIndex(null);
          }, 520);
          setCompletionState("drill-done");
          soundManager.playSuccess();
          haptics.trigger("solve");
        } else {
          setRecallStreak(0);
          setCompletionState("recall-missed");
          haptics.trigger("button");
        }

        const nextPosIdx = recallRunIndex + 1;
        const totalInRun = recallRunLines.length || RECALL_RUN_SIZE;
        if (autoNextTimerRef.current !== null) window.clearTimeout(autoNextTimerRef.current);

        if (nextPosIdx < totalInRun) {
          autoNextTimerRef.current = window.setTimeout(() => {
            loadRecallRunPosition(nextPosIdx, recallRunLines);
          }, 780);
        } else {
          // 5-Position Recall Run complete -> update daily streak once per day
          touchOpeningDailyStreak();
          const cleanTotal = nextResults.filter((r) => r === "clean").length;
          autoNextTimerRef.current = window.setTimeout(() => {
            setIsRecallSummaryOpen(true);
            if (cleanTotal >= Math.max(3, totalInRun - 1)) {
              try {
                confetti({
                  particleCount: 48,
                  spread: 62,
                  origin: { y: 0.58 },
                  colors: ["#c29b78", "#e8d3b9", "#f5f5f5", "#10b981"],
                });
              } catch {}
            }
          }, 520);
        }
        return;
      }

      // If mistakes/hints occurred in Stage 1, 2, or 3 -> enter Targeted Mistake Redo!
      if (finalMissedPlies.length > 0) {
        const sortedQueue = [...finalMissedPlies].sort((a, b) => a - b);
        setDrillPhase("reviewing-mistakes");
        setReviewQueue(sortedQueue);
        setStatusMessage("Reviewing missed steps");
        if (reviewJumpTimerRef.current !== null) {
          window.clearTimeout(reviewJumpTimerRef.current);
        }
        reviewJumpTimerRef.current = window.setTimeout(() => {
          reviewJumpTimerRef.current = null;
          const firstMissed = sortedQueue[0];
          const stepIdx = userPlies.indexOf(firstMissed) + 1;
          jumpBoardToPlayerPly(
            activeLine.moves,
            firstMissed,
            stepIdx > 0 && totalUserSteps > 0
              ? `Reviewing Step ${stepIdx} of ${totalUserSteps}`
              : "Reviewing missed steps"
          );
        }, 420);
        return;
      }

      // Clean completion (0 mistakes)!
      if (activeRunStage === 1) {
        setCompletionState("advanced");
        soundManager.playSuccess();
        haptics.trigger("solve");
        advanceLineStage(opening.slug, activeLine.id, 2).then(setProgressMap);
        return;
      }

      if (activeRunStage === 2) {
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

      setCompletionState("drill-done");
      soundManager.playSuccess();
      haptics.trigger("solve");
      touchOpeningDailyStreak();
    },
    [
      activeRunStage,
      activeLine.id,
      activeLine.moves,
      opening.slug,
      isRandomRecall,
      recallRunResults,
      recallRunIndex,
      recallRunLines,
      recallStreak,
      loadRecallRunPosition,
      userPlies,
      totalUserSteps,
      jumpBoardToPlayerPly,
    ]
  );

  // Keep unstable callback/array refs synced so the opponent auto-move effect depends only on stable primitives
  const handleNormalLineFinishedRef = useRef(handleNormalLineFinished);
  handleNormalLineFinishedRef.current = handleNormalLineFinished;
  const missedPliesRef = useRef(missedPlies);
  missedPliesRef.current = missedPlies;
  const activeMovesRef = useRef(activeLine.moves);
  activeMovesRef.current = activeLine.moves;

  const activeFen = fenHistory[viewPly] ?? fenHistory[fenHistory.length - 1];
  const lastMoveSquares =
    moveSquaresHistory[viewPly] ?? moveSquaresHistory[moveSquaresHistory.length - 1] ?? null;

  const isReviewingHistory = viewPly < moveIndex;

  // Derived read-only Chess view from displayed FEN
  const boardView = useMemo(() => {
    try {
      return new Chess(activeFen);
    } catch {
      return new Chess();
    }
  }, [activeFen]);

  const isOpponentMoving =
    completionState === "none" &&
    !isReviewingHistory &&
    moveIndex < activeLine.moves.length &&
    boardView.turn() !== opening.side;

  const isPlayerTurn =
    completionState === "none" &&
    !isReviewingHistory &&
    moveIndex < activeLine.moves.length &&
    boardView.turn() === opening.side;

  // Pause Recall Run elapsed timer while opponent is moving or run summary is open
  useEffect(() => {
    if (!hasMounted || !isRandomRecall || isRecallSummaryOpen || !isPlayerTurn) return;
    const interval = window.setInterval(() => {
      setRecallElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [hasMounted, isRandomRecall, isRecallSummaryOpen, isPlayerTurn]);

  // Unified opponent auto-play (handles ply 0 Black opening, mid-line jumps, and normal replies)
  // Depends ONLY on primitive, stable values so elapsed timers or callback churn never cancel it.
  useEffect(() => {
    if (!hasMounted || !isUnlocked) return;
    if (isReviewingHistory) return;
    if (completionState !== "none") return;

    const moves = activeMovesRef.current;
    if (moveIndex >= moves.length) return;

    const expectedTurn = moveIndex % 2 === 0 ? "w" : "b";
    if (expectedTurn === opening.side) return;

    const expectedSan = moves[moveIndex];
    const targetLineMoves = moves;
    const currentMoveIndex = moveIndex;

    opponentTimerRef.current = window.setTimeout(() => {
      opponentTimerRef.current = null;
      const nextIndex = currentMoveIndex + 1;

      try {
        const game = gameRef.current;
        if (game.turn() === opening.side) {
          throw new Error("Turn out of sync with moveIndex");
        }
        const res = game.move(expectedSan);
        if (!res) {
          throw new Error("Move returned null");
        }
        const nextFen = game.fen();
        const sq = { from: res.from, to: res.to };
        setFenHistory((prev) => [...prev.slice(0, currentMoveIndex + 1), nextFen]);
        setMoveSquaresHistory((prev) => [...prev.slice(0, currentMoveIndex + 1), sq]);
        setSelectedSquare(null);
        setLegalTargets([]);
        setManualHint(false);
        setMoveIndex(nextIndex);
        setViewPly(nextIndex);
        soundManager.playSoundForMove(res, game, true, false);
      } catch {
        // Deterministic rebuild fallback so opponent auto-move can never hang
        const rebuilt = buildLineHistoryUpTo(targetLineMoves, nextIndex);
        gameRef.current = rebuilt.game;
        setFenHistory(rebuilt.fens);
        setMoveSquaresHistory(rebuilt.squares);
        setSelectedSquare(null);
        setLegalTargets([]);
        setManualHint(false);
        setMoveIndex(rebuilt.fens.length - 1);
        setViewPly(rebuilt.fens.length - 1);
      }

      if (nextIndex >= targetLineMoves.length && drillPhase === "normal") {
        handleNormalLineFinishedRef.current(missedPliesRef.current);
      }
    }, 350);

    return () => {
      if (opponentTimerRef.current !== null) {
        window.clearTimeout(opponentTimerRef.current);
        opponentTimerRef.current = null;
      }
    };
  }, [
    hasMounted,
    isUnlocked,
    drillPhase,
    completionState,
    moveIndex,
    runNonce,
    activeLine.id,
    opening.side,
    activeFen,
    isReviewingHistory,
    recallRunIndex,
  ]);

  // Hint arrow & square highlight: upfront in Stage 0 (Learn), on-demand / on-mistake otherwise
  const shouldShowHint =
    isPlayerTurn && (activeRunStage === 0 || manualHint);

  const activeHintCoords = useMemo(() => {
    if (!shouldShowHint) return null;
    if (moveIndex >= activeLine.moves.length) return null;
    return resolveExpectedMoveCoords(activeFen, activeLine.moves[moveIndex]);
  }, [shouldShowHint, moveIndex, activeLine.moves, activeFen]);

  // Trigger Hint on demand via Action Bar Lightbulb button
  const handleToggleHint = useCallback(() => {
    if (!isPlayerTurn || moveIndex >= activeLine.moves.length) return;
    haptics.trigger("button");

    const nextShow = !manualHint;
    setManualHint(nextShow);

    if (nextShow) {
      const expected = activeLine.moves[moveIndex];
      setStatusMessage(`Play ${expected}`);
      // In Recall / Pattern Drill / Mastery Recall, requesting a hint marks the step red for targeted review
      if (activeRunStage >= 1 && drillPhase === "normal") {
        setStepStatuses((prev) => ({ ...prev, [moveIndex]: "missed" }));
        setMissedPlies((prev) =>
          prev.includes(moveIndex) ? prev : [...prev, moveIndex]
        );
      }
    }
  }, [
    isPlayerTurn,
    moveIndex,
    activeLine.moves,
    manualHint,
    activeRunStage,
    drillPhase,
  ]);

  // History navigation controls
  const canStepBack = viewPly > 0 && !isOpponentMoving;
  const canStepForward = viewPly < moveIndex && !isOpponentMoving;

  const handleStepBack = useCallback(() => {
    if (!canStepBack) return;
    haptics.trigger("button");
    setSelectedSquare(null);
    setLegalTargets([]);
    setViewPly((v) => Math.max(0, v - 1));
  }, [canStepBack]);

  const handleStepForward = useCallback(() => {
    if (!canStepForward) return;
    haptics.trigger("button");
    setSelectedSquare(null);
    setLegalTargets([]);
    setViewPly((v) => Math.min(moveIndex, v + 1));
  }, [canStepForward, moveIndex]);

  // Validate and attempt player move
  const attemptUserMove = useCallback(
    (sourceSquare: Square, targetSquare: Square): boolean => {
      if (!isUnlocked || !isPlayerTurn) return false;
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

      // Wrong move handling
      if (normalizeSan(played.san) !== normalizeSan(expectedSan)) {
        soundManager.playIllegal();
        haptics.trigger("blunder");

        if (drillPhase === "normal" && activeRunStage >= 1) {
          setStepStatuses((prev) => ({ ...prev, [moveIndex]: "missed" }));
          setMissedPlies((prev) =>
            prev.includes(moveIndex) ? prev : [...prev, moveIndex]
          );
          setManualHint(true);
          setStatusMessage(`Play ${expectedSan}`);
        } else if (drillPhase === "reviewing-mistakes") {
          setManualHint(true);
          setStatusMessage(`Play ${expectedSan}`);
        } else {
          setStatusMessage(`Play ${expectedSan}`);
        }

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
      setLastNote(note ? { san: applied.san, note } : null);

      const nextFen = game.fen();
      const sq = { from: applied.from, to: applied.to };
      const nextIndex = moveIndex + 1;

      setFenHistory((prev) => [...prev.slice(0, moveIndex + 1), nextFen]);
      setMoveSquaresHistory((prev) => [...prev.slice(0, moveIndex + 1), sq]);
      setManualHint(false);
      setStatusMessage(null);
      setIsPatternDrillStart(false);
      setIsWrongFlash(false);
      setWrongSquare(null);
      setSelectedSquare(null);
      setLegalTargets([]);

      // Handle Targeted Mistake Redo progression
      if (drillPhase === "reviewing-mistakes") {
        soundManager.playSoundForMove(applied, game, false, false);
        haptics.trigger(applied.captured ? "capture" : "move");

        setStepStatuses((prev) => ({ ...prev, [moveIndex]: "correct" }));
        setMoveIndex(nextIndex);
        setViewPly(nextIndex);

        const remainingQueue = reviewQueue.slice(1);
        setReviewQueue(remainingQueue);

        if (reviewJumpTimerRef.current !== null) {
          window.clearTimeout(reviewJumpTimerRef.current);
        }

        if (remainingQueue.length > 0) {
          const nextMissed = remainingQueue[0];
          const nextStepNum = userPlies.indexOf(nextMissed) + 1;
          reviewJumpTimerRef.current = window.setTimeout(() => {
            reviewJumpTimerRef.current = null;
            jumpBoardToPlayerPly(
              activeLine.moves,
              nextMissed,
              nextStepNum > 0 && totalUserSteps > 0
                ? `Reviewing Step ${nextStepNum} of ${totalUserSteps}`
                : "Reviewing missed steps"
            );
          }, 420);
        } else {
          // All missed steps cleared -> restart cleanly from Step 1 (with fresh circles)!
          reviewJumpTimerRef.current = window.setTimeout(() => {
            reviewJumpTimerRef.current = null;
            startLineRun(activeLine.moves, activeRunStage, {
              fixedStartPly: startPly,
              statusBanner: "Missed steps cleared — clean pass",
            });
          }, 480);
        }
        return true;
      }

      // Normal run progression
      if (isRandomRecall) {
        setRecallPlayerMovesCount((c) => c + 1);
      }
      const wasPreviouslyMissed = missedPlies.includes(moveIndex);
      if (!wasPreviouslyMissed) {
        setStepStatuses((prev) => ({ ...prev, [moveIndex]: "correct" }));
      }

      const isLastPly = nextIndex >= activeLine.moves.length;
      soundManager.playSoundForMove(
        applied,
        game,
        false,
        isLastPly && (missedPlies.length === 0 || activeRunStage === 0)
      );
      haptics.trigger(applied.captured ? "capture" : "move");

      setMoveIndex(nextIndex);
      setViewPly(nextIndex);

      if (isLastPly) {
        handleNormalLineFinished(missedPlies);
      }

      return true;
    },
    [
      isUnlocked,
      isPlayerTurn,
      moveIndex,
      activeLine,
      opening.side,
      drillPhase,
      activeRunStage,
      reviewQueue,
      userPlies,
      totalUserSteps,
      jumpBoardToPlayerPly,
      startLineRun,
      startPly,
      missedPlies,
      handleNormalLineFinished,
    ]
  );

  const handleSquareClick = useCallback(
    (square: Square) => {
      if (!isUnlocked || !isPlayerTurn) return;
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
    [isUnlocked, isPlayerTurn, opening.side, selectedSquare, legalTargets, attemptUserMove]
  );

  const customSquareStyles = useMemo(() => {
    const styles: Record<string, React.CSSProperties> = {};

    if (lastMoveSquares) {
      styles[lastMoveSquares.from] = { backgroundColor: "rgba(194, 155, 120, 0.24)" };
      styles[lastMoveSquares.to] = { backgroundColor: "rgba(194, 155, 120, 0.36)" };
    }

    if (activeHintCoords) {
      styles[activeHintCoords.from] = {
        backgroundColor: hintPalette.highlightBg,
        boxShadow: `inset 0 0 0 3px ${hintPalette.highlightRing}`,
      };
      styles[activeHintCoords.to] = {
        backgroundColor: hintPalette.highlightBg,
        boxShadow: `inset 0 0 0 3px ${hintPalette.highlightRing}`,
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
  }, [
    lastMoveSquares,
    activeHintCoords,
    hintPalette,
    selectedSquare,
    legalTargets,
    isWrongFlash,
    wrongSquare,
    boardView,
  ]);

  const nextLineIndex =
    selectedLineIndex + 1 < opening.lines.length ? selectedLineIndex + 1 : null;

  // Loading state during mount & progress hydration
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

  const stageBadge =
    activeRunStage === 0
      ? { counter: "Stage 1/3", label: "Learn" }
      : activeRunStage === 1
      ? { counter: "Stage 2/3", label: "Recall" }
      : activeRunStage === 2
      ? { counter: "Stage 3/3", label: "Pattern Drill" }
      : { counter: "3/3", label: "Pattern Drill" };

  const learnPrompt = (() => {
    if (!isPlayerTurn || moveIndex >= activeLine.moves.length) return null;
    const expected = activeLine.moves[moveIndex];
    const note = activeLine.notes?.[moveIndex];
    return note || `Play ${expected}`;
  })();

  const stepLabel =
    totalUserSteps > 0 ? `Step ${currentStepNumber} of ${totalUserSteps}` : "Your turn";

  const actionStatusText = isReviewingHistory
    ? `Reviewing move ${Math.ceil(viewPly / 2)} of ${Math.ceil(activeLine.moves.length / 2)}`
    : completionState === "none" && statusMessage
    ? statusMessage
    : activeRunStage === 0 && isPlayerTurn && learnPrompt
    ? learnPrompt
    : lastNote
    ? `${lastNote.san}: ${lastNote.note}`
    : isPatternDrillStart && isPlayerTurn
    ? stepLabel
    : drillPhase === "reviewing-mistakes"
    ? `Reviewing ${stepLabel}`
    : isPlayerTurn
    ? activeRunStage >= 1
      ? stepLabel
      : "Your turn"
    : isOpponentMoving
    ? "Opponent moving..."
    : "Line complete";

  const donePlies = Math.max(0, moveIndex - startPly);
  const totalRunPlies = Math.max(1, activeLine.moves.length - startPly);
  const runPct = Math.round((donePlies / totalRunPlies) * 100);

  const recallRunTotal = recallRunLines.length || RECALL_RUN_SIZE;
  const recallCleanCount = recallRunResults.filter((r) => r === "clean").length;
  const recallAccuracyPct =
    recallRunTotal > 0 ? Math.round((recallCleanCount / recallRunTotal) * 100) : 0;
  const avgSpeedSeconds =
    recallPlayerMovesCount > 0
      ? (recallElapsedSeconds / recallPlayerMovesCount).toFixed(1)
      : "0.0";

  return (
    <div className="min-h-screen w-full bg-[#0a0908] text-[#f5f5f5] selection:bg-[#c29b78] selection:text-[#0a0908]">
      <div className="max-w-md mx-auto px-4 pt-6 sm:pt-8 pb-28">
        {/* Sleek Single-Row Top Bar (Full-width anchor for dropdown) */}
        <header ref={lineMenuRef} className="relative z-[60] mb-2.5">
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
              {isOpeningMastered && (
                <span
                  aria-label="Opening 100% mastered"
                  title="Opening Mastered"
                  className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#c29b78]/12 border border-[#c29b78]/35 text-[#c29b78] shrink-0"
                >
                  <Crown className="w-3 h-3" strokeWidth={2.1} />
                </span>
              )}
            </div>

            {/* Compact Non-Truncating Line Selector Pill */}
            <button
              type="button"
              onClick={() => setIsLineMenuOpen((prev) => !prev)}
              aria-expanded={isLineMenuOpen}
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full bg-[#12100e]/80 backdrop-blur-xl hover:bg-white/[0.1] border border-white/[0.12] text-xs font-medium text-zinc-200 active:scale-[0.97] transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              {isRandomRecall ? (
                <>
                  <Shuffle className="w-3 h-3 text-[#c29b78] shrink-0" />
                  <span className="font-mono tabular-nums text-[#c29b78]">
                    Run {Math.min(recallRunIndex + 1, recallRunTotal)} / {recallRunTotal}
                  </span>
                </>
              ) : (
                <span className="font-mono tabular-nums text-[#e6c9a8]">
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
                initial={{ opacity: 0, y: -4, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4, scale: 0.96 }}
                transition={IOS_SPRING}
                style={{ transformOrigin: "top right" }}
                className="absolute left-0 right-0 w-full mt-2 rounded-xl bg-[#12100e]/92 backdrop-blur-xl border border-white/15 shadow-2xl py-1.5 z-[60] max-h-[60vh] overflow-y-auto"
              >
                <button
                  type="button"
                  onClick={() => {
                    setIsLineMenuOpen(false);
                    startFreshRecallRun(selectedLineIndex);
                  }}
                  className={`w-full px-4 py-3 flex items-center justify-between gap-3 text-left text-xs border-b border-white/[0.08] transition-colors cursor-pointer ${
                    isRandomRecall
                      ? "bg-[#c29b78]/12 text-[#c29b78] font-medium"
                      : "text-zinc-200 hover:bg-white/[0.05] hover:text-[#c29b78]"
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <Shuffle className="w-3.5 h-3.5 shrink-0" />
                    <span>5-Position Recall Run</span>
                  </span>
                  <span className="font-mono text-[10px] text-zinc-500 shrink-0">
                    {RECALL_RUN_SIZE} positions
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
                        setIsRecallSummaryOpen(false);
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

        {/* Active Line Name & Minimalist Stage / 5-Position Recall Run Row */}
        {isRandomRecall ? (
          <div className="space-y-2.5 mb-3">
            <div className="flex items-center justify-between gap-3 px-0.5">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs font-medium text-[#c29b78]">
                  <span className="font-mono tabular-nums">
                    Run {Math.min(recallRunIndex + 1, recallRunTotal)} / {recallRunTotal}
                  </span>
                  <span aria-hidden="true" className="w-1 h-1 rounded-full bg-[#c29b78]/60" />
                  <span className="text-zinc-300 font-normal truncate">
                    {activeLine.name}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border font-mono tabular-nums text-[11px] transition-all ${
                    recallStreak >= 3
                      ? "bg-[#c29b78]/15 border-[#c29b78]/45 text-[#e6c9a8] shadow-[0_0_12px_rgba(194,155,120,0.28)]"
                      : recallStreak > 0
                      ? "bg-white/[0.06] border-white/12 text-zinc-200"
                      : "bg-white/[0.03] border-white/[0.07] text-zinc-500"
                  }`}
                >
                  <Flame
                    className={`w-3 h-3 ${
                      recallStreak >= 3
                        ? "text-[#c29b78]"
                        : recallStreak > 0
                        ? "text-amber-400/80"
                        : "text-zinc-600"
                    }`}
                  />
                  <span>{recallStreak}</span>
                </span>

                <span className="inline-flex items-center gap-1 font-mono tabular-nums text-[11px] text-zinc-400">
                  <Clock className="w-3 h-3 text-zinc-500" />
                  <span>{formatElapsedTimer(recallElapsedSeconds)}</span>
                </span>
              </div>
            </div>

            {/* 5-Segment Recall Run Progress Bar */}
            <div
              className="flex items-center gap-1.5"
              aria-label={`Recall Run progress ${recallRunIndex + 1} of ${recallRunTotal}`}
            >
              {Array.from({ length: recallRunTotal }, (_, idx) => {
                const seg = recallRunResults[idx] || "pending";
                const isActive = idx === recallRunIndex && !isRecallSummaryOpen;
                const isFlashing = recallFlashIndex === idx;

                let barClass = "bg-white/[0.1]";
                if (seg === "clean") {
                  barClass = isFlashing
                    ? "bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.6)]"
                    : "bg-emerald-400/80";
                } else if (seg === "missed") {
                  barClass = "bg-amber-400/85";
                } else if (isActive) {
                  barClass = "bg-[#c29b78]";
                }

                return (
                  <motion.span
                    key={idx}
                    animate={isFlashing ? { scaleY: [1, 1.45, 1] } : { scaleY: 1 }}
                    transition={{ duration: 0.35, ease: IOS_EASE }}
                    className={`h-1.5 flex-1 rounded-full transition-colors duration-200 ${barClass}`}
                  />
                );
              })}
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between gap-3 px-0.5 mb-2.5">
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
            </div>

            {/* Thin Run Progress Bar */}
            <div className="h-[2px] w-full rounded-full bg-white/[0.07] overflow-hidden mb-3">
              <div
                style={{ width: `${runPct}%` }}
                className={`h-full rounded-full transition-all duration-200 ${
                  missedPlies.length > 0 && activeRunStage > 0 ? "bg-rose-400" : "bg-[#c29b78]"
                }`}
              />
            </div>
          </>
        )}

        {/* Pattern Drill Checkpoint Pill (Exact Step Counter, zero countdown clutter) */}
        {isPatternDrillStart && completionState === "none" && drillPhase === "normal" && totalUserSteps > 0 && (
          <div className="mb-2.5 inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#c29b78]/10 border border-[#c29b78]/25 text-[11px] font-medium text-[#e6c9a8]">
            <span>Pattern Drill</span>
            <span aria-hidden="true" className="w-1 h-1 rounded-full bg-[#c29b78]" />
            <span className="font-mono tabular-nums">
              Step {currentStepNumber} / {totalUserSteps}
            </span>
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
              position: activeFen,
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
              arrows: [],
            }}
          />

          {activeHintCoords && (
            <BoardHintArrow
              from={activeHintCoords.from}
              to={activeHintCoords.to}
              boardOrientation={boardOrientation}
              color={hintPalette.arrowColor}
            />
          )}

          {/* 5-Position Recall Run Summary Card Overlay */}
          <AnimatePresence>
            {isRandomRecall && isRecallSummaryOpen && (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={IOS_SPRING}
                className="absolute inset-0 z-30 flex items-center justify-center bg-[#0a0908]/88 backdrop-blur-md p-5"
              >
                <div className="w-full max-w-xs rounded-2xl bg-[#12100e]/95 border border-[#c29b78]/30 p-6 shadow-2xl text-center">
                  <div className="w-11 h-11 rounded-2xl bg-[#c29b78]/12 border border-[#c29b78]/35 text-[#c29b78] flex items-center justify-center mx-auto mb-3.5">
                    <Crown className="w-5 h-5" strokeWidth={2} />
                  </div>

                  <h2 className="text-lg font-bold tracking-tight text-[#f5f5f5]">
                    Recall Run Complete
                  </h2>
                  <p className="text-xs text-zinc-400 mt-1">
                    {opening.name}
                  </p>

                  <div className="mt-5 grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-xl bg-white/[0.04] border border-white/[0.07] px-2 py-2.5">
                      <div className="font-mono tabular-nums text-sm font-bold text-[#e6c9a8]">
                        {recallAccuracyPct}%
                      </div>
                      <div className="text-[10px] text-zinc-500 mt-0.5 tabular-nums">
                        {recallCleanCount}/{recallRunTotal} Clean
                      </div>
                    </div>

                    <div className="rounded-xl bg-white/[0.04] border border-white/[0.07] px-2 py-2.5">
                      <div className="inline-flex items-center justify-center gap-1 font-mono tabular-nums text-sm font-bold text-[#f5f5f5]">
                        <Flame className="w-3.5 h-3.5 text-[#c29b78]" />
                        <span>{recallBestStreak}</span>
                      </div>
                      <div className="text-[10px] text-zinc-500 mt-0.5">
                        Best Streak
                      </div>
                    </div>

                    <div className="rounded-xl bg-white/[0.04] border border-white/[0.07] px-2 py-2.5">
                      <div className="font-mono tabular-nums text-sm font-bold text-[#f5f5f5]">
                        {avgSpeedSeconds}s
                      </div>
                      <div className="text-[10px] text-zinc-500 mt-0.5">
                        Per Move
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 space-y-2">
                    <button
                      type="button"
                      onClick={() => startFreshRecallRun(selectedLineIndex)}
                      className="w-full h-10 rounded-xl bg-[#c29b78] hover:bg-[#d4b08f] text-[#0a0908] text-xs font-bold inline-flex items-center justify-center gap-1.5 active:scale-[0.98] transition-all cursor-pointer"
                    >
                      <Shuffle className="w-3.5 h-3.5" />
                      <span>Run Another 5</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setIsRecallSummaryOpen(false);
                        setIsLineMenuOpen(true);
                      }}
                      className="w-full h-9 rounded-xl bg-white/[0.05] hover:bg-white/[0.09] border border-white/[0.08] text-xs font-medium text-zinc-300 hover:text-white active:scale-[0.98] transition-all cursor-pointer"
                    >
                      Pick a Line
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Action Bar (Status/Coaching on Left + Hint / Back / Forward / Reset on Right) */}
        <div className="mt-3 flex items-center justify-between gap-2 px-1 py-1.5 rounded-xl bg-[#12100e]/80 backdrop-blur-xl border border-white/[0.06]">
          <div className="flex items-center gap-2 min-w-0 pl-2">
            {drillPhase === "reviewing-mistakes" ? (
              <AlertCircle className="w-3.5 h-3.5 text-[#c29b78] shrink-0" />
            ) : isWrongFlash ? (
              <AlertCircle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
            ) : shouldShowHint ? (
              <Lightbulb className="w-3.5 h-3.5 text-[#c29b78] shrink-0" />
            ) : null}
            <p
              className={`text-xs sm:text-sm leading-snug truncate tabular-nums ${
                isReviewingHistory
                  ? "text-zinc-400"
                  : isWrongFlash
                  ? "text-rose-300"
                  : drillPhase === "reviewing-mistakes"
                  ? "text-[#e6c9a8]"
                  : "text-neutral-300"
              }`}
            >
              {actionStatusText}
            </p>
          </div>

          <div className="flex items-center gap-0.5 shrink-0">
            <button
              type="button"
              onClick={handleToggleHint}
              disabled={!isPlayerTurn || completionState !== "none"}
              aria-label="Hint"
              title="Show hint"
              className={`w-10 h-10 rounded-lg inline-flex items-center justify-center active:scale-[0.97] transition-all cursor-pointer disabled:opacity-30 disabled:cursor-default ${
                shouldShowHint
                  ? "text-[#c29b78] bg-[#c29b78]/12"
                  : "text-zinc-400 hover:text-[#c29b78] hover:bg-white/10"
              }`}
            >
              <Lightbulb className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleStepBack}
              disabled={!canStepBack}
              aria-label="Step back"
              title="Step back"
              className="w-10 h-10 rounded-lg inline-flex items-center justify-center text-zinc-400 hover:text-[#f5f5f5] hover:bg-white/10 active:scale-[0.97] disabled:opacity-30 disabled:cursor-default transition-all cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleStepForward}
              disabled={!canStepForward}
              aria-label="Step forward"
              title="Step forward"
              className="w-10 h-10 rounded-lg inline-flex items-center justify-center text-zinc-400 hover:text-[#f5f5f5] hover:bg-white/10 active:scale-[0.97] disabled:opacity-30 disabled:cursor-default transition-all cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => startLineRun(activeLine.moves, activeRunStage)}
              aria-label="Reset line"
              title="Reset line"
              className="w-10 h-10 rounded-lg inline-flex items-center justify-center text-zinc-400 hover:text-[#f5f5f5] hover:bg-white/10 active:scale-[0.97] transition-all cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Step Progress Circles (Below Action Bar, 1 circle per user move in full line) */}
        {userPlies.length > 0 && (
          <div
            aria-label="Move step progress"
            className="mt-3 flex flex-wrap items-center gap-2 px-0.5"
          >
            {userPlies.map((ply, idx) => {
              const stepNum = idx + 1;
              const status = stepStatuses[ply] || "upcoming";
              const isCurrent =
                completionState === "none" && moveIndex === ply;

              let circleClasses =
                "border border-white/25 bg-transparent text-zinc-500";
              if (status === "skipped") {
                circleClasses =
                  "border border-white/15 bg-white/[0.08] text-zinc-400";
              } else if (status === "correct") {
                circleClasses =
                  "bg-emerald-500/20 border border-emerald-400 text-emerald-300";
              } else if (status === "missed") {
                circleClasses =
                  "bg-rose-500/20 border border-rose-400 text-rose-300";
              }

              if (isCurrent) {
                circleClasses =
                  status === "missed"
                    ? "bg-rose-500/20 border-2 border-[#c29b78] text-[#e6c9a8]"
                    : "border-2 border-[#c29b78] bg-[#c29b78]/12 text-[#e6c9a8]";
              }

              return (
                <motion.div
                  key={`${ply}-${status}`}
                  initial={status === "correct" || status === "missed" ? { scale: 0.84 } : false}
                  animate={{ scale: isCurrent ? 1.1 : 1 }}
                  transition={IOS_SPRING}
                  title={`Step ${stepNum}`}
                  className={`w-7 h-7 rounded-full flex items-center justify-center font-mono tabular-nums text-[11px] font-medium transition-colors ${circleClasses}`}
                >
                  {stepNum}
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Sleek Minimalist Completion Bar */}
        <AnimatePresence mode="wait">
          {completionState === "advanced" && (
            <motion.div
              key="stage-advanced"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={IOS_SPRING}
              className="mt-3 flex items-center justify-between gap-3 px-3.5 py-2 rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/[0.08]"
            >
              <div className="flex items-center gap-2 min-w-0">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-sm font-medium text-neutral-200 whitespace-nowrap">
                  {activeRunStage === 0 ? "Learn Complete" : "Recall Complete"}
                </span>
              </div>
              <button
                type="button"
                onClick={() =>
                  startLineRun(activeLine.moves, (activeRunStage + 1) as OpeningStage)
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#c29b78]/15 border border-[#c29b78]/40 text-[#e6c5a3] text-xs font-medium tracking-wide hover:bg-[#c29b78]/25 active:scale-[0.97] transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{activeRunStage === 0 ? "Stage 2" : "Stage 3"}</span>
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
              transition={IOS_SPRING}
              className="mt-3 flex items-center justify-between gap-3 px-3.5 py-2 rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/[0.08]"
            >
              <div className="flex items-center gap-2 min-w-0">
                <CheckCircle2 className="w-4 h-4 text-[#c29b78] shrink-0" />
                <span className="text-sm font-medium text-neutral-200 whitespace-nowrap">
                  Line Mastered
                </span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => startLineRun(activeLine.moves, 3)}
                  aria-label="Replay pattern drill"
                  className="w-8 h-8 rounded-full inline-flex items-center justify-center text-zinc-400 hover:text-[#f5f5f5] hover:bg-white/[0.06] active:scale-[0.97] transition-all cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                {nextLineIndex !== null ? (
                  <button
                    type="button"
                    onClick={() => setSelectedLineIndex(nextLineIndex)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#c29b78]/15 border border-[#c29b78]/40 text-[#e6c5a3] text-xs font-medium tracking-wide hover:bg-[#c29b78]/25 active:scale-[0.97] transition-all whitespace-nowrap cursor-pointer"
                  >
                    <span>Next Line</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <Link
                    href="/openings"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#c29b78]/15 border border-[#c29b78]/40 text-[#e6c5a3] text-xs font-medium tracking-wide hover:bg-[#c29b78]/25 active:scale-[0.97] transition-all whitespace-nowrap"
                  >
                    <span>Done</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            </motion.div>
          )}

          {(completionState === "drill-done" || completionState === "recall-missed") && !isRecallSummaryOpen && (
            <motion.div
              key={completionState}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={IOS_SPRING}
              className="mt-3 flex items-center justify-between gap-3 px-3.5 py-2 rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/[0.08]"
            >
              <div className="flex items-center gap-2 min-w-0">
                {completionState === "recall-missed" ? (
                  <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                )}
                <span className="text-sm font-medium text-neutral-200 whitespace-nowrap">
                  {completionState === "recall-missed"
                    ? "Mistake Logged"
                    : isRandomRecall
                    ? "Clean Recall"
                    : "Drill Complete"}
                </span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                {isRandomRecall ? (
                  <button
                    type="button"
                    onClick={() => {
                      if (autoNextTimerRef.current !== null) {
                        window.clearTimeout(autoNextTimerRef.current);
                        autoNextTimerRef.current = null;
                      }
                      const nextIdx = recallRunIndex + 1;
                      if (nextIdx < recallRunTotal) {
                        loadRecallRunPosition(nextIdx, recallRunLines);
                      } else {
                        setIsRecallSummaryOpen(true);
                      }
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#c29b78]/15 border border-[#c29b78]/40 text-[#e6c5a3] text-xs font-medium tracking-wide hover:bg-[#c29b78]/25 active:scale-[0.97] transition-all whitespace-nowrap cursor-pointer"
                  >
                    <span>
                      {recallRunIndex + 1 < recallRunTotal ? "Next" : "Summary"}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => startLineRun(activeLine.moves, 3)}
                      aria-label="Replay pattern drill"
                      className="w-8 h-8 rounded-full inline-flex items-center justify-center text-zinc-400 hover:text-[#f5f5f5] hover:bg-white/[0.06] active:scale-[0.97] transition-all cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                    {nextLineIndex !== null && (
                      <button
                        type="button"
                        onClick={() => setSelectedLineIndex(nextLineIndex)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#c29b78]/15 border border-[#c29b78]/40 text-[#e6c5a3] text-xs font-medium tracking-wide hover:bg-[#c29b78]/25 active:scale-[0.97] transition-all whitespace-nowrap cursor-pointer"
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
        </AnimatePresence>
      </div>
    </div>
  );
}
