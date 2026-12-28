"use client";

import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import dynamic from "next/dynamic";
import { Chess, Square, Move } from "chess.js";
import { sounds, playSoundForMove, soundManager } from "@/lib/audio";
import { haptics } from "@/lib/haptics";
import confetti from "canvas-confetti";
import {
  Trophy,
  Flame,
  CheckCircle2,
  AlertCircle,
  XCircle,
  ArrowRight,
  RotateCcw,
  Sparkles,
  Eye,
  Lightbulb,
  Bookmark,
  Volume2,
  VolumeX,
  Share2,
  ArrowUpDown,
  Zap,
  Brain,
  FastForward,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Clock,
  Heart,
  Lock,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { Chessboard, defaultArrowOptions } from "react-chessboard";
import { HapticButton } from "@/components/HapticButton";
import { getBoardHintPalette, useBoardTheme } from "@/lib/boardThemes";
import { isGuestUserId } from "@/lib/guestAccount";
import { formatTitle } from "@/lib/formatTitle";
import {
  evaluateMoveWithStockfish,
  getBestMoveFromStockfish,
} from "@/lib/stockfish";

export interface PuzzleData {
  id: string;
  instanceId?: string;
  isRequeued?: boolean;
  attemptCount?: number;
  attemptNumber?: number;
  hasBeenRated?: boolean;
  hasFailed?: boolean;
  hintUsed?: boolean;
  fen: string;
  moves: string;
  rating: number;
  ratingDeviation: number;
  popularity: number;
  nbPlays: number;
  themes: string;
  gameUrl: string;
  openingTags?: string | null;
  likes?: number;
}

export type PuzzleStatus = "loading" | "playing" | "solved" | "failed";

export interface SavedPuzzleState {
  status: "solved" | "failed";
  moveHistory: string[];
  viewMoveIndex: number;
  eloDelta?: number;
}

export function resolveExpectedMove(fen: string, rawMove: string): { from: string; to: string } | null {
  if (!rawMove) return null;
  const clean = rawMove.trim();
  const temp = new Chess(fen);

  try {
    const res = temp.move(clean);
    if (res) return { from: res.from, to: res.to };
  } catch {}

  if (/^[a-h][1-8][a-h][1-8][qrbnQRBN]?$/.test(clean)) {
    try {
      const from = clean.slice(0, 2);
      const to = clean.slice(2, 4);
      const promotion = clean[4] ? clean[4].toLowerCase() : "q";
      const res = temp.move({ from, to, promotion });
      if (res) return { from: res.from, to: res.to };
    } catch {}
  }

  const normalized = clean.replace(/[+#!?]/g, "");
  const match = temp.moves({ verbose: true }).find(
    (m) => m.san.replace(/[+#!?]/g, "") === normalized || `${m.from}${m.to}` === normalized
  );
  return match ? { from: match.from, to: match.to } : null;
}

export interface PuzzleCardProps {
  puzzle: PuzzleData | null;
  status: PuzzleStatus;
  savedState?: SavedPuzzleState;
  onSavePuzzleState?: (puzzleId: string, state: SavedPuzzleState) => void;
  instanceId?: string;
  isAlreadyRated?: boolean;
  ratedPuzzleIds?: Set<string>;
  puzzleRatingHistory?: Record<string, "solved" | "failed_once" | "redeemed">;
  onMarkRated?: (puzzleId: string, ratingState?: "solved" | "failed_once" | "redeemed") => void;
  currentElo: number;
  userId?: string;
  guestId?: string;
  streak?: number;
  combo?: number;
  lastEloChange: number | null;
  isCalibration?: boolean;
  calibrationStep?: number;
  mode?: "ranked" | "practice";
  isPro?: boolean;
  canPlay?: boolean;
  isPaywallOpen?: boolean;
  canGoPrev?: boolean;
  currentIndex?: number;
  slideDirection?: "next" | "prev";
  onModeChange?: (mode: "ranked" | "practice") => void;
  onStatusChange: (status: PuzzleStatus) => void;
  onEloUpdate: (newElo: number, change: number, isWin?: boolean, puzzleId?: string) => void;
  onEloPayout?: (result: "win" | "loss", puzzle: PuzzleData) => void;
  onNextPuzzle: () => void;
  onPrevPuzzle?: () => void;
  onOpenStats?: () => void;
}

export function computeSolvedHistory(puzzle: PuzzleData | null | undefined): string[] {
  if (!puzzle || !puzzle.fen || !puzzle.moves) return [];
  const movesArray = puzzle.moves.trim().split(/\s+/);
  const solvedGame = new Chess(puzzle.fen);
  let startIndex = 0;
  if (movesArray.length % 2 === 0 && movesArray.length > 0) {
    try {
      solvedGame.move({
        from: movesArray[0].slice(0, 2),
        to: movesArray[0].slice(2, 4),
        promotion: movesArray[0].length === 5 ? movesArray[0][4].toLowerCase() : undefined,
      });
      startIndex = 1;
    } catch {}
  }
  const history: string[] = [solvedGame.fen()];
  for (let i = startIndex; i < movesArray.length; i++) {
    const uci = movesArray[i];
    if (uci) {
      try {
        solvedGame.move({
          from: uci.slice(0, 2),
          to: uci.slice(2, 4),
          promotion: uci.length === 5 ? uci[4].toLowerCase() : undefined,
        });
        history.push(solvedGame.fen());
      } catch {}
    }
  }
  return history;
}

export function computePuzzleInitialState(puzzle: PuzzleData | null | undefined) {
  if (!puzzle || !puzzle.fen) {
    return {
      fen: "",
      boardOrientation: "white" as "white" | "black",
      allMoves: [] as string[],
      solutionStartIndex: 0,
      turnMessage: "White to move",
      game: new Chess(),
    };
  }

  const movesArray = puzzle.moves ? puzzle.moves.trim().split(/\s+/) : [];
  let newGame: Chess;
  try {
    newGame = new Chess(puzzle.fen);
  } catch {
    newGame = new Chess();
  }

  const initialTurn = newGame.turn(); // 'w' or 'b'
  let solutionStartIndex = 0;
  let playerColor: "white" | "black" = initialTurn === "w" ? "black" : "white";

  if (movesArray.length % 2 === 0 && movesArray.length > 0) {
    playerColor = initialTurn === "w" ? "black" : "white";
    const opponentUci = movesArray[0];
    try {
      newGame.move({
        from: opponentUci.slice(0, 2),
        to: opponentUci.slice(2, 4),
        promotion: opponentUci.length === 5 ? opponentUci[4] : undefined,
      });
      solutionStartIndex = 1;
    } catch {}
  } else {
    playerColor = initialTurn === "w" ? "white" : "black";
    solutionStartIndex = 0;
  }

  return {
    fen: newGame.fen(),
    boardOrientation: playerColor,
    allMoves: movesArray,
    solutionStartIndex,
    turnMessage: `${playerColor === "white" ? "White" : "Black"} to move`,
    game: newGame,
  };
}

export function getPuzzleTagline(puzzle: PuzzleData | null | undefined, turn?: "white" | "black"): string {
  if (!puzzle) {
    return "Find the winning move";
  }

  const themes = (puzzle.themes || "").toLowerCase();
  if (themes.includes("matein1")) return formatTitle("Mate in 1 - Knockout blow");
  if (themes.includes("matein2")) return formatTitle("Mate in 2 - Forced checkmate");
  if (themes.includes("matein3") || themes.includes("matein4")) return formatTitle("Checkmate Net - Trap the king");
  if (themes.includes("fork")) return formatTitle("Double Attack - Royal fork");
  if (themes.includes("pin")) return formatTitle("Lethal Pin - Paralyze defender");
  if (themes.includes("skewer")) return formatTitle("Brutal Skewer - Pierce defense");
  if (themes.includes("hangingpiece")) return formatTitle("Tactical Alert - Loose piece");
  if (themes.includes("discoveredattack")) return formatTitle("Discovered Check - Hidden strike");
  if (themes.includes("backrankmate")) return formatTitle("Back Rank - Trap on 8th rank");
  if (themes.includes("endgame")) return formatTitle("Endgame - Convert technical win");
  if (themes.includes("crushing")) return formatTitle("Crushing Blow - Decisive advantage");
  if (puzzle.openingTags) return `${formatTitle(puzzle.openingTags)} - Spot tactic`;

  return "Find the winning move";
}

export function useIsDesktopPointer(): boolean {
  const [isDesktopPointer, setIsDesktopPointer] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(pointer: fine) and (min-width: 768px)").matches;
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mediaQuery = window.matchMedia("(pointer: fine) and (min-width: 768px)");
    const handler = (e: MediaQueryListEvent) => {
      setIsDesktopPointer(e.matches);
    };
    setIsDesktopPointer(mediaQuery.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  return isDesktopPointer;
}

export function PuzzleCard({
  puzzle,
  status,
  savedState,
  onSavePuzzleState,
  instanceId,
  isAlreadyRated,
  ratedPuzzleIds,
  onMarkRated,
  currentElo,
  userId,
  guestId,
  streak = 0,
  combo = 0,
  lastEloChange,
  isCalibration = false,
  calibrationStep = 1,
  mode = "ranked",
  isPro = false,
  canPlay = true,
  isPaywallOpen = false,
  canGoPrev = false,
  currentIndex,
  slideDirection = "next",
  onModeChange,
  onStatusChange,
  onEloUpdate,
  onEloPayout,
  onNextPuzzle,
  onPrevPuzzle,
  onOpenStats,
}: PuzzleCardProps) {
  const activeInstanceKey = instanceId || puzzle?.instanceId || puzzle?.id;
  const [testIsRequeued, setTestIsRequeued] = useState<boolean>(false);
  useEffect(() => {
    const handleTestRequeue = (e: Event) => {
      const ce = e as CustomEvent<{ isRequeued: boolean }>;
      if (ce.detail?.isRequeued !== undefined) setTestIsRequeued(ce.detail.isRequeued);
    };
    window.addEventListener("chess-reel-test-requeue", handleTestRequeue);
    return () => window.removeEventListener("chess-reel-test-requeue", handleTestRequeue);
  }, []);

  const isRequeued = Boolean(
    testIsRequeued ||
    puzzle?.isRequeued ||
    (puzzle?.attemptCount && puzzle.attemptCount > 1) ||
    (activeInstanceKey && activeInstanceKey.includes("_attempt_") && !activeInstanceKey.endsWith("_attempt_1"))
  );
  const isDesktopPointer = useIsDesktopPointer();
  const [boardTheme] = useBoardTheme();
  const hintPalette = useMemo(
    () => getBoardHintPalette(boardTheme.id),
    [boardTheme.id]
  );
  const initialPuzzleState = computePuzzleInitialState(puzzle);

  const initialSolvedHistory =
    (savedState?.status === "solved" || status === "solved") &&
    (!savedState?.moveHistory || savedState.moveHistory.length === 0)
      ? computeSolvedHistory(puzzle)
      : null;

  const preSetupFen =
    !savedState &&
    status !== "solved" &&
    initialPuzzleState.solutionStartIndex === 1 &&
    puzzle?.fen
      ? puzzle.fen
      : null;

  const resolvedInitialHistory =
    savedState?.moveHistory && savedState.moveHistory.length > 0
      ? savedState.moveHistory
      : initialSolvedHistory || [preSetupFen || initialPuzzleState.fen];

  const resolvedInitialViewIndex =
    savedState?.viewMoveIndex !== undefined
      ? savedState.viewMoveIndex
      : (savedState?.status === "solved" || status === "solved")
      ? resolvedInitialHistory.length - 1
      : 0;

  const [moveHistory, setMoveHistory] = useState<string[]>(resolvedInitialHistory);
  const [viewMoveIndex, setViewMoveIndex] = useState<number>(resolvedInitialViewIndex);
  const [fen, setFen] = useState<string>(
    resolvedInitialHistory[resolvedInitialViewIndex] || initialPuzzleState.fen
  );
  const displayFen = moveHistory[viewMoveIndex] ?? fen;

  const ratedPuzzleIdsRef = useRef<Set<string>>(new Set(ratedPuzzleIds || []));
  useEffect(() => {
    if (ratedPuzzleIds) {
      ratedPuzzleIds.forEach((id) => ratedPuzzleIdsRef.current.add(id));
    }
  }, [ratedPuzzleIds]);

  const isPreviouslyCompleted = Boolean(savedState?.status === "solved");

  const [isReviewMode, setIsReviewMode] = useState<boolean>(() => isPreviouslyCompleted);
  const [boardOrientation, setBoardOrientation] = useState<"white" | "black">(
    initialPuzzleState.boardOrientation
  );
  const playerColor: "w" | "b" = boardOrientation === "white" ? "w" : "b";

  // Click-to-move square highlights and selection state
  const [selectedSquare, setSelectedSquare] = useState<string | null>(null);
  const [legalMoves, setLegalMoves] = useState<Move[]>([]);
  const [highlightStyles, setHighlightStyles] = useState<
    Record<string, React.CSSProperties>
  >({});
  const lastDropSameSquareTimeRef = useRef<number>(0);
  const lastSquareClickTimeRef = useRef<{ square: string; time: number }>({ square: "", time: 0 });

  const clearSquareSelection = useCallback(() => {
    setSelectedSquare(null);
    setLegalMoves([]);
    setHighlightStyles({});
  }, []);

  const autoNextTimerRef = useRef<NodeJS.Timeout | null>(null);
  const [autoNextCountdown, setAutoNextCountdown] = useState<number | null>(null);
  const [isReviewing, setIsReviewing] = useState<boolean>(
    () => Boolean(!canPlay && !isPro && status === "solved")
  );
  const [showSolvedModal, setShowSolvedModal] = useState<boolean>(false);

  // Delay solved celebration modal by 900ms (800ms - 1000ms deliberate pause)
  // so the player can visually process the final winning move / checkmate before overlay appears
  useEffect(() => {
    if (status === "solved" && !isReviewing && !isCalibration && !isReviewMode) {
      const timer = setTimeout(() => {
        setShowSolvedModal(true);
      }, 900);
      return () => clearTimeout(timer);
    } else {
      setShowSolvedModal(false);
    }
  }, [status, isReviewing, isCalibration, isReviewMode]);

  const handleStepBack = useCallback(() => {
    haptics.tap();
    setTouchArrows([]);
    clearSquareSelection();
    // Dismiss solved celebration modal immediately when stepping back
    setIsReviewing(true);
    setShowSolvedModal(false);
    if (autoNextTimerRef.current) {
      clearTimeout(autoNextTimerRef.current);
      autoNextTimerRef.current = null;
    }
    setAutoNextCountdown(null);

    setViewMoveIndex((prev) => {
      if (prev <= 0) return prev;
      const next = prev - 1;
      sounds.playMove();
      return next;
    });
  }, [clearSquareSelection]);

  const handleStepForward = useCallback(() => {
    haptics.tap();
    setTouchArrows([]);
    clearSquareSelection();
    setViewMoveIndex((prev) => {
      if (prev >= moveHistory.length - 1) return prev;
      const next = prev + 1;
      try {
        const fromFen = moveHistory[prev];
        const toFen = moveHistory[next];
        if (fromFen && toFen) {
          const tempGame = new Chess(fromFen);
          const legalMoves = tempGame.moves({ verbose: true });
          const matchingMove = legalMoves.find((m) => {
            const clone = new Chess(fromFen);
            clone.move(m);
            return clone.fen() === toFen;
          });
          if (matchingMove) {
            const nextGame = new Chess(toFen);
            const isOpponent = matchingMove.color !== playerColor;
            playSoundForMove(matchingMove, nextGame, isOpponent);
          } else {
            sounds.playMove();
          }
        } else {
          sounds.playMove();
        }
      } catch {
        sounds.playMove();
      }
      return next;
    });
  }, [moveHistory, playerColor, clearSquareSelection]);
  const [solutionStartIndex, setSolutionStartIndex] = useState<number>(
    initialPuzzleState.solutionStartIndex
  );
  const [currentMoveIndex, setCurrentMoveIndex] = useState<number>(
    initialPuzzleState.solutionStartIndex
  );
  const [allMoves, setAllMoves] = useState<string[]>(initialPuzzleState.allMoves);
  const [playerTurnMessage, setPlayerTurnMessage] = useState<string>(
    initialPuzzleState.turnMessage
  );
  const [mistakeFeedback, setMistakeFeedback] = useState<string | null>(null);
  const [isShaking, setIsShaking] = useState<boolean>(false);
  const [isFlashingRed, setIsFlashingRed] = useState<boolean>(false);
  const [retryCount, setRetryCount] = useState<number>(0);

  // Placement / calibration game feedback and pause timer
  const [placementFeedback, setPlacementFeedback] = useState<"correct" | "incorrect" | null>(null);
  const placementTransitionTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Mode and Timer state
  const [activeMode, setActiveMode] = useState<"ranked" | "practice">(mode);
  const [timerSeconds, setTimerSeconds] = useState<number>(0);

  useEffect(() => {
    setActiveMode(mode);
  }, [mode]);

  // Count-up timer for the current puzzle
  useEffect(() => {
    setTimerSeconds(0);
    if (!puzzle || status !== "playing") return;

    const interval = setInterval(() => {
      setTimerSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [puzzle?.id, status]);

  const formatTimer = (totalSecs: number) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  // UI features: Bookmarking, Likes, SFX mute state, hints, toast feedback
  const [isBookmarked, setIsBookmarked] = useState<boolean>(false);
  const [isLiked, setIsLiked] = useState<boolean>(false);
  const [likesCount, setLikesCount] = useState<number>(() => {
    if (puzzle?.likes !== undefined && puzzle.likes > 0) return puzzle.likes;
    if (!puzzle?.id) return 142;
    let hash = 0;
    for (let i = 0; i < puzzle.id.length; i++) {
      hash = (hash << 5) - hash + puzzle.id.charCodeAt(i);
    }
    return (Math.abs(hash) % 750) + 120;
  });
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [hintArrow, setHintArrow] = useState<{ from: string; to: string } | null>(null);
  const [hintUsed, setHintUsed] = useState<boolean>(false);
  const [hintsUsedThisPuzzle, setHintsUsedThisPuzzle] = useState<number>(0);
  const MAX_PLACEMENT_HINTS_PER_PUZZLE = 1;
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const isHintGlowing =
    retryCount >= 3 && !hintUsed && (status === "playing" || status === "failed");

  const formatLikes = (num: number): string => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + "k";
    }
    return String(num);
  };

  // King-in-check square detection for crimson highlight
  const inCheckKingSquare = useMemo(() => {
    if (!displayFen) return null;
    try {
      const c = new Chess(displayFen);
      if (c.inCheck()) {
        const turn = c.turn();
        const board = c.board();
        const files = ["a", "b", "c", "d", "e", "f", "g", "h"];
        for (let r = 0; r < 8; r++) {
          for (let f = 0; f < 8; f++) {
            const piece = board[r][f];
            if (piece && piece.type === "k" && piece.color === turn) {
              return `${files[f]}${8 - r}`;
            }
          }
        }
      }
    } catch {}
    return null;
  }, [displayFen]);

  // Combined square styles: Move hints + Crimson check highlight on the King in check
  const customSquareStyles = useMemo(() => {
    const styles: Record<string, React.CSSProperties> = { ...highlightStyles };
    if (inCheckKingSquare) {
      styles[inCheckKingSquare] = {
        ...(styles[inCheckKingSquare] || {}),
        background:
          "radial-gradient(circle, rgba(239, 68, 68, 0.75) 0%, rgba(220, 38, 38, 0.4) 60%, transparent 100%)",
        backgroundColor: "rgba(239, 68, 68, 0.45)",
        boxShadow: "inset 0 0 16px rgba(239, 68, 68, 0.8)",
        borderRadius: "4px",
      };
    }
    return styles;
  }, [highlightStyles, inCheckKingSquare]);
  // Board markings (coordinates notation) state
  const [showCoordinates, setShowCoordinates] = useState<boolean>(() => {
    if (typeof window === "undefined") return true;
    try {
      const stored = window.localStorage.getItem("chess_reel_show_coordinates");
      return stored !== "0";
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const handleCoordUpdate = (e: Event) => {
      const detail = (e as CustomEvent<{ show?: boolean }>).detail;
      if (typeof detail?.show === "boolean") {
        setShowCoordinates(detail.show);
      } else {
        const stored = window.localStorage.getItem("chess_reel_show_coordinates");
        setShowCoordinates(stored !== "0");
      }
    };
    window.addEventListener("board-coordinates-updated", handleCoordUpdate);
    return () => window.removeEventListener("board-coordinates-updated", handleCoordUpdate);
  }, []);

  // Preference: Auto-advance after solving (defaults to false)
  const [isAutoAdvanceEnabled, setIsAutoAdvanceEnabled] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const syncAuto = () => {
      try {
        const val = window.localStorage.getItem("chess_reel_auto_advance");
        setIsAutoAdvanceEnabled(val === "1" || val === "true");
      } catch {}
    };
    syncAuto();
    window.addEventListener("auto-advance-updated", syncAuto);
    return () => window.removeEventListener("auto-advance-updated", syncAuto);
  }, []);

  const initialGameFen = resolvedInitialHistory[resolvedInitialViewIndex] || initialPuzzleState.fen;
  const gameRef = useRef<Chess | null>(
    (savedState?.status === "solved" || status === "solved")
      ? (() => {
          try {
            return new Chess(initialGameFen);
          } catch {
            return initialPuzzleState.game;
          }
        })()
      : initialPuzzleState.game
  );
  const mistakeTimerRef = useRef<NodeJS.Timeout | null>(null);
  const setupMoveTimerRef = useRef<NodeJS.Timeout | null>(null);
  const toastTimerRef = useRef<NodeJS.Timeout | null>(null);
  const hasPenalizedRef = useRef<boolean>(
    Boolean(savedState?.status === "failed" || (activeInstanceKey && (ratedPuzzleIds?.has(activeInstanceKey) || isAlreadyRated)))
  );
  const hasWonRef = useRef<boolean>(
    Boolean(savedState?.status === "solved" || (activeInstanceKey && (ratedPuzzleIds?.has(activeInstanceKey) || isAlreadyRated)))
  );

  // Stable refs for callbacks & props to prevent puzzle re-initialization loops
  const onStatusChangeRef = useRef(onStatusChange);
  useEffect(() => {
    onStatusChangeRef.current = onStatusChange;
  }, [onStatusChange]);

  const statusRef = useRef(status);
  useEffect(() => {
    statusRef.current = status;
  }, [status]);

  const lastInitializedPuzzleIdRef = useRef<string | null>(null);

  // Alternate-move validation is asynchronous; block further board input while
  // Stockfish is thinking so two moves cannot race the same board instance.
  const isValidatingMoveRef = useRef<boolean>(false);
  // Incremented on reset/puzzle change so an in-flight engine validation can
  // never commit a move to the wrong board.
  const moveValidationTokenRef = useRef<number>(0);
  // Once a user finds a different winning line we keep using the engine for the
  // remaining plies instead of the hard-coded solution tail.
  const engineLineRef = useRef<boolean>(false);

  // 7-second idle swipe indicator state
  const [showIdleSwipeIndicator, setShowIdleSwipeIndicator] = useState<boolean>(false);
  const idleTimerRef = useRef<NodeJS.Timeout | null>(null);

  const dismissIdleIndicator = useCallback(() => {
    setShowIdleSwipeIndicator(false);
    if (idleTimerRef.current) {
      clearTimeout(idleTimerRef.current);
      idleTimerRef.current = null;
    }
  }, []);

  // Cleanup placement & setup timers on unmount
  useEffect(() => {
    return () => {
      if (placementTransitionTimerRef.current) {
        clearTimeout(placementTransitionTimerRef.current);
        placementTransitionTimerRef.current = null;
      }
      if (setupMoveTimerRef.current) {
        clearTimeout(setupMoveTimerRef.current);
        setupMoveTimerRef.current = null;
      }
    };
  }, []);

  // When solved and auto-advance is off, start 7s idle timer
  useEffect(() => {
    if (status !== "solved") {
      dismissIdleIndicator();
      return;
    }

    if (isAutoAdvanceEnabled) {
      dismissIdleIndicator();
      return;
    }

    setShowIdleSwipeIndicator(false);
    if (idleTimerRef.current) {
      clearTimeout(idleTimerRef.current);
    }
    idleTimerRef.current = setTimeout(() => {
      setShowIdleSwipeIndicator(true);
    }, 7000);

    return () => {
      if (idleTimerRef.current) {
        clearTimeout(idleTimerRef.current);
        idleTimerRef.current = null;
      }
    };
  }, [status, isAutoAdvanceEnabled, isCalibration, puzzle?.id, dismissIdleIndicator]);

  // Test event listener for deterministic status simulation in e2e tests
  useEffect(() => {
    const handleSimulateStatus = (e: Event) => {
      const customEvent = e as CustomEvent<{ status: PuzzleStatus }>;
      if (customEvent.detail?.status) {
        if (customEvent.detail.status === "solved" && puzzle && puzzle.fen && puzzle.moves) {
          const movesArray = puzzle.moves.trim().split(/\s+/);
          const solvedGame = new Chess(puzzle.fen);
          let startIndex = 0;
          if (movesArray.length % 2 === 0 && movesArray.length > 0) {
            try {
              solvedGame.move({
                from: movesArray[0].slice(0, 2),
                to: movesArray[0].slice(2, 4),
                promotion: movesArray[0].length === 5 ? movesArray[0][4].toLowerCase() : undefined,
              });
              startIndex = 1;
            } catch {}
          }
          const history: string[] = [solvedGame.fen()];
          for (let i = startIndex; i < movesArray.length; i++) {
            const uci = movesArray[i];
            if (uci) {
              try {
                solvedGame.move({
                  from: uci.slice(0, 2),
                  to: uci.slice(2, 4),
                  promotion: uci.length === 5 ? uci[4].toLowerCase() : undefined,
                });
                history.push(solvedGame.fen());
              } catch {}
            }
          }
          gameRef.current = solvedGame;
          setFen(solvedGame.fen());
          setMoveHistory(history);
          setViewMoveIndex(history.length - 1);
          setPlayerTurnMessage("Solved");
          hasWonRef.current = true;
          if (puzzle) {
            onMarkRated?.(activeInstanceKey || puzzle.id);
            onSavePuzzleState?.(activeInstanceKey || puzzle.id, {
              status: "solved",
              moveHistory: history,
              viewMoveIndex: history.length - 1,
            });
          }
        }
        if (isCalibration) {
          if (customEvent.detail.status === "solved") {
            setPlacementFeedback("correct");
          } else if (customEvent.detail.status === "failed") {
            setPlacementFeedback("incorrect");
          }
        }
        if (customEvent.detail.status === "failed" && puzzle) {
          onSavePuzzleState?.(activeInstanceKey || puzzle.id, {
            status: "failed",
            moveHistory,
            viewMoveIndex,
          });
        }
        onStatusChangeRef.current(customEvent.detail.status);
      }
    };
    window.addEventListener("chess-reel-test-status", handleSimulateStatus);
    return () => window.removeEventListener("chess-reel-test-status", handleSimulateStatus);
  }, [isCalibration, puzzle]);

  // Sync bookmark, like, and mute state on puzzle load
  useEffect(() => {
    if (!puzzle || !puzzle.fen || !puzzle.moves) return;
    try {
      const userKey = guestId ? `chess_reel_bookmarks_${guestId}` : "chess_reel_bookmarks";
      const savedBookmarks = localStorage.getItem(userKey) || localStorage.getItem("chess_reel_bookmarks");
      if (savedBookmarks) {
        const ids: string[] = JSON.parse(savedBookmarks);
        setIsBookmarked(ids.includes(puzzle.id));
      }

      const savedLikes = localStorage.getItem("chess_reel_likes");
      if (savedLikes) {
        const ids: string[] = JSON.parse(savedLikes);
        setIsLiked(ids.includes(puzzle.id));
      }

      if (puzzle.likes !== undefined && puzzle.likes > 0) {
        setLikesCount(puzzle.likes);
      } else {
        let hash = 0;
        for (let i = 0; i < puzzle.id.length; i++) {
          hash = (hash << 5) - hash + puzzle.id.charCodeAt(i);
        }
        setLikesCount((Math.abs(hash) % 750) + 120);
      }
    } catch {}
    setIsMuted(sounds.getIsMuted());
    soundManager.preloadAll();
  }, [puzzle]);

  // Single ref to guard scoring at most once per active puzzle card instance
  const hasScoredCurrentPuzzleRef = useRef<boolean>(false);

  useEffect(() => {
    hasScoredCurrentPuzzleRef.current = false;
  }, [puzzle?.id, puzzle?.instanceId]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 2000);
  }, []);

  // Send Elo update: delegates to onEloPayout or onEloUpdate
  const sendEloResult = useCallback(
    (result: "win" | "loss") => {
      if (!puzzle) return;

      const hasUsedHint = Boolean(hintUsed || puzzle.hintUsed);
      if (hasUsedHint) {
        puzzle.hintUsed = true;
      }

      if (onEloPayout) {
        onEloPayout(result, puzzle);
        return;
      }

      if (puzzle.hasBeenRated) return;
      puzzle.hasBeenRated = true;

      if (isCalibration) {
        onEloUpdate(currentElo, result === "win" ? 1 : -1, result === "win", puzzle.id);
        return;
      }
      const normalDelta = result === "win" ? 10 : -10;
      let delta = normalDelta;
      if (result === "win") {
        if (isRequeued && hasUsedHint) {
          delta = Math.max(1, Math.round(normalDelta * 0.25));
        } else if (isRequeued || hasUsedHint) {
          delta = Math.max(1, Math.round(normalDelta * 0.5));
        }
      }
      onEloUpdate(currentElo + delta, delta, result === "win", puzzle.id);
    },
    [puzzle, hintUsed, onEloPayout, isCalibration, onEloUpdate, currentElo, isRequeued]
  );

  // Initialize or reset puzzle game state
  const initializePuzzle = useCallback(() => {
    if (!puzzle || !puzzle.fen || !puzzle.moves) return;

    // Cancel any in-flight alternate-move validation from the previous card.
    moveValidationTokenRef.current += 1;
    isValidatingMoveRef.current = false;
    engineLineRef.current = false;

    if (autoNextTimerRef.current) {
      clearTimeout(autoNextTimerRef.current);
      autoNextTimerRef.current = null;
    }
    if (mistakeTimerRef.current) {
      clearTimeout(mistakeTimerRef.current);
      mistakeTimerRef.current = null;
    }
    if (setupMoveTimerRef.current) {
      clearTimeout(setupMoveTimerRef.current);
      setupMoveTimerRef.current = null;
    }
    if (placementTransitionTimerRef.current) {
      clearTimeout(placementTransitionTimerRef.current);
      placementTransitionTimerRef.current = null;
    }

    setPlacementFeedback(null);
    setAutoNextCountdown(null);
    setIsReviewing(false);
    setShowSolvedModal(false);
    setMistakeFeedback(null);
    setIsShaking(false);
    setIsFlashingRed(false);
    setRetryCount(0);
    setSelectedSquare(null);
    setHighlightStyles({});
    setHintArrow(null);
    setHintUsed(false);
    setHintsUsedThisPuzzle(0);
    hasPenalizedRef.current = false;
    hasWonRef.current = false;

    const movesArray = puzzle.moves.trim().split(/\s+/);
    setAllMoves(movesArray);

    const initialTurn = new Chess(puzzle.fen).turn();
    const playerColor: "white" | "black" =
      movesArray.length % 2 === 0 && movesArray.length > 0
        ? initialTurn === "w" ? "black" : "white"
        : initialTurn === "w" ? "white" : "black";
    setBoardOrientation(playerColor);

    // If puzzle was opened in solved state (e.g. review or revisiting solved puzzle)
    if (savedState?.status === "solved" || statusRef.current === "solved") {
      let history =
        savedState?.moveHistory && savedState.moveHistory.length > 0
          ? savedState.moveHistory
          : computeSolvedHistory(puzzle);

      const viewIdx =
        savedState?.viewMoveIndex !== undefined
          ? savedState.viewMoveIndex
          : history.length - 1;
      const targetFen = history[viewIdx] || history[history.length - 1];

      try {
        gameRef.current = new Chess(targetFen);
      } catch {
        gameRef.current = new Chess();
      }
      setFen(targetFen);
      setMoveHistory(history);
      setViewMoveIndex(viewIdx);
      setCurrentMoveIndex(movesArray.length);
      setIsReviewing(true);
      setIsReviewMode(true);
      hasWonRef.current = true;
      hasPenalizedRef.current = true;
      setPlayerTurnMessage("Solved");
      return;
    }

    const newGame = new Chess(puzzle.fen);
    gameRef.current = newGame;

    // In Lichess format, if moves count is even, animate moves[0] after 350ms so user sees the threat
    if (movesArray.length % 2 === 0 && movesArray.length > 0) {
      setPlayerTurnMessage(
        `${playerColor === "white" ? "White" : "Black"} to move`
      );
      setSolutionStartIndex(1);
      setFen(newGame.fen());
      setMoveHistory([newGame.fen()]);
      setViewMoveIndex(0);
      setCurrentMoveIndex(0);
      onStatusChangeRef.current("playing");

      const opponentUci = movesArray[0];
      setupMoveTimerRef.current = setTimeout(() => {
        setupMoveTimerRef.current = null;
        try {
          const applied = newGame.move({
            from: opponentUci.slice(0, 2),
            to: opponentUci.slice(2, 4),
            promotion:
              opponentUci.length === 5 ? opponentUci[4] : undefined,
          });
          if (applied) {
            const postFen = newGame.fen();
            setFen(postFen);
            setMoveHistory((prev) => [...prev, postFen]);
            setViewMoveIndex(1);
            setCurrentMoveIndex(1);
            setHighlightStyles({
              [applied.from]: { backgroundColor: "rgba(194, 155, 120, 0.25)" },
              [applied.to]: { backgroundColor: "rgba(194, 155, 120, 0.38)" },
            });
            playSoundForMove(applied, newGame, true);
          }
        } catch (e) {
          console.error("Error animating opponent setup move:", e);
          setCurrentMoveIndex(1);
        }
      }, 350);
      return;
    }

    setPlayerTurnMessage(
      `${playerColor === "white" ? "White" : "Black"} to move`
    );
    setSolutionStartIndex(0);
    setFen(newGame.fen());
    setMoveHistory([newGame.fen()]);
    setViewMoveIndex(0);
    setCurrentMoveIndex(0);
    onStatusChangeRef.current("playing");
  }, [puzzle, savedState]);

  // Retry handler: resets board, clears all error states, allows trying again without API refetch
  // QOL: If incorrect on step x+1 (currentMoveIndex > solutionStartIndex), progress up to step x is preserved!
  const handleRetry = useCallback(
    (resetToStartArg?: boolean | unknown) => {
      haptics.trigger("button");
      if (!puzzle || !puzzle.fen || !puzzle.moves) return;
      const resetToStart =
        typeof resetToStartArg === "boolean" ? resetToStartArg : false;

      // Invalidate any pending engine validation before resetting the board.
      moveValidationTokenRef.current += 1;
      isValidatingMoveRef.current = false;
      engineLineRef.current = false;

      if (autoNextTimerRef.current) {
        clearTimeout(autoNextTimerRef.current);
        autoNextTimerRef.current = null;
      }
      if (mistakeTimerRef.current) {
        clearTimeout(mistakeTimerRef.current);
        mistakeTimerRef.current = null;
      }
      if (setupMoveTimerRef.current) {
        clearTimeout(setupMoveTimerRef.current);
        setupMoveTimerRef.current = null;
      }

      setAutoNextCountdown(null);
      setShowSolvedModal(false);
      setMistakeFeedback(null);
      setIsShaking(false);
      setIsFlashingRed(false);
      setSelectedSquare(null);
      setHighlightStyles({});

      const movesArray = puzzle.moves.trim().split(/\s+/);
      setAllMoves(movesArray);

      // If puzzle was already completed, visited, or rated, retry runs in Practice / Review Mode
      const isAlreadyCompleted =
        status === "solved" ||
        savedState?.status === "solved" ||
        isAlreadyRated ||
        Boolean(activeInstanceKey && (ratedPuzzleIds?.has(activeInstanceKey) || ratedPuzzleIdsRef.current.has(activeInstanceKey)));

      if (isAlreadyCompleted) {
        setIsReviewMode(true);
      }
      setIsReviewing(false);

      // QOL Step Preservation (only during live playing attempt when mistake was made at step > 1 and not explicit full reset):
      if (!resetToStart && !isAlreadyCompleted && currentMoveIndex > solutionStartIndex) {
        const restoredGame = new Chess(puzzle.fen);
        let startIndex = 0;
        if (movesArray.length % 2 === 0 && movesArray.length > 0) {
          try {
            restoredGame.move({
              from: movesArray[0].slice(0, 2),
              to: movesArray[0].slice(2, 4),
              promotion: movesArray[0].length === 5 ? movesArray[0][4].toLowerCase() : undefined,
            });
            startIndex = 1;
          } catch {}
        }
        const history: string[] = [restoredGame.fen()];
        for (let i = startIndex; i < currentMoveIndex; i++) {
          const uci = movesArray[i];
          if (uci) {
            try {
              restoredGame.move({
                from: uci.slice(0, 2),
                to: uci.slice(2, 4),
                promotion: uci.length === 5 ? uci[4].toLowerCase() : undefined,
              });
              history.push(restoredGame.fen());
            } catch (e) {
              console.error("Error replaying move to checkpoint:", e);
            }
          }
        }

        gameRef.current = restoredGame;
        setFen(restoredGame.fen());
        setMoveHistory(history);
        setViewMoveIndex(history.length - 1);
        const playerTurn = restoredGame.turn() === "w" ? "White" : "Black";
        setPlayerTurnMessage(`${playerTurn} to move`);
        onStatusChange("playing");
        return;
      }

      // Otherwise, standard full reset to initial puzzle position (with opponent blunder applied)
      const newGame = new Chess(puzzle.fen);
      gameRef.current = newGame;

      const initialTurn = newGame.turn();
      let initStartIndex = 0;

      if (movesArray.length % 2 === 0 && movesArray.length > 0) {
        const playerColor: "white" | "black" =
          initialTurn === "w" ? "black" : "white";
        setBoardOrientation(playerColor);
        setPlayerTurnMessage(
          `${playerColor === "white" ? "White" : "Black"} to move`
        );

        const opponentUci = movesArray[0];
        try {
          newGame.move({
            from: opponentUci.slice(0, 2),
            to: opponentUci.slice(2, 4),
            promotion: opponentUci.length === 5 ? opponentUci[4] : undefined,
          });
          initStartIndex = 1;
        } catch (e) {
          console.error("Error playing opponent setup move on retry:", e);
        }
      } else {
        const playerColor: "white" | "black" =
          initialTurn === "w" ? "white" : "black";
        setBoardOrientation(playerColor);
        setPlayerTurnMessage(
          `${playerColor === "white" ? "White" : "Black"} to move`
        );
        initStartIndex = 0;
      }

      setFen(newGame.fen());
      setMoveHistory([newGame.fen()]);
      setViewMoveIndex(0);
      setCurrentMoveIndex(initStartIndex);
      onStatusChange("playing");
    },
    [puzzle, status, savedState, isAlreadyRated, ratedPuzzleIds, currentMoveIndex, solutionStartIndex, onStatusChange]
  );

  useEffect(() => {
    if (!puzzle || !puzzle.id || !puzzle.fen || !puzzle.moves) return;
    if (lastInitializedPuzzleIdRef.current === puzzle.id) {
      // Board already initialized for this puzzle ID; do not reset on Elo or status changes
      return;
    }
    lastInitializedPuzzleIdRef.current = puzzle.id;
    initializePuzzle();
  }, [puzzle?.id, initializePuzzle]);

  // Handle celebratory confetti and auto-advance timer on solve
  useEffect(() => {
    if (status !== "solved" || isCalibration || isReviewMode) return;

    // 1. Triumphant multi-stage Confetti celebration
    try {
      confetti({
        particleCount: 85,
        spread: 75,
        origin: { y: 0.65 },
        colors: ["#4edea3", "#10b981", "#ffb95f", "#38bdf8", "#ec4899"],
      });
      setTimeout(() => {
        confetti({
          particleCount: 45,
          angle: 60,
          spread: 60,
          origin: { x: 0.05, y: 0.7 },
          colors: ["#4edea3", "#ffb95f", "#acedff"],
        });
        confetti({
          particleCount: 45,
          angle: 120,
          spread: 60,
          origin: { x: 0.95, y: 0.7 },
          colors: ["#4edea3", "#ffb95f", "#acedff"],
        });
      }, 260);
    } catch {
      // Audio/canvas fallback
    }

    // 2. If user chooses to review the board, is paywalled, or auto-advance is disabled (default): do not auto-advance
    if (isReviewing || (canPlay === false && !isPro) || isPaywallOpen || !isAutoAdvanceEnabled) {
      if ((canPlay === false && !isPro && !isReviewing) || isPaywallOpen) {
        setIsReviewing(true);
      }
      setAutoNextCountdown(null);
      if (autoNextTimerRef.current) {
        clearTimeout(autoNextTimerRef.current);
        autoNextTimerRef.current = null;
      }
      return;
    }

    // 3. 3-second countdown giving feeling of achievement and control (only when autoAdvance is enabled)
    // Synchronized to start when celebration modal appears after 900ms pause
    const timer = setTimeout(() => {
      setAutoNextCountdown(3);
    }, 900);

    let countdownInterval: NodeJS.Timeout | null = null;
    const intervalTimer = setTimeout(() => {
      countdownInterval = setInterval(() => {
        setAutoNextCountdown((prev) => {
          if (prev !== null && prev > 1) return prev - 1;
          if (countdownInterval) clearInterval(countdownInterval);
          return null;
        });
      }, 1000);
    }, 900);

    autoNextTimerRef.current = setTimeout(() => {
      onNextPuzzle();
    }, 3900);

    return () => {
      clearTimeout(timer);
      clearTimeout(intervalTimer);
      if (countdownInterval) clearInterval(countdownInterval);
      if (autoNextTimerRef.current) {
        clearTimeout(autoNextTimerRef.current);
      }
    };
  }, [status, isReviewing, canPlay, isPro, isPaywallOpen, isAutoAdvanceEnabled, onNextPuzzle]);

  // Whenever the user is paywalled or the paywall modal is open, ensure the board is never exited or hidden, and stays in review mode
  useEffect(() => {
    if ((canPlay === false && !isPro) || isPaywallOpen) {
      setIsExiting(false);
      setDragY(0);
      setIsSwiping(false);
      setIsReviewing(true);
      setAutoNextCountdown(null);
      if (autoNextTimerRef.current) {
        clearTimeout(autoNextTimerRef.current);
        autoNextTimerRef.current = null;
      }
    }
  }, [canPlay, isPro, isPaywallOpen]);

  // Keyboard shortcut to advance when solved (Space or Enter)
  useEffect(() => {
    if (status !== "solved") return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.code === "Enter") {
        e.preventDefault();
        if (canPlay === false && !isPro) {
          setIsReviewing(true);
          setIsExiting(false);
          setDragY(0);
        }
        onNextPuzzle();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [status, onNextPuzzle, canPlay, isPro]);

  // Stable ref for triggerSwipeNext to use in executeUserMove
  const triggerSwipeNextRef = useRef<() => void>(() => {});

  // Persist an incorrect attempt: undo the tentative move, flash red, and
  // apply the existing Elo/retry bookkeeping.
  const registerIncorrectMove = useCallback(
    (
      game: Chess,
      sourceSquare: string,
      targetSquare: string,
      optimisticFen?: string
    ) => {
      try {
        game.undo();
      } catch {
        // The move may already have been undone by a competing reset.
      }
      setFen(game.fen());

      if (optimisticFen) {
        setMoveHistory((prev) => {
          const next =
            prev.length > 1 && prev[prev.length - 1] === optimisticFen
              ? prev.slice(0, -1)
              : prev;
          setViewMoveIndex(next.length - 1);
          return next;
        });
      }

      sounds.playIllegal();
      haptics.trigger("blunder");

      if (isCalibration) {
        // Placement / Calibration game: finish on wrong move with clear crimson feedback & board highlight
        setHighlightStyles({
          [sourceSquare]: {
            backgroundColor: "rgba(239, 68, 68, 0.45)",
            boxShadow: "inset 0 0 10px rgba(239, 68, 68, 0.8)",
          },
          [targetSquare]: {
            backgroundColor: "rgba(239, 68, 68, 0.55)",
            boxShadow: "inset 0 0 14px rgba(239, 68, 68, 0.95)",
          },
        });
        setPlacementFeedback("incorrect");
        onStatusChange("failed");
        if (puzzle) {
          puzzle.hasFailed = true;
        }
        if (!hasScoredCurrentPuzzleRef.current) {
          hasScoredCurrentPuzzleRef.current = true;
          sendEloResult("loss");
        }
        if (puzzle) {
          onSavePuzzleState?.(activeInstanceKey || puzzle.id, {
            status: "failed",
            moveHistory,
            viewMoveIndex,
          });
        }
        if (placementTransitionTimerRef.current) {
          clearTimeout(placementTransitionTimerRef.current);
        }
        placementTransitionTimerRef.current = setTimeout(() => {
          triggerSwipeNextRef.current();
        }, 1200);
        return false;
      }

      // Penalize Elo once per puzzle
      if (puzzle) {
        puzzle.hasFailed = true;
      }
      if (!hasScoredCurrentPuzzleRef.current) {
        hasScoredCurrentPuzzleRef.current = true;
        sendEloResult("loss");
      }
      if (puzzle) {
        onSavePuzzleState?.(activeInstanceKey || puzzle.id, {
          status: "failed",
          moveHistory,
          viewMoveIndex,
        });
      }

      // QOL: Increment retries count for this puzzle
      setRetryCount((prev) => prev + 1);

      // Flash red saying incorrect & shake board
      setIsFlashingRed(true);
      setIsShaking(true);
      setMistakeFeedback("Incorrect");

      if (mistakeTimerRef.current) clearTimeout(mistakeTimerRef.current);
      mistakeTimerRef.current = setTimeout(() => {
        setIsShaking(false);
        setIsFlashingRed(false);
        setMistakeFeedback(null);
      }, 850);

      // Clear square selection & highlights
      clearSquareSelection();

      // Auto-retry: piece snaps back to previous state and board remains interactive!
      onStatusChange("failed");

      return false;
    },
    [
      activeInstanceKey,
      clearSquareSelection,
      isCalibration,
      moveHistory,
      onSavePuzzleState,
      onStatusChange,
      puzzle,
      sendEloResult,
      viewMoveIndex,
    ]
  );

  // Commit a move that is either the exact solution or an engine-approved
  // alternative. Handles sounds, history, Elo and the opponent's reply.
  const commitCorrectMove = useCallback(
    (params: {
      game: Chess;
      moveMade: Move;
      sourceSquare: string;
      targetSquare: string;
      playerFen: string;
      nextIndex: number;
      isSolved: boolean;
      historyAlreadyUpdated: boolean;
      opponentReplyOverride?: string | null;
    }) => {
      const {
        game,
        moveMade,
        sourceSquare,
        targetSquare,
        playerFen,
        nextIndex,
        isSolved,
        historyAlreadyUpdated,
        opponentReplyOverride,
      } = params;

      if (!historyAlreadyUpdated) {
        setFen(playerFen);
        setMoveHistory((prev) => {
          const next = [...prev, playerFen];
          setViewMoveIndex(next.length - 1);
          return next;
        });
      }

      // Strict Priority SFX (check/checkmate, promote, castle, capture, standard)
      // Automatically triggers game-end 150ms later if isSolved
      playSoundForMove(moveMade, game, false, isSolved);
      if (isSolved) {
        haptics.trigger("solve");
      } else if (game.inCheck()) {
        haptics.trigger("check");
      } else if (moveMade.captured) {
        haptics.trigger("capture");
      } else {
        haptics.trigger("move");
      }
      setMistakeFeedback(null);
      setIsFlashingRed(false);
      setIsShaking(false);
      clearSquareSelection();

      // Check if the puzzle sequence is complete
      if (isSolved) {
        onStatusChange("solved");

        const updatedHistory = [...moveHistory, playerFen];
        if (puzzle) {
          onSavePuzzleState?.(activeInstanceKey || puzzle.id, {
            status: "solved",
            moveHistory: updatedHistory,
            viewMoveIndex: updatedHistory.length - 1,
          });
        }

        if (!hasScoredCurrentPuzzleRef.current) {
          hasScoredCurrentPuzzleRef.current = true;
          sendEloResult("win");
        }

        if (isCalibration) {
          setHighlightStyles({
            [sourceSquare]: {
              backgroundColor: "rgba(16, 185, 129, 0.45)",
              boxShadow: "inset 0 0 10px rgba(16, 185, 129, 0.8)",
            },
            [targetSquare]: {
              backgroundColor: "rgba(16, 185, 129, 0.55)",
              boxShadow: "inset 0 0 14px rgba(16, 185, 129, 0.95)",
            },
          });
          setPlacementFeedback("correct");
          if (placementTransitionTimerRef.current) {
            clearTimeout(placementTransitionTimerRef.current);
          }
          placementTransitionTimerRef.current = setTimeout(() => {
            triggerSwipeNextRef.current();
          }, 1200);
        }

        return true;
      }

      // Opponent counter-reply after 300ms. In a diverged line we ask
      // Stockfish for its best reply; otherwise we use the hard-coded tail.
      setCurrentMoveIndex(nextIndex);
      setTimeout(() => {
        const currentGame = gameRef.current;
        if (!currentGame) return;

        const candidates = [opponentReplyOverride, allMoves[nextIndex]].filter(
          (candidate): candidate is string => Boolean(candidate)
        );

        let oppMoveResult: Move | null = null;
        let usedReply: string | null = null;
        for (const candidate of candidates) {
          if (!/^[a-h][1-8][a-h][1-8][qrbn]?$/i.test(candidate)) continue;
          try {
            const result = currentGame.move({
              from: candidate.slice(0, 2),
              to: candidate.slice(2, 4),
              promotion:
                candidate.length === 5 ? candidate[4].toLowerCase() : undefined,
            });
            if (result) {
              oppMoveResult = result;
              usedReply = candidate;
              break;
            }
          } catch {
            // Try the next candidate reply.
          }
        }

        if (!oppMoveResult || !usedReply) {
          // No legal reply available: keep the board interactive for the
          // player instead of freezing the reel.
          setCurrentMoveIndex(nextIndex + 1);
          return;
        }

        const oppFen = currentGame.fen();
        setFen(oppFen);
        setMoveHistory((prev) => {
          const next = [...prev, oppFen];
          setViewMoveIndex(next.length - 1);
          return next;
        });

        const afterOppIndex = nextIndex + 1;
        // In an engine-approved alternative line the remaining authored plies
        // are replaced one-for-one by engine plies, so the same index check
        // still tells us when the tactical sequence is complete.
        const isSolvedAfterOpp = afterOppIndex >= allMoves.length;
        playSoundForMove(oppMoveResult, currentGame, true, isSolvedAfterOpp);

        setCurrentMoveIndex(afterOppIndex);

        if (isSolvedAfterOpp) {
          haptics.trigger("solve");
          onStatusChange("solved");

          if (puzzle) {
            setMoveHistory((currentHist) => {
              onSavePuzzleState?.(activeInstanceKey || puzzle.id, {
                status: "solved",
                moveHistory: currentHist,
                viewMoveIndex: currentHist.length - 1,
              });
              return currentHist;
            });
          }

          if (!hasScoredCurrentPuzzleRef.current) {
            hasScoredCurrentPuzzleRef.current = true;
            sendEloResult("win");
          }

          if (isCalibration) {
            const oppFrom = usedReply.slice(0, 2);
            const oppTo = usedReply.slice(2, 4);
            setHighlightStyles({
              [oppFrom]: {
                backgroundColor: "rgba(16, 185, 129, 0.45)",
                boxShadow: "inset 0 0 10px rgba(16, 185, 129, 0.8)",
              },
              [oppTo]: {
                backgroundColor: "rgba(16, 185, 129, 0.55)",
                boxShadow: "inset 0 0 14px rgba(16, 185, 129, 0.95)",
              },
            });
            setPlacementFeedback("correct");
            if (placementTransitionTimerRef.current) {
              clearTimeout(placementTransitionTimerRef.current);
            }
            placementTransitionTimerRef.current = setTimeout(() => {
              triggerSwipeNextRef.current();
            }, 1200);
          }
        }
      }, 300);

      return true;
    },
    [
      activeInstanceKey,
      allMoves,
      clearSquareSelection,
      isCalibration,
      moveHistory,
      onSavePuzzleState,
      onStatusChange,
      puzzle,
      sendEloResult,
      viewMoveIndex,
    ]
  );

  // Unified move executor for both Drag-and-Drop and Click-to-Move
  const executeUserMove = useCallback(
    (sourceSquare: string, targetSquare: string | null): boolean => {
      if (
        (status !== "playing" && status !== "failed") ||
        !targetSquare ||
        !gameRef.current ||
        isValidatingMoveRef.current ||
        (isCalibration && placementFeedback !== null) ||
        (canPlay === false && !isPro) ||
        isPaywallOpen
      ) {
        return false;
      }

      if (viewMoveIndex < moveHistory.length - 1) {
        setViewMoveIndex(moveHistory.length - 1);
        return false;
      }

      if (!sourceSquare || !targetSquare || sourceSquare === targetSquare) {
        return false;
      }

      setHintArrow(null);

      const game = gameRef.current;
      const movingPiece = game.get(sourceSquare as Square);
      if (!movingPiece || movingPiece.color !== playerColor || game.turn() !== playerColor) {
        return false;
      }

      const expectedMove = allMoves[currentMoveIndex];
      const engineLineActive = engineLineRef.current;

      if (!expectedMove && !engineLineActive) {
        return false;
      }

      const expectedFrom = expectedMove ? expectedMove.slice(0, 2).toLowerCase() : "";
      const expectedTo = expectedMove ? expectedMove.slice(2, 4).toLowerCase() : "";
      const expectedPromo =
        expectedMove && expectedMove.length === 5
          ? expectedMove[4].toLowerCase()
          : undefined;

      const fenBeforeMove = game.fen();

      let alternateCheckmate = false;
      try {
        const tempChess = new Chess(fenBeforeMove);
        const moveResult = tempChess.move({
          from: sourceSquare,
          to: targetSquare,
          promotion: expectedPromo ?? "q",
        });
        alternateCheckmate = moveResult !== null && tempChess.isCheckmate();
      } catch {}

      // 1. Check chess legality with chess.js
      let moveMade: Move | null = null;
      try {
        moveMade = game.move({
          from: sourceSquare,
          to: targetSquare,
          promotion: expectedPromo ?? "q",
        });
      } catch {
        return false;
      }

      if (!moveMade) {
        return false;
      }

      const playerFen = game.fen();
      const moveUci = (
        sourceSquare +
        targetSquare +
        (moveMade.promotion ? moveMade.promotion.toLowerCase() : "")
      ).toLowerCase();
      const expectedUciNormalized = (
        expectedFrom +
        expectedTo +
        (expectedPromo ?? "")
      ).toLowerCase();

      const nextIndex = currentMoveIndex + 1;
      // Plies left in the authored line after the player's current move.
      const remainingPlies = allMoves.length - 1 - currentMoveIndex;

      // 2. Exact solution or immediate checkmate: no engine round-trip needed.
      //    (Inside a diverged engine line we still ask Stockfish for the reply.)
      if (alternateCheckmate || (!engineLineActive && moveUci === expectedUciNormalized)) {
        const isSolved = alternateCheckmate || nextIndex >= allMoves.length;
        commitCorrectMove({
          game,
          moveMade,
          sourceSquare,
          targetSquare,
          playerFen,
          nextIndex,
          isSolved,
          historyAlreadyUpdated: false,
        });
        return true;
      }

      // 3. Legal but non-solution move: show it optimistically and let
      //    Stockfish decide whether it is still a winning alternative.
      setFen(playerFen);
      setMoveHistory((prev) => {
        const next = [...prev, playerFen];
        setViewMoveIndex(next.length - 1);
        return next;
      });

      isValidatingMoveRef.current = true;
      const validationToken = ++moveValidationTokenRef.current;

      void (async () => {
        try {
          const evaluation = await evaluateMoveWithStockfish(
            fenBeforeMove,
            moveUci,
            playerFen
          );

          if (validationToken !== moveValidationTokenRef.current) return;

          if (
            !evaluation ||
            evaluation.verdict === "unavailable" ||
            evaluation.verdict === "invalid"
          ) {
            registerIncorrectMove(game, sourceSquare, targetSquare, playerFen);
            return;
          }

          const solvedImmediately =
            evaluation.verdict === "solved" || evaluation.isImmediateCheckmate;
          const isSolved = solvedImmediately || remainingPlies <= 0;

          if (!solvedImmediately) {
            // Stay in engine mode for the rest of this line.
            engineLineRef.current = true;
          }

          commitCorrectMove({
            game,
            moveMade,
            sourceSquare,
            targetSquare,
            playerFen,
            nextIndex,
            isSolved,
            historyAlreadyUpdated: true,
            opponentReplyOverride: evaluation.opponentReply,
          });

          if (!isSolved) {
            showToast("Alternative winning line accepted");
          }
        } finally {
          if (validationToken === moveValidationTokenRef.current) {
            isValidatingMoveRef.current = false;
          }
        }
      })();

      return true;
    },
    [
      status,
      allMoves,
      currentMoveIndex,
      onStatusChange,
      sendEloResult,
      isCalibration,
      placementFeedback,
      canPlay,
      isPro,
      isPaywallOpen,
      viewMoveIndex,
      moveHistory.length,
      playerColor,
      clearSquareSelection,
      commitCorrectMove,
      registerIncorrectMove,
      showToast,
    ]
  );

  // Helper to compute legal moves & selection highlights for a given square
  const computeSelectionHighlightStyles = useCallback((square: string, game: Chess) => {
    const moves = game.moves({
      square: square as Square,
      verbose: true,
    });

    const styles: Record<string, React.CSSProperties> = {
      [square]: {
        backgroundColor: "rgba(194, 155, 120, 0.35)",
        boxShadow: "inset 0 0 0 2.5px #c29b78",
        borderRadius: "4px",
      },
    };

    for (const m of moves) {
      const pieceOnTarget = game.get(m.to as Square);
      if (pieceOnTarget) {
        styles[m.to] = {
          background:
            "radial-gradient(circle, transparent 52%, rgba(239, 68, 68, 0.75) 54%, rgba(239, 68, 68, 0.75) 64%, transparent 66%)",
          cursor: "pointer",
        };
      } else {
        styles[m.to] = {
          background:
            "radial-gradient(circle, rgba(0, 0, 0, 0.25) 20%, transparent 22%)",
          cursor: "pointer",
        };
      }
    }

    return { moves, styles };
  }, []);

  // Synchronously select a friendly piece & compute its legal moves and highlights in a single state update
  const selectFriendlyPiece = useCallback(
    (square: string) => {
      if (!gameRef.current) return;
      const game = gameRef.current;
      const { moves, styles } = computeSelectionHighlightStyles(square, game);
      setSelectedSquare(square);
      setLegalMoves(moves);
      setHighlightStyles(styles);
      haptics.tap();
    },
    [computeSelectionHighlightStyles]
  );

  // Strictly block dragging opponent pieces or dragging when not the user's turn
  const isDraggablePiece = useCallback(
    (args: any) => {
      if (viewMoveIndex < moveHistory.length - 1) {
        return false;
      }
      if (status !== "playing" && status !== "failed") {
        return false;
      }
      if ((canPlay === false && !isPro) || isPaywallOpen) {
        return false;
      }
      if (!gameRef.current) return false;

      const game = gameRef.current;
      const rawPiece = args?.piece;
      const pieceStr = typeof rawPiece === "string" ? rawPiece : rawPiece?.pieceType || "";
      const square = args?.square;

      let pieceColor: string | null = null;
      if (pieceStr && pieceStr.length >= 1) {
        pieceColor = pieceStr[0];
      } else if (square) {
        pieceColor = game.get(square as Square)?.color || null;
      }

      return (
        pieceColor === playerColor &&
        game.turn() === playerColor &&
        (status === "playing" || status === "failed") &&
        viewMoveIndex === moveHistory.length - 1
      );
    },
    [viewMoveIndex, moveHistory.length, status, canPlay, isPro, isPaywallOpen, playerColor]
  );

  // Sync drag start with click selection: select source square & show legal move indicators
  const handlePieceDragBegin = useCallback(
    (args: any) => {
      if (viewMoveIndex < moveHistory.length - 1) {
        setViewMoveIndex(moveHistory.length - 1);
        return;
      }
      if ((status !== "playing" && status !== "failed") || !gameRef.current) return;
      if ((canPlay === false && !isPro) || isPaywallOpen) return;
      const game = gameRef.current;
      if (game.turn() !== playerColor) return;

      isPieceDragRef.current = true;

      const sourceSquare = args?.square || args?.sourceSquare;
      if (!sourceSquare) return;

      const piece = game.get(sourceSquare as Square);
      if (piece && piece.color === playerColor) {
        selectFriendlyPiece(sourceSquare);
      }
    },
    [viewMoveIndex, moveHistory.length, status, canPlay, isPro, isPaywallOpen, playerColor, selectFriendlyPiece]
  );

  // Drag and drop drop handler:
  // If dropped back onto sourceSquare, keep selection active and return false quietly
  const handlePieceDrop = useCallback(
    (...args: any[]): boolean => {
      let sourceSquare: string | undefined;
      let targetSquare: string | null = null;
      if (typeof args[0] === "string" && typeof args[1] === "string") {
        sourceSquare = args[0];
        targetSquare = args[1];
      } else if (args[0]?.sourceSquare) {
        sourceSquare = args[0].sourceSquare;
        targetSquare = args[0].targetSquare ?? null;
      }
      isPieceDragRef.current = false;
      if (!sourceSquare || !targetSquare) return false;
      if (status !== "playing" && status !== "failed") return false;
      if ((canPlay === false && !isPro) || isPaywallOpen) return false;
      if (viewMoveIndex < moveHistory.length - 1) {
        setViewMoveIndex(moveHistory.length - 1);
        return false;
      }

      // If dropped back onto sourceSquare or off board without moving to another square:
      if (!targetSquare || targetSquare === sourceSquare) {
        lastDropSameSquareTimeRef.current = Date.now();
        if (gameRef.current) {
          const piece = gameRef.current.get(sourceSquare as Square);
          if (piece && piece.color === playerColor) {
            selectFriendlyPiece(sourceSquare);
          }
        }
        return false;
      }

      // Dropping onto a different square: clear selection state and execute move
      clearSquareSelection();
      return executeUserMove(sourceSquare, targetSquare);
    },
    [
      status,
      canPlay,
      isPro,
      isPaywallOpen,
      viewMoveIndex,
      moveHistory.length,
      playerColor,
      selectFriendlyPiece,
      clearSquareSelection,
      executeUserMove,
    ]
  );

  // Click-to-move / Tap-to-move handler with instant friendly switching & opponent guards
  const handleSquareClick = useCallback(
    (...args: any[]) => {
      let square: string | undefined;
      if (typeof args[0] === "string" && args[0].length === 2) {
        square = args[0];
      } else if (args[0]?.square) {
        square = args[0].square;
      }
      if (!square) return;
      lastSquareClickTimeRef.current = { square, time: Date.now() };

      if (viewMoveIndex < moveHistory.length - 1) {
        setViewMoveIndex(moveHistory.length - 1);
        return;
      }
      if ((status !== "playing" && status !== "failed") || !gameRef.current) return;
      if ((canPlay === false && !isPro) || isPaywallOpen) return;
      const game = gameRef.current;
      if (game.turn() !== playerColor) return;

      const clickedPiece = game.get(square as Square);

      // 1. Instant Friendly Piece Switching: check friendly piece first
      if (clickedPiece && clickedPiece.color === playerColor) {
        if (selectedSquare === square) {
          // If click followed a same-square drop immediately, keep active
          if (Date.now() - lastDropSameSquareTimeRef.current < 250) {
            return;
          }
          clearSquareSelection();
        } else {
          // Immediately switch selection to the new friendly piece
          selectFriendlyPiece(square);
        }
        return;
      }

      // 2. Guard against opponent pieces or empty squares if no piece selected
      if (!selectedSquare) {
        return;
      }

      // 3. A friendly piece is already selected: check if clicked square is a legal move
      const isLegalDestination =
        legalMoves.some((m) => m.to === square) || Boolean(highlightStyles[square]);

      if (isLegalDestination) {
        const from = selectedSquare;
        clearSquareSelection();
        executeUserMove(from, square);
      } else {
        // Invalid/unreachable destination (or opponent piece that cannot be captured): deselect
        clearSquareSelection();
      }
    },
    [
      viewMoveIndex,
      moveHistory.length,
      status,
      canPlay,
      isPro,
      isPaywallOpen,
      playerColor,
      selectedSquare,
      legalMoves,
      highlightStyles,
      clearSquareSelection,
      selectFriendlyPiece,
      executeUserMove,
    ]
  );

  // Deduplicated piece click handler to eliminate click-vs-drag race conditions
  const handlePieceClick = useCallback(
    (...args: any[]) => {
      let square: string | undefined;
      if (typeof args[0] === "string" && args[0].length === 2) {
        square = args[0];
      } else if (typeof args[1] === "string" && args[1].length === 2) {
        square = args[1];
      } else if (args[0]?.square) {
        square = args[0].square;
      }
      if (!square) return;
      if (
        Date.now() - lastSquareClickTimeRef.current.time < 150 &&
        lastSquareClickTimeRef.current.square === square
      ) {
        return;
      }
      handleSquareClick(square);
    },
    [handleSquareClick]
  );

  // Right Rail Action: Bookmark Toggle
  const handleToggleBookmark = () => {
    haptics.trigger("button");
    if (!puzzle) return;
    try {
      const userKey = guestId ? `chess_reel_bookmarks_${guestId}` : "chess_reel_bookmarks";
      const saved = localStorage.getItem(userKey) || localStorage.getItem("chess_reel_bookmarks");
      let ids: string[] = saved ? JSON.parse(saved) : [];

      const puzzlesKey = guestId ? `chess_reel_saved_puzzles_${guestId}` : "chess_reel_saved_puzzles";
      const savedPuzzlesRaw = localStorage.getItem(puzzlesKey) || localStorage.getItem("chess_reel_saved_puzzles");
      let savedPuzzlesMap: Record<string, PuzzleData> = {};
      try {
        if (savedPuzzlesRaw) savedPuzzlesMap = JSON.parse(savedPuzzlesRaw);
      } catch {}

      if (ids.includes(puzzle.id)) {
        ids = ids.filter((id) => id !== puzzle.id);
        delete savedPuzzlesMap[puzzle.id];
        setIsBookmarked(false);
        showToast("Bookmark removed");
      } else {
        ids.push(puzzle.id);
        ids = Array.from(new Set(ids));
        savedPuzzlesMap[puzzle.id] = puzzle;
        setIsBookmarked(true);
        showToast("Puzzle saved to bookmarks!");
      }
      localStorage.setItem(userKey, JSON.stringify(ids));
      localStorage.setItem("chess_reel_bookmarks", JSON.stringify(ids));
      localStorage.setItem(puzzlesKey, JSON.stringify(savedPuzzlesMap));
      localStorage.setItem("chess_reel_saved_puzzles", JSON.stringify(savedPuzzlesMap));
      window.dispatchEvent(new Event("bookmarks-updated"));

      if (userId && !isGuestUserId(userId)) {
        fetch("/api/user/account", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId, savedPuzzleIds: ids }),
        }).catch(() => {});
      }
    } catch {}
  };

  // Right Rail Action: SFX Mute Toggle
  const handleToggleSFX = () => {
    haptics.trigger("button");
    const muted = sounds.toggleMute();
    setIsMuted(muted);
    showToast(muted ? "Sound Effects Muted" : "Sound Effects On");
  };

  // Community Action: Like Puzzle
  const handleToggleLike = async () => {
    haptics.trigger("button");
    if (!puzzle?.id) return;

    const nextLiked = !isLiked;
    setIsLiked(nextLiked);
    setLikesCount((prev) => (nextLiked ? prev + 1 : Math.max(0, prev - 1)));

    if (nextLiked) {
      showToast("Added to Liked Puzzles");
    }

    try {
      if (typeof window !== "undefined") {
        const saved = localStorage.getItem("chess_reel_likes");
        let ids: string[] = saved ? JSON.parse(saved) : [];
        if (nextLiked) {
          if (!ids.includes(puzzle.id)) ids.push(puzzle.id);
        } else {
          ids = ids.filter((id) => id !== puzzle.id);
        }
        localStorage.setItem("chess_reel_likes", JSON.stringify(ids));
      }

      await fetch("/api/puzzle/like", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          puzzleId: puzzle.id,
          userId: guestId || "anonymous-guest",
          action: nextLiked ? "like" : "unlike",
        }),
      });
    } catch {}
  };

  // Right Rail Action: Share
  const handleShare = async () => {
    haptics.trigger("button");
    const shareText = `Can you solve this ${puzzle?.rating ?? 1200} Elo puzzle on DoomChess? ${likesCount} players liked it!`;
    const shareUrl = typeof window !== "undefined" ? window.location.href : "";

    if (navigator.share) {
      try {
        await navigator.share({
          title: "Tactical Chess Challenge",
          text: shareText,
          url: shareUrl,
        });
        return;
      } catch {}
    }

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
      }
      showToast("Link copied to clipboard!");
    } catch {
      showToast("Link copied to clipboard!");
    }
  };

  // Right Rail Action: Flip Board Orientation
  const handleFlipBoard = () => {
    haptics.trigger("button");
    setBoardOrientation((prev) => (prev === "white" ? "black" : "white"));
  };

  // Bottom Action: Show the tactical arrow for the current step.
  // Every puzzle resolves to a concrete `{ from, to }` pair on the first click:
  // authored solution -> chess.js verbose/UCI match -> Stockfish bestmove.
  const handleTriggerHint = async () => {
    haptics.trigger("button");
    if (status !== "playing" && status !== "failed") return;
    if (isCalibration && hintsUsedThisPuzzle >= MAX_PLACEMENT_HINTS_PER_PUZZLE) {
      return;
    }

    const positionFen = gameRef.current?.fen() || puzzle?.fen || "";
    if (!positionFen) return;

    // Inside a diverged engine line the authored tail no longer applies.
    let resolvedMove = engineLineRef.current
      ? null
      : resolveExpectedMove(positionFen, allMoves[currentMoveIndex] || "");

    // Malformed/missing solution strings and engine lines fall back to the
    // engine's best move for the exact position on the board.
    if (!resolvedMove) {
      const engineBestMove = await getBestMoveFromStockfish(positionFen);
      if (engineBestMove) {
        resolvedMove = {
          from: engineBestMove.slice(0, 2),
          to: engineBestMove.slice(2, 4),
        };
      }
    }

    // Last resort: never leave the Hint action without an arrow. If the engine
    // is unavailable, surface the first legal move instead of a highlight-only
    // dead end.
    if (!resolvedMove && gameRef.current) {
      const legalMoves = gameRef.current.moves({ verbose: true });
      if (legalMoves.length > 0) {
        resolvedMove = {
          from: legalMoves[0].from,
          to: legalMoves[0].to,
        };
      }
    }

    if (!resolvedMove) return;

    const { from: fromSquare, to: toSquare } = resolvedMove;

    setHintArrow({ from: fromSquare, to: toSquare });
    setHintUsed(true);
    setHintsUsedThisPuzzle((prev) => prev + 1);
    if (puzzle) {
      puzzle.hintUsed = true;
    }
  };

  // Calculate puzzle completion steps
  const totalPlayerMoves = Math.max(
    1,
    Math.ceil((allMoves.length - (allMoves.length % 2 === 0 ? 1 : 0)) / 2)
  );
  const currentStep = Math.min(
    totalPlayerMoves,
    Math.floor((currentMoveIndex - (allMoves.length % 2 === 0 ? 1 : 0)) / 2) + 1
  );

  const themeList = puzzle?.themes
    ? puzzle.themes
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map(formatTitle)
    : [formatTitle("Tactics"), formatTitle("Middlegame")];

  // --- REELS VERTICAL SWIPE ENGINE ---
  const [dragY, setDragY] = useState<number>(0);
  const [isSwiping, setIsSwiping] = useState<boolean>(false);
  const [isExiting, setIsExiting] = useState<boolean>(false);
  const touchStartRef = useRef<{ x: number; y: number; time: number } | null>(null);
  const isPieceDragRef = useRef<boolean>(false);
  const isMouseDownRef = useRef<boolean>(false);
  const lastWheelTimeRef = useRef<number>(0);

  // Trigger next puzzle advance with smooth reel upward launch
  const triggerSwipeNext = useCallback(() => {
    haptics.trigger("button");
    dismissIdleIndicator();
    if (placementTransitionTimerRef.current) {
      clearTimeout(placementTransitionTimerRef.current);
      placementTransitionTimerRef.current = null;
    }
    if ((canPlay === false && !isPro) || isPaywallOpen) {
      setIsExiting(false);
      setDragY(0);
      setIsSwiping(false);
      setIsReviewing(true);
      onNextPuzzle();
      return;
    }
    if (isExiting) return;
    setIsExiting(true);
    setDragY(-360);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
    setTimeout(() => {
      onNextPuzzle();
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }
    }, 180);
  }, [isExiting, onNextPuzzle, canPlay, isPro, isPaywallOpen, dismissIdleIndicator]);

  useEffect(() => {
    triggerSwipeNextRef.current = triggerSwipeNext;
  }, [triggerSwipeNext]);

  // Trigger previous puzzle advance with smooth reel downward slide
  const triggerSwipePrev = useCallback(() => {
    haptics.trigger("button");
    dismissIdleIndicator();
    if (placementTransitionTimerRef.current) {
      clearTimeout(placementTransitionTimerRef.current);
      placementTransitionTimerRef.current = null;
    }
    if (!canGoPrev || !onPrevPuzzle) {
      setDragY(0);
      return;
    }
    if (isExiting) return;
    setIsExiting(true);
    setDragY(360);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
    setTimeout(() => {
      onPrevPuzzle();
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }
    }, 180);
  }, [canGoPrev, isExiting, onPrevPuzzle, dismissIdleIndicator]);

  // User drawn arrows state (synced with react-chessboard options.arrows)
  const [touchArrows, setTouchArrows] = useState<Array<{ startSquare: string; endSquare: string; color: string }>>([]);
  const touchArrowStartRef = useRef<{ square: string; x: number; y: number } | null>(null);
  const touchArrowCurrentRef = useRef<string | null>(null);

  // Clear drawn arrows and tactical hints on puzzle change or retry
  useEffect(() => {
    setTouchArrows([]);
    setHintArrow(null);
  }, [fen, puzzle?.id]);

  const handleBoardTouchStart = (e: React.TouchEvent) => {
    if (!isDesktopPointer) return;
    const target = e.target as HTMLElement | null;
    const isPiece = Boolean(target?.closest("[data-piece]") || target?.closest(".piece"));
    if (e.touches.length === 2 || (!isPiece && e.touches.length === 1)) {
      const touch = e.touches[0];
      const elem = document.elementFromPoint(touch.clientX, touch.clientY);
      const square = elem?.closest("[data-square]")?.getAttribute("data-square");
      if (square) {
        touchArrowStartRef.current = { square, x: touch.clientX, y: touch.clientY };
        touchArrowCurrentRef.current = square;
      }
    }
  };

  const handleBoardTouchMove = (e: React.TouchEvent) => {
    if (!isDesktopPointer) return;
    if (!touchArrowStartRef.current) return;
    const touch = e.touches[0];
    const elem = document.elementFromPoint(touch.clientX, touch.clientY);
    const square = elem?.closest("[data-square]")?.getAttribute("data-square");
    if (square && square !== touchArrowStartRef.current.square) {
      touchArrowCurrentRef.current = square;
    }
  };

  const handleBoardTouchEnd = () => {
    if (!isDesktopPointer) return;
    if (touchArrowStartRef.current && touchArrowCurrentRef.current) {
      const start = touchArrowStartRef.current.square;
      const end = touchArrowCurrentRef.current;
      if (start && end && start !== end) {
        setTouchArrows((prev) => {
          const exists = prev.findIndex(
            (a) => a.startSquare === start && a.endSquare === end
          );
          if (exists >= 0) {
            return prev.filter((_, idx) => idx !== exists);
          }
          return [
            ...prev,
            {
              startSquare: start,
              endSquare: end,
              color: "#c29b78",
            },
          ];
        });
      }
    }
    touchArrowStartRef.current = null;
    touchArrowCurrentRef.current = null;
  };

  // Touch handlers for mobile swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    if (isExiting) return;
    const touch = e.touches[0];
    const target = e.target as HTMLElement | null;

    // 1. Ignore if touch started on an interactive control (button, link, input, etc.)
    if (target?.closest("button, a, input, select, [role='button'], [data-interactive]")) {
      touchStartRef.current = null;
      return;
    }

    // 2. On desktop pointer devices, ignore touches inside chessboard container so mouse/drawing works undisturbed
    if (isDesktopPointer && target?.closest("[data-testid='chessboard-container']")) {
      touchStartRef.current = null;
      return;
    }

    // 3. Ignore if touch started on a chess piece while puzzle is actively being played
    if (
      (status === "playing" || status === "failed") &&
      (target?.closest("[data-piece]") ||
        target?.closest(".piece") ||
        isPieceDragRef.current)
    ) {
      touchStartRef.current = null;
      return;
    }

    touchStartRef.current = {
      x: touch.clientX,
      y: touch.clientY,
      time: Date.now(),
    };
    setIsSwiping(false);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!touchStartRef.current || isExiting) return;
    const touch = e.touches[0];
    const deltaX = touch.clientX - touchStartRef.current.x;
    const deltaY = touch.clientY - touchStartRef.current.y;

    // Only initiate vertical swipe if vertical movement clearly dominates horizontal movement
    if (Math.abs(deltaY) > Math.abs(deltaX) && Math.abs(deltaY) > 6) {
      dismissIdleIndicator();
      if (e.cancelable) {
        e.preventDefault();
      }
      setIsSwiping(true);
      if (deltaY < 0) {
        setDragY(deltaY);
      } else {
        if (canGoPrev) {
          setDragY(deltaY);
        } else {
          // If currentIndex === 0, apply subtle rubber-band resistance
          setDragY(deltaY * 0.25);
        }
      }
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current || isExiting) return;
    const touch = e.changedTouches[0];
    const deltaY = touch.clientY - touchStartRef.current.y;
    const deltaTime = Math.max(1, Date.now() - touchStartRef.current.time);
    const velocityY = deltaY / deltaTime;

    touchStartRef.current = null;
    setIsSwiping(false);

    // Swipe Up (Next Puzzle): deltaY < -50 px OR upward flick velocity
    if (deltaY < -50 || (deltaY < -20 && velocityY < -0.3)) {
      triggerSwipeNext();
      return;
    }

    // Swipe Down (Previous Puzzle): deltaY > 50 px OR downward flick velocity
    if (deltaY > 50 || (deltaY > 20 && velocityY > 0.35)) {
      if (canGoPrev) {
        triggerSwipePrev();
        return;
      } else {
        // Rubber-band snap back to 0
        setDragY(0);
        return;
      }
    }

    // Released without crossing threshold: snap crisply back to center (0)
    setDragY(0);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  };

  const handleTouchCancel = () => {
    touchStartRef.current = null;
    setIsSwiping(false);
    setDragY(0);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  };

  // Mouse Drag (for desktop & simulator preview)
  const handleMouseDown = (e: React.MouseEvent) => {
    if (isExiting) return;
    // Strictly require primary left-click for reel swipe (ignore right-click arrow drawing and middle clicks)
    if (e.button !== 0) return;

    const target = e.target as HTMLElement | null;
    if (target?.closest("button, a, input, select, [role='button'], [data-interactive]")) return;
    // On desktop pointer devices, chessboard NEVER triggers reel swipe
    if (isDesktopPointer && target?.closest("[data-testid='chessboard-container']")) return;
    if ((status === "playing" || status === "failed") && (target?.closest("[data-piece]") || target?.closest(".piece"))) return;

    isMouseDownRef.current = true;
    touchStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      time: Date.now(),
    };
  };

  useEffect(() => {
    const handleWindowMouseMove = (e: MouseEvent) => {
      if (!isMouseDownRef.current || !touchStartRef.current || isExiting) return;
      const deltaY = e.clientY - touchStartRef.current.y;
      const deltaX = e.clientX - touchStartRef.current.x;

      if (Math.abs(deltaY) > Math.abs(deltaX) && Math.abs(deltaY) > 6) {
        dismissIdleIndicator();
        setIsSwiping(true);
        if (deltaY < 0) {
          setDragY(deltaY);
        } else {
          if (canGoPrev) {
            setDragY(deltaY);
          } else {
            setDragY(deltaY * 0.25);
          }
        }
      }
    };

    const handleWindowMouseUp = (e: MouseEvent) => {
      if (!isMouseDownRef.current || !touchStartRef.current || isExiting) {
        isMouseDownRef.current = false;
        return;
      }
      isMouseDownRef.current = false;
      const deltaY = e.clientY - touchStartRef.current.y;
      const deltaTime = Math.max(1, Date.now() - touchStartRef.current.time);
      const velocityY = deltaY / deltaTime;

      touchStartRef.current = null;
      setIsSwiping(false);

      if (deltaY < -50 || (deltaY < -20 && velocityY < -0.3)) {
        triggerSwipeNext();
        return;
      }
      if (deltaY > 50 || (deltaY > 20 && velocityY > 0.35)) {
        if (canGoPrev) {
          triggerSwipePrev();
          return;
        } else {
          setDragY(0);
          return;
        }
      }
      setDragY(0);
    };

    window.addEventListener("mousemove", handleWindowMouseMove);
    window.addEventListener("mouseup", handleWindowMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleWindowMouseMove);
      window.removeEventListener("mouseup", handleWindowMouseUp);
    };
  }, [isExiting, canGoPrev, triggerSwipeNext, triggerSwipePrev, dismissIdleIndicator]);

  // Wheel / Trackpad Scroll to advance / prev
  const handleWheel = (e: React.WheelEvent) => {
    if (isExiting) return;
    const target = e.target as HTMLElement | null;
    if (isDesktopPointer && target?.closest("[data-testid='chessboard-container']")) return;
    const now = Date.now();
    if (now - lastWheelTimeRef.current < 500) return;

    if (e.deltaY > 45) {
      dismissIdleIndicator();
      lastWheelTimeRef.current = now;
      triggerSwipeNext();
    } else if (e.deltaY < -45) {
      dismissIdleIndicator();
      lastWheelTimeRef.current = now;
      if (canGoPrev) {
        triggerSwipePrev();
      } else {
        setDragY(0);
      }
    }
  };

  // Keyboard navigation shortcuts:
  // ArrowLeft / ArrowRight = Step Back / Step Forward through move history
  // ArrowDown / PageDown = Next Reel, ArrowUp / PageUp = Prev Reel
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const activeEl = document.activeElement;
      if (activeEl?.tagName === "INPUT" || activeEl?.tagName === "TEXTAREA") return;

      if (e.key === "ArrowLeft") {
        e.preventDefault();
        handleStepBack();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleStepForward();
      } else if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        triggerSwipeNext();
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        const cannotGoPrev = !canGoPrev || (currentIndex !== undefined && currentIndex === 0);
        if (!cannotGoPrev) {
          triggerSwipePrev();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleStepBack, handleStepForward, canGoPrev, currentIndex, triggerSwipeNext, triggerSwipePrev]);

  const puzzleTagline = getPuzzleTagline(puzzle, boardOrientation);

  return (
    <motion.div
      initial={{
        y: slideDirection === "prev" ? "-100%" : "100%",
        opacity: 0,
      }}
      animate={{
        y: dragY,
        opacity: isExiting ? 0 : Math.max(0.35, 1 - Math.abs(dragY) / 450),
      }}
      transition={
        isSwiping
          ? { duration: 0 }
          : { type: "spring", stiffness: 450, damping: 32 }
      }
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchCancel}
      onMouseDown={handleMouseDown}
      onWheel={handleWheel}
      className="w-full flex flex-col items-center justify-center mx-auto relative select-none touch-none overscroll-none"
      style={{
        width: "min(calc(100vw - 24px), calc(100dvh - 230px), 520px)",
        maxWidth: "min(calc(100vw - 24px), calc(100dvh - 230px), 520px)",
      }}
    >
      {/* Toast Notification Pill */}
      {toastMessage && (
        <div className="fixed top-18 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-[#22201e]/95 border border-[#c29b78]/40 text-[#c29b78] text-xs font-bold shadow-2xl backdrop-blur-md animate-in fade-in zoom-in-95 duration-150 flex items-center gap-1.5">
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Breathing space above the chessboard utility box */}
      <div className="w-full h-1 sm:h-2" />

      {/* Top Metadata Row: Time, Tagline & Controls Flush across Chessboard Width */}
      <div
        data-testid="puzzle-board-header-bar"
        className="w-full px-0 py-1 sm:py-1.5 flex items-center justify-between text-xs text-[#f5f5f5]"
      >
        {/* Time (Flush on left) */}
        <div
          data-testid="puzzle-timer-pill"
          className="flex items-center gap-1.5 text-xs font-mono font-bold tabular-nums text-[#f5f5f5] shrink-0"
          title="Current puzzle time"
        >
          <Clock className="w-3.5 h-3.5 text-[#c29b78]" />
          <span className="tabular-nums">{formatTimer(timerSeconds)}</span>
        </div>

        {/* Puzzle Tag / Tagline (Flush inside the row, dynamically scaled to available space with NO symbol) */}
        <div
          data-testid="puzzle-tagline-container"
          data-themes={themeList.join(" ")}
          className="flex-1 min-w-0 mx-2 flex items-center justify-center overflow-hidden"
        >
          <span
            className="font-bold uppercase tracking-wider text-[#c29b78] font-mono text-center truncate select-none"
            style={{
              fontSize:
                puzzleTagline.length > 32
                  ? "clamp(7.5px, 2.2vw, 9.5px)"
                  : puzzleTagline.length > 24
                  ? "clamp(8.5px, 2.6vw, 10.5px)"
                  : "clamp(9.5px, 3vw, 11.5px)",
              letterSpacing: puzzleTagline.length > 28 ? "0.02em" : "0.05em",
            }}
            title={puzzleTagline}
          >
            {puzzleTagline}
          </span>
        </div>

        {/* Audio & Flip Board Buttons (Flush on right) */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Sound Toggle */}
          <button
            onClick={handleToggleSFX}
            data-testid="toggle-sound-btn"
            aria-label="Toggle piece sound"
            title={isMuted ? "Unmute audio" : "Mute audio"}
            className={`flex items-center justify-center p-1 -m-1 text-xs transition-colors cursor-pointer hover:text-white ${
              isMuted ? "text-[#78716c]" : "text-[#c29b78]"
            }`}
          >
            {isMuted ? (
              <VolumeX strokeWidth={1.75} className="w-[18px] h-[18px]" />
            ) : (
              <Volume2 strokeWidth={1.75} className="w-[18px] h-[18px]" />
            )}
          </button>

          {/* Flip Board */}
          <button
            onClick={handleFlipBoard}
            data-testid="flip-board-btn"
            aria-label="Flip board"
            title="Flip board orientation"
            className="flex items-center justify-center p-1 -m-1 text-xs text-[#78716c] hover:text-[#f5f2eb] transition-colors cursor-pointer"
          >
            <ArrowUpDown strokeWidth={1.75} className="w-[18px] h-[18px]" />
          </button>
        </div>
      </div>

      {/* 2. The Hero Chessboard Theater (Edge-to-edge horizontal, 1:1 aspect-square) */}
      <div className="relative w-full aspect-square flex items-center justify-center my-0.5 sm:my-1 rounded-none overflow-hidden">
        <div
          data-testid="chessboard-container"
          data-fen={displayFen}
          data-in-check-square={inCheckKingSquare || undefined}
          onPointerDown={() => haptics.trigger("select")}
          onPointerUp={() => haptics.trigger("move")}
          onTouchStart={handleBoardTouchStart}
          onTouchMove={handleBoardTouchMove}
          onTouchEnd={handleBoardTouchEnd}
          onContextMenu={(e) => e.preventDefault()}
          className={`relative w-full h-full aspect-square overflow-hidden rounded-none flex flex-col justify-between transition-all duration-300 ${
            isDesktopPointer ? "touch-none" : ""
          } ${
            isShaking ? "animate-board-shake" : ""
          }`}
        >
          {/* iOS Safari Native Taptic Relay */}
          <label
            htmlFor="doomchess-taptic-switch"
            id="board-taptic-relay"
            className="hidden"
            aria-hidden="true"
          />
          {displayFen ? (
            <Chessboard
              customBoardStyle={{ borderRadius: "0px" }}
              {...({ isDraggablePiece } as any)}
              options={{
                id: "chess-reel-active-board",
                position: displayFen,
                boardOrientation: boardOrientation,
                allowDragging:
                  (status === "playing" || status === "failed") &&
                  (!isCalibration || placementFeedback === null) &&
                  (canPlay !== false || isPro) &&
                  !isPaywallOpen &&
                  viewMoveIndex === moveHistory.length - 1,
                dragActivationDistance: 6,
                canDragPiece: isDraggablePiece,
                ...({ isDraggablePiece } as any),
                onPieceClick: (args) => {
                  setTouchArrows([]);
                  try {
                    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
                      navigator.vibrate(6);
                    } else {
                      document.getElementById('board-taptic-relay')?.click();
                    }
                  } catch {}
                  handlePieceClick(args);
                },
                onPieceDrag: (args) => {
                  if (viewMoveIndex < moveHistory.length - 1) {
                    setViewMoveIndex(moveHistory.length - 1);
                    return;
                  }
                  handlePieceDragBegin(args);
                },
                onPieceDragBegin: (args: any) => {
                  if (viewMoveIndex < moveHistory.length - 1) {
                    setViewMoveIndex(moveHistory.length - 1);
                    return;
                  }
                  handlePieceDragBegin(args);
                },
                onPieceDragCancel: () => {
                  isPieceDragRef.current = false;
                },
                onPieceDrop: (args) => {
                  setTouchArrows([]);
                  return handlePieceDrop(args);
                },
                onSquareClick: (args) => {
                  setTouchArrows([]);
                  try {
                    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
                      navigator.vibrate(12);
                    } else {
                      document.getElementById('board-taptic-relay')?.click();
                    }
                  } catch {}
                  handleSquareClick(args);
                },
                squareStyles: customSquareStyles,
                animationDurationInMs: 250,
                showNotation: showCoordinates,
                darkSquareNotationStyle: {
                  color: boardTheme.light,
                  fontWeight: 700,
                },
                lightSquareNotationStyle: {
                  color: boardTheme.dark,
                  fontWeight: 700,
                },
                alphaNotationStyle: {
                  fontSize: "11px",
                  fontWeight: 700,
                  position: "absolute",
                  bottom: 1,
                  right: 3,
                  userSelect: "none",
                  lineHeight: 1,
                  opacity: 0.9,
                },
                numericNotationStyle: {
                  fontSize: "11px",
                  fontWeight: 700,
                  position: "absolute",
                  top: 2,
                  left: 3,
                  userSelect: "none",
                  lineHeight: 1,
                  opacity: 0.9,
                },
                boardStyle: { borderRadius: "0px" },
                darkSquareStyle: { backgroundColor: boardTheme.dark },
                lightSquareStyle: { backgroundColor: boardTheme.light },
                dropSquareStyle: {
                  boxShadow: "inset 0 0 1px 3px rgba(194, 155, 120, 0.9)",
                },
                allowDrawingArrows: isDesktopPointer,
                clearArrowsOnClick: true,
                clearArrowsOnPositionChange: true,
                arrows: isDesktopPointer ? touchArrows : [],
                arrowOptions: {
                  ...defaultArrowOptions,
                  color: "#c29b78",
                  colors: {
                    default: "#c29b78",
                    shift: "#3b82f6",
                    ctrl: "#10b981",
                    alt: "#ef4444",
                    meta: "#8b5cf6",
                  },
                },
              }}
            />
          ) : (
            <div className="w-full h-full bg-[#151413] flex items-center justify-center">
              <div className="w-8 h-8 border-2 border-[#c29b78] border-t-transparent rounded-full animate-spin" />
            </div>
          )}

          {hintArrow && (() => {
            const squareCenter = (square: string) => {
              const file = square.charCodeAt(0) - 97;
              const rank = Number(square[1]);
              return boardOrientation === "white"
                ? { x: file * 12.5 + 6.25, y: (8 - rank) * 12.5 + 6.25 }
                : { x: (7 - file) * 12.5 + 6.25, y: (rank - 1) * 12.5 + 6.25 };
            };

            const from = squareCenter(hintArrow.from);
            const to = squareCenter(hintArrow.to);
            const dx = to.x - from.x;
            const dy = to.y - from.y;
            const distance = Math.hypot(dx, dy);
            if (distance < 0.01) return null;

            const ux = dx / distance;
            const uy = dy / distance;
            // Trim both ends so the shaft starts inside the origin square and
            // meets the arrowhead base without poking through the tip.
            const start = {
              x: from.x + ux * 2.5,
              y: from.y + uy * 2.5,
            };
            const shaftEnd = {
              x: to.x - ux * 4.2,
              y: to.y - uy * 4.2,
            };

            // Equilateral arrowhead: tip at the destination square center.
            const angle = Math.atan2(dy, dx);
            const headLength = 5.5;
            const headHalfWidth = 6.5 / 2;
            const baseX = to.x - Math.cos(angle) * headLength;
            const baseY = to.y - Math.sin(angle) * headLength;
            const perpX = -Math.sin(angle);
            const perpY = Math.cos(angle);
            const arrowheadPoints = [
              `${to.x},${to.y}`,
              `${baseX + perpX * headHalfWidth},${baseY + perpY * headHalfWidth}`,
              `${baseX - perpX * headHalfWidth},${baseY - perpY * headHalfWidth}`,
            ].join(" ");

            return (
              <svg
                aria-hidden="true"
                data-testid="hint-arrow"
                data-from={hintArrow.from}
                data-to={hintArrow.to}
                className="pointer-events-none absolute inset-0 z-30 w-full h-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.65)]"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
              >
                <g opacity="0.72">
                  <line
                    x1={start.x}
                    y1={start.y}
                    x2={shaftEnd.x}
                    y2={shaftEnd.y}
                    stroke="#0a0908"
                    strokeWidth="3.6"
                    strokeLinecap="round"
                  />
                  <polygon
                    points={arrowheadPoints}
                    fill="#0a0908"
                    stroke="#0a0908"
                    strokeWidth="0.9"
                    strokeLinejoin="round"
                  />
                </g>
                <g opacity="0.92">
                  <line
                    x1={start.x}
                    y1={start.y}
                    x2={shaftEnd.x}
                    y2={shaftEnd.y}
                    stroke={hintPalette.arrowColor}
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />
                  <polygon
                    points={arrowheadPoints}
                    fill={hintPalette.arrowColor}
                  />
                </g>
              </svg>
            );
          })()}

          {/* Solved Celebration Hero Overlay */}
          <AnimatePresence>
            {status === "solved" && showSolvedModal && !isReviewing && !isCalibration && !isReviewMode && (
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="absolute inset-0 bg-[#12100e]/95 backdrop-blur-md flex flex-col items-center justify-center p-6 z-20"
              >
                {/* Clean Flush Outline Trophy */}
                <Trophy data-testid="solved-trophy" stroke="#c29b78" className="w-6 h-6 mb-3" strokeWidth={1.5} />
                {/* Title without Sparkle Star */}
                <div className="text-xl sm:text-2xl font-bold text-[#f5f2eb] tracking-tight uppercase mb-1 drop-shadow-md">
                  <span>Puzzle Solved!</span>
                </div>

                {/* Flush Elo Pill (No bulky background, No streak pill) */}
                <div className="flex items-center justify-center gap-2 mb-4">
                  {lastEloChange !== null && (
                    <span
                      className={`text-xs font-semibold tracking-wide ${
                        lastEloChange >= 0 ? "text-emerald-400" : "text-rose-400"
                      }`}
                    >
                      {lastEloChange >= 0 ? `+${lastEloChange}` : lastEloChange} Elo
                    </span>
                  )}
                  {combo > 1 && (
                    <span
                      data-testid="celebration-combo-badge"
                      className="text-xs font-semibold text-emerald-400/90 tracking-wide flex items-center gap-1"
                    >
                      <span>{combo}x Combo!</span>
                    </span>
                  )}
                </div>

                {/* Action buttons inside celebration */}
                <div className="w-full max-w-[240px] flex flex-col gap-2 pointer-events-auto">
                  <button
                    onClick={() => {
                      haptics.tap();
                      if ((canPlay === false && !isPro) || isPaywallOpen) {
                        setIsReviewing(true);
                        setIsExiting(false);
                        setDragY(0);
                      }
                      onNextPuzzle();
                    }}
                    className="w-full h-11 bg-[#c29b78] hover:bg-[#d4b08f] text-[#12100e] font-semibold rounded-xl shadow-lg shadow-[#c29b78]/20 flex items-center justify-center gap-2 transition-transform active:scale-95 cursor-pointer text-sm"
                  >
                    <label htmlFor="doomchess-taptic-switch" className="contents cursor-pointer">
                      <span>Next Puzzle</span>
                      {autoNextCountdown !== null && (
                        <span className="text-xs bg-[#12100e]/20 px-2 py-0.5 rounded-full font-mono">
                          {autoNextCountdown}s
                        </span>
                      )}
                      <ArrowRight className="w-4 h-4 stroke-[2]" />
                    </label>
                  </button>

                  <button
                    onClick={() => {
                      haptics.tap();
                      setIsReviewing(true);
                      setShowSolvedModal(false);
                      if (autoNextTimerRef.current) {
                        clearTimeout(autoNextTimerRef.current);
                        autoNextTimerRef.current = null;
                      }
                      setAutoNextCountdown(null);
                    }}
                    className="w-full h-9 text-xs text-[#78716c] hover:text-[#f5f2eb] hover:bg-white/[0.04] flex items-center justify-center gap-1.5 rounded-lg cursor-pointer transition-colors"
                  >
                    <label htmlFor="doomchess-taptic-switch" className="contents cursor-pointer">
                      <Eye className="w-3.5 h-3.5" />
                      <span>Review Board</span>
                    </label>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Solved Mini Badge if reviewing */}
          <AnimatePresence>
            {status === "solved" && isReviewing && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ type: "spring", stiffness: 350, damping: 25 }}
                className="absolute top-3 right-3 z-10 flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#10b981]/30 border border-[#10b981]/50 backdrop-blur-md text-[#10b981] text-xs font-bold shadow-lg"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Solved</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Red Flash Overlay across Board on Mistake */}
          <AnimatePresence>
            {isFlashingRed && (
              <motion.div
                key="incorrect-flash-overlay"
                data-testid="incorrect-flash-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="absolute inset-0 z-30 pointer-events-none bg-rose-600/25 border-2 border-rose-500 shadow-[inset_0_0_35px_rgba(244,63,94,0.45)]"
              />
            )}
          </AnimatePresence>

          {/* Floating 'Incorrect' Pill Badge */}
          <AnimatePresence>
            {!isCalibration && isFlashingRed && (
              <motion.div
                key="incorrect-badge"
                data-testid="incorrect-flash-badge"
                initial={{ scale: 0.85, opacity: 0, y: -6 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.85, opacity: 0, y: -6 }}
                transition={{ type: "spring", stiffness: 450, damping: 25 }}
                className="absolute top-3 inset-x-0 mx-auto w-fit z-40 flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-rose-600/90 border border-rose-400 backdrop-blur-md text-white text-xs font-black shadow-xl shadow-rose-950/70 pointer-events-none tracking-wide"
              >
                <AlertCircle className="w-3.5 h-3.5 text-white stroke-[2.5]" />
                <span>Incorrect</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Placement Feedback Status Banner */}
          <AnimatePresence>
            {isCalibration && placementFeedback !== null && (
              <motion.div
                key={`placement-feedback-${placementFeedback}`}
                data-testid="placement-feedback-banner"
                initial={{ scale: 0.85, opacity: 0, y: -8 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.85, opacity: 0, y: -8 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className={`absolute top-3 inset-x-0 mx-auto w-fit z-40 flex items-center gap-2 px-4 py-2 rounded-full border backdrop-blur-md text-sm font-black shadow-2xl tracking-wide select-none pointer-events-none ${
                  placementFeedback === "correct"
                    ? "bg-[#12100e]/95 border-[#10b981] text-[#10b981] shadow-emerald-950/70"
                    : "bg-[#12100e]/95 border-[#ef4444] text-[#ef4444] shadow-rose-950/70"
                }`}
              >
                {placementFeedback === "correct" ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-[#10b981] stroke-[2.5]" />
                    <span>Correct!</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4 text-[#ef4444] stroke-[2.5]" />
                    <span>Incorrect</span>
                  </>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* 7-second post-solve idle swipe indicator */}
          <AnimatePresence>
            {showIdleSwipeIndicator && (
              <motion.div
                data-testid="idle-swipe-indicator"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.25 }}
                className="absolute bottom-3 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1.5 text-xs font-medium tracking-wide text-[#f5f2eb]/80 drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)] pointer-events-none select-none"
              >
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
                  className="flex items-center justify-center"
                >
                  <ChevronUp className="w-3.5 h-3.5 text-[#c29b78]" />
                </motion.div>
                <span>Swipe up for next puzzle</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* 3. Flush Action Row & Compact Mission Subtitle */}
      <div className="w-full px-0 mt-1.5 sm:mt-2 space-y-1.5 sm:space-y-2">
        {/* Flush Action Bar (Like, Bookmark, Share | Reset, Hint, Prev, Next) */}
        <div className="w-full flex items-center justify-between">
          {/* Left: Engagement (Like, Bookmark, Share) */}
          <div className="flex items-center gap-5">
            {/* Animated Like Button */}
            <HapticButton
              onClick={handleToggleLike}
              data-testid="like-btn"
              aria-label="Like puzzle"
              title={isLiked ? "Unlike puzzle" : "Like puzzle"}
              className="flex items-center gap-1.5 p-2 -m-2 text-[#78716c] hover:text-[#f5f2eb] cursor-pointer transition-all active:scale-90"
            >
              <motion.div
                animate={isLiked ? { scale: [1, 1.4, 1] } : { scale: 1 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <Heart
                  strokeWidth={1.75}
                  className={`w-[22px] h-[22px] transition-colors ${
                    isLiked ? "fill-rose-500 text-rose-500 drop-shadow-[0_0_8px_rgba(244,63,94,0.5)]" : ""
                  }`}
                />
              </motion.div>
              <span data-testid="like-count" className="text-[15px] font-medium tabular-nums text-[#f5f2eb]">
                {formatLikes(likesCount)}
              </span>
            </HapticButton>

            {/* Save / Bookmark Button */}
            <HapticButton
              onClick={handleToggleBookmark}
              data-testid="bookmark-btn"
              aria-label="Save puzzle pattern"
              title={isBookmarked ? "Remove bookmark" : "Save puzzle"}
              className="p-2 -m-2 text-[#78716c] hover:text-[#f5f2eb] cursor-pointer transition-all active:scale-90"
            >
              <Bookmark
                strokeWidth={1.75}
                className={`w-[22px] h-[22px] transition-colors ${
                  isBookmarked ? "fill-[#c29b78] text-[#c29b78]" : ""
                }`}
              />
            </HapticButton>

            {/* Share Button */}
            <HapticButton
              onClick={handleShare}
              data-testid="share-puzzle-btn"
              aria-label="Share puzzle card"
              title="Share puzzle"
              className="p-2 -m-2 text-[#78716c] hover:text-[#f5f2eb] cursor-pointer transition-all active:scale-90"
            >
              <Share2 strokeWidth={1.75} className="w-[22px] h-[22px]" />
            </HapticButton>
          </div>

          {/* Right: Tactical Solver Controls & Navigation (Reset, Glowing Hint, Prev, Next) */}
          <div className="flex items-center gap-5">
            {/* Reset Button */}
            <HapticButton
              onClick={() => handleRetry(true)}
              data-testid="reset-puzzle-btn"
              aria-label="Reset puzzle"
              title="Reset puzzle"
              className="p-2 -m-2 text-[#78716c] hover:text-[#f5f2eb] cursor-pointer active:scale-90 transition-all"
            >
              <RotateCcw strokeWidth={1.75} className="w-[22px] h-[22px]" />
            </HapticButton>

            {/* Hint Button */}
            <HapticButton
              onClick={handleTriggerHint}
              disabled={
                (status !== "playing" && status !== "failed") ||
                (isCalibration && hintsUsedThisPuzzle >= MAX_PLACEMENT_HINTS_PER_PUZZLE)
              }
              aria-label="Hint"
              data-testid="hint-btn"
              title={
                isCalibration && hintsUsedThisPuzzle >= MAX_PLACEMENT_HINTS_PER_PUZZLE
                  ? "Placement mode: Max 1 hint per puzzle"
                  : isHintGlowing
                  ? "Need help? Click for a hint!"
                  : "Show tactical move arrow"
              }
              className={`min-w-[40px] min-h-[40px] p-2 -m-2 flex items-center justify-center transition-all relative ${
                isCalibration && hintsUsedThisPuzzle >= MAX_PLACEMENT_HINTS_PER_PUZZLE
                  ? "opacity-40 cursor-not-allowed text-stone-600"
                  : isHintGlowing
                  ? "text-[#c29b78] drop-shadow-[0_0_10px_rgba(194,155,120,0.95)] animate-pulse cursor-pointer active:scale-90"
                  : hintUsed
                  ? "text-stone-600 cursor-pointer active:scale-90"
                  : "text-[#78716c] hover:text-[#f5f2eb] cursor-pointer active:scale-90"
              }`}
            >
              {isHintGlowing && !(isCalibration && hintsUsedThisPuzzle >= MAX_PLACEMENT_HINTS_PER_PUZZLE) && (
                <span className="absolute inset-1.5 rounded-full bg-[#c29b78]/30 animate-ping pointer-events-none" />
              )}
              <div className="relative flex items-center justify-center">
                <Lightbulb
                  strokeWidth={1.75}
                  className={`w-[22px] h-[22px] transition-colors ${
                    isCalibration && hintsUsedThisPuzzle >= MAX_PLACEMENT_HINTS_PER_PUZZLE
                      ? "text-stone-600 opacity-60"
                      : isHintGlowing
                      ? "fill-[#c29b78] text-[#c29b78]"
                      : hintUsed
                      ? "text-stone-600"
                      : "fill-[#c29b78]/20"
                  }`}
                />
                {isCalibration && (
                  <span className="absolute -top-1.5 -right-2 text-[8px] leading-none font-mono font-bold bg-[#151413] text-[#c29b78] border border-[#c29b78]/50 px-1 py-[1.5px] rounded-full pointer-events-none shadow-sm z-10 whitespace-nowrap">
                    {hintsUsedThisPuzzle >= 1 ? "1/1" : "0/1"}
                  </span>
                )}
              </div>
            </HapticButton>

            {/* Previous Move Button (<) */}
            <HapticButton
              onClick={handleStepBack}
              data-testid="prev-puzzle-btn"
              aria-label="Previous move"
              title="Previous move"
              disabled={viewMoveIndex === 0}
              className={`p-2 -m-2 transition-all cursor-pointer ${
                viewMoveIndex === 0
                  ? "opacity-25 pointer-events-none text-[#78716c]"
                  : "text-[#78716c] hover:text-[#f5f2eb] active:scale-90"
              }`}
            >
              <ChevronLeft strokeWidth={1.75} className="w-[22px] h-[22px]" />
            </HapticButton>

            {/* Next Move Button (>) */}
            <HapticButton
              onClick={handleStepForward}
              data-testid="next-puzzle-btn"
              aria-label="Next move"
              title="Next move"
              disabled={viewMoveIndex >= moveHistory.length - 1}
              className={`p-2 -m-2 transition-all cursor-pointer ${
                viewMoveIndex >= moveHistory.length - 1
                  ? "opacity-25 pointer-events-none text-[#78716c]"
                  : "text-[#78716c] hover:text-[#f5f2eb] active:scale-90"
              }`}
            >
              <ChevronRight strokeWidth={1.75} className="w-[22px] h-[22px]" />
            </HapticButton>
          </div>
        </div>

        {/* Flush Subtitle: Turn status + Step counter + Rating */}
        <div
          data-testid="puzzle-status-bar"
          className="flex items-center justify-between gap-2 w-full overflow-hidden py-1 tracking-tight"
        >
          <div
            data-testid="puzzle-turn-indicator"
            className="flex items-center gap-1.5 min-w-0 overflow-x-auto no-scrollbar"
          >
            {status === "solved" ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 text-[#10b981] shrink-0 stroke-[2.25]" />
                <span className="text-xs font-semibold text-[#10b981] whitespace-nowrap shrink-0">
                  Solved
                </span>
              </>
            ) : (
              <>
                <span
                  className={`w-2.5 h-2.5 rounded-full ring-1 shadow-sm shrink-0 transition-transform ${
                    boardOrientation === "white"
                      ? "bg-white ring-neutral-400 shadow-white/30"
                      : "bg-neutral-900 ring-neutral-600 shadow-black/80"
                  }`}
                />
                <span className="text-xs font-semibold text-zinc-100 whitespace-nowrap shrink-0">
                  {playerTurnMessage}
                </span>
                <span className="text-xs text-zinc-400 whitespace-nowrap shrink-0 tabular-nums">
                  <span className="text-zinc-600 mx-1">/</span>{currentStep} of {totalPlayerMoves}
                </span>
              </>
            )}

            {isRequeued && (
              <span
                data-testid="requeued-status-tag"
                className="text-[10px] font-medium text-amber-400/90 bg-amber-500/10 border border-amber-500/20 px-1.5 py-0.5 rounded whitespace-nowrap shrink-0"
              >
                Requeued
              </span>
            )}

            {Boolean(hintUsed || puzzle?.hintUsed) && (
              <span
                data-testid="hint-used-tag"
                className="text-[10px] font-medium text-[#c29b78] bg-[#c29b78]/10 border border-[#c29b78]/25 px-1.5 py-0.5 rounded whitespace-nowrap shrink-0"
              >
                Hint: 0.5x Elo
              </span>
            )}

            {isReviewMode && (
              <span className="text-[10px] font-medium text-zinc-400 bg-zinc-500/10 border border-zinc-500/20 px-1.5 py-0.5 rounded whitespace-nowrap shrink-0">
                Review
              </span>
            )}
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <span className="text-xs font-mono font-bold text-[#c29b78] whitespace-nowrap shrink-0">
              {puzzle ? `${puzzle.rating} Elo` : "---"}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
