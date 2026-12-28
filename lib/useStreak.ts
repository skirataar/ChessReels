"use client";

import { useSyncExternalStore, useCallback } from "react";
import { getStoredUserStats, saveUserStatsSync } from "@/lib/userStats";
import {
  type StreakData,
  getTodayDateString,
  addCalendarDays,
  getCalendarDaysDiff,
  resolveStreakOnLoad,
  resolveStreakOnSolve,
} from "@/lib/streakLogic";

export {
  type StreakData,
  getTodayDateString,
  addCalendarDays,
  getCalendarDaysDiff,
  resolveStreakOnLoad,
  resolveStreakOnSolve,
};
export const getDaysDifference = getCalendarDaysDiff;

export const DAILY_STREAK_KEY = "chess_reel_daily_streak";
export const LAST_PLAYED_DATE_KEY = "chess_reel_last_played_date";
export const STREAK_DATA_KEY = "chess_reel_streak_data";
export const TOTAL_SOLVED_KEY = "chess_reel_total_solved";
export const TOTAL_FAILED_KEY = "chess_reel_total_failed";
export const SOLVE_COMBO_KEY = "chess_reel_solve_combo";
export const BEST_COMBO_KEY = "chess_reel_best_combo";

// Pure streak helpers re-exported from @/lib/streakLogic above.

export interface StreakStats {
  dailyStreak: number;
  streakFreezes: number;
  perfectWeekCounter: number;
  combo: number;
  bestCombo: number;
  lastPlayedDate: string | null;
  totalSolved: number;
  totalFailed: number;
  isFrozenState: boolean;
  hasSolvedToday: boolean;
}

const SERVER_SNAPSHOT: StreakStats = {
  dailyStreak: 0,
  streakFreezes: 2,
  perfectWeekCounter: 0,
  combo: 0,
  bestCombo: 0,
  lastPlayedDate: null,
  totalSolved: 0,
  totalFailed: 0,
  isFrozenState: false,
  hasSolvedToday: false,
};

let cachedSnapshot: StreakStats = SERVER_SNAPSHOT;

function getSnapshot(): StreakStats {
  if (typeof window === "undefined") return SERVER_SNAPSHOT;

  try {
    const today = getTodayDateString();
    const userStats = getStoredUserStats();

    const streakData: StreakData = {
      currentStreak: userStats.currentStreak,
      lastSolvedDate: userStats.lastSolvedDate,
      streakFreezes: userStats.streakFreezes,
      perfectWeekCounter: userStats.perfectWeekCounter,
      isFrozenState: userStats.isFrozenState,
    };

    // Resolve active state on load
    const effectiveStreakData = resolveStreakOnLoad(streakData, today);

    // Persist if state changed on load (e.g. freeze consumed or streak lapsed)
    if (
      effectiveStreakData.currentStreak !== userStats.currentStreak ||
      effectiveStreakData.lastSolvedDate !== userStats.lastSolvedDate ||
      effectiveStreakData.isFrozenState !== userStats.isFrozenState ||
      effectiveStreakData.streakFreezes !== userStats.streakFreezes
    ) {
      saveUserStatsSync({
        currentStreak: effectiveStreakData.currentStreak,
        lastSolvedDate: effectiveStreakData.lastSolvedDate,
        streakFreezes: effectiveStreakData.streakFreezes,
        perfectWeekCounter: effectiveStreakData.perfectWeekCounter,
        isFrozenState: effectiveStreakData.isFrozenState,
      });
    }

    const rawCombo = userStats.comboCount;
    const rawBestCombo = parseInt(
      window.localStorage.getItem(BEST_COMBO_KEY) || "0",
      10
    );
    const totalSolved = parseInt(
      window.localStorage.getItem(TOTAL_SOLVED_KEY) || "0",
      10
    );
    const totalFailed = parseInt(
      window.localStorage.getItem(TOTAL_FAILED_KEY) || "0",
      10
    );

    const hasSolvedToday =
      effectiveStreakData.lastSolvedDate === today &&
      effectiveStreakData.currentStreak > 0 &&
      !effectiveStreakData.isFrozenState;

    if (
      cachedSnapshot.dailyStreak !== effectiveStreakData.currentStreak ||
      cachedSnapshot.streakFreezes !== effectiveStreakData.streakFreezes ||
      cachedSnapshot.perfectWeekCounter !== effectiveStreakData.perfectWeekCounter ||
      cachedSnapshot.combo !== rawCombo ||
      cachedSnapshot.bestCombo !== rawBestCombo ||
      cachedSnapshot.lastPlayedDate !== effectiveStreakData.lastSolvedDate ||
      cachedSnapshot.totalSolved !== totalSolved ||
      cachedSnapshot.totalFailed !== totalFailed ||
      cachedSnapshot.isFrozenState !== Boolean(effectiveStreakData.isFrozenState) ||
      cachedSnapshot.hasSolvedToday !== hasSolvedToday
    ) {
      cachedSnapshot = {
        dailyStreak: effectiveStreakData.currentStreak,
        streakFreezes: effectiveStreakData.streakFreezes,
        perfectWeekCounter: effectiveStreakData.perfectWeekCounter,
        combo: rawCombo,
        bestCombo: rawBestCombo,
        lastPlayedDate: effectiveStreakData.lastSolvedDate,
        totalSolved,
        totalFailed,
        isFrozenState: Boolean(effectiveStreakData.isFrozenState),
        hasSolvedToday,
      };
    }

    return cachedSnapshot;
  } catch {
    return SERVER_SNAPSHOT;
  }
}

function getServerSnapshot(): StreakStats {
  return SERVER_SNAPSHOT;
}

type Listener = () => void;
const listeners = new Set<Listener>();

function notifyListeners() {
  listeners.forEach((listener) => listener());
}

function subscribe(callback: Listener) {
  listeners.add(callback);
  if (typeof window !== "undefined") {
    window.addEventListener("storage", callback);
    window.addEventListener("chessreels-user-stats-updated", callback);
  }
  return () => {
    listeners.delete(callback);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", callback);
      window.removeEventListener("chessreels-user-stats-updated", callback);
    }
  };
}

/**
 * Hydrates streak progression directly from PostgreSQL DB into localStorage and notifies all subscribers.
 */
export function hydrateStreakFromDb(dbData: {
  streak?: number;
  lastSolvedDate?: string | null;
  streakFreezes?: number;
  perfectWeekCounter?: number;
  isFrozenState?: boolean;
}): StreakData {
  const currentStreak = typeof dbData.streak === "number" ? Math.max(0, dbData.streak) : 0;
  const lastSolvedDate = dbData.lastSolvedDate || null;
  const streakFreezes = Math.min(
    2,
    Math.max(0, typeof dbData.streakFreezes === "number" ? dbData.streakFreezes : 0)
  );
  const perfectWeekCounter =
    streakFreezes >= 2
      ? 0
      : Math.min(
          7,
          Math.max(0, typeof dbData.perfectWeekCounter === "number" ? dbData.perfectWeekCounter : 0)
        );
  const isFrozenState = Boolean(dbData.isFrozenState);

  const data: StreakData = {
    currentStreak,
    lastSolvedDate,
    streakFreezes,
    perfectWeekCounter,
    isFrozenState,
  };

  if (typeof window !== "undefined") {
    saveUserStatsSync({
      currentStreak,
      lastSolvedDate,
      streakFreezes,
      perfectWeekCounter,
      isFrozenState,
    });
    notifyListeners();
  }

  return data;
}

/**
 * Idempotently advances today's daily streak in localStorage (used by Openings & Recall Runs).
 * Uses the exact same `resolveStreakOnSolve` + `saveUserStatsSync` source of truth.
 */
export function touchDailyStreakLocal(): StreakData {
  if (typeof window === "undefined") {
    return {
      currentStreak: 0,
      lastSolvedDate: null,
      streakFreezes: 0,
      perfectWeekCounter: 0,
      isFrozenState: false,
    };
  }

  const today = getTodayDateString();
  const stored = getStoredUserStats();
  const next = resolveStreakOnSolve(
    {
      currentStreak: stored.currentStreak,
      lastSolvedDate: stored.lastSolvedDate,
      streakFreezes: stored.streakFreezes,
      perfectWeekCounter: stored.perfectWeekCounter,
      isFrozenState: stored.isFrozenState,
    },
    today
  );

  saveUserStatsSync({
    currentStreak: next.currentStreak,
    lastSolvedDate: next.lastSolvedDate,
    streakFreezes: next.streakFreezes,
    perfectWeekCounter: next.perfectWeekCounter,
    isFrozenState: next.isFrozenState,
  });
  notifyListeners();

  return next;
}

export function resetStreakStats() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(DAILY_STREAK_KEY);
    window.localStorage.removeItem(LAST_PLAYED_DATE_KEY);
    window.localStorage.removeItem(TOTAL_SOLVED_KEY);
    window.localStorage.removeItem(TOTAL_FAILED_KEY);
    window.localStorage.removeItem(SOLVE_COMBO_KEY);
    window.localStorage.removeItem(BEST_COMBO_KEY);
    window.localStorage.removeItem(STREAK_DATA_KEY);
    cachedSnapshot = SERVER_SNAPSHOT;
    notifyListeners();
  } catch {}
}

export function useStreak() {
  const stats = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  // Record a puzzle result: updates daily streak, combo streak, and totals
  const recordPuzzlePlay = useCallback((result?: "win" | "loss") => {
    if (typeof window === "undefined") return;

    try {
      const today = getTodayDateString();
      const storedStreakDataRaw = window.localStorage.getItem(STREAK_DATA_KEY);
      const rawLegacyLastDate = window.localStorage.getItem(LAST_PLAYED_DATE_KEY);
      const rawLegacyStreak = parseInt(
        window.localStorage.getItem(DAILY_STREAK_KEY) || "0",
        10
      );

      let currentStreakData: StreakData;
      if (storedStreakDataRaw) {
        try {
          const parsed = JSON.parse(storedStreakDataRaw);
          const freezes =
            typeof parsed.streakFreezes === "number"
              ? Math.min(2, Math.max(0, parsed.streakFreezes))
              : 0;
          currentStreakData = {
            currentStreak: typeof parsed.currentStreak === "number" ? parsed.currentStreak : 0,
            lastSolvedDate: parsed.lastSolvedDate || null,
            streakFreezes: freezes,
            perfectWeekCounter:
              freezes >= 2
                ? 0
                : Math.min(7, Math.max(0, parsed.perfectWeekCounter || 0)),
            isFrozenState: Boolean(parsed.isFrozenState),
          };
        } catch {
          currentStreakData = {
            currentStreak: rawLegacyStreak,
            lastSolvedDate: rawLegacyLastDate,
            streakFreezes: 0,
            perfectWeekCounter: 0,
            isFrozenState: false,
          };
        }
      } else {
        currentStreakData = {
          currentStreak: rawLegacyStreak,
          lastSolvedDate: rawLegacyLastDate,
          streakFreezes: 0,
          perfectWeekCounter: 0,
          isFrozenState: false,
        };
      }

      let nextStreakData = currentStreakData;

      // Only win / correct solves advance or consume freezes for daily streak
      if (result === "win" || result === undefined) {
        nextStreakData = resolveStreakOnSolve(currentStreakData, today);
        saveUserStatsSync({
          currentStreak: nextStreakData.currentStreak,
          lastSolvedDate: nextStreakData.lastSolvedDate,
          streakFreezes: nextStreakData.streakFreezes,
          perfectWeekCounter: nextStreakData.perfectWeekCounter,
          isFrozenState: nextStreakData.isFrozenState,
        });
      }

      // Update solve combo (consecutive correct answers in a row)
      const storedCombo = parseInt(
        window.localStorage.getItem(SOLVE_COMBO_KEY) || "0",
        10
      );
      const storedBestCombo = parseInt(
        window.localStorage.getItem(BEST_COMBO_KEY) || "0",
        10
      );

      let nextCombo = storedCombo;
      let nextBestCombo = storedBestCombo;

      if (result === "win") {
        nextCombo = storedCombo + 1;
        nextBestCombo = Math.max(storedBestCombo, nextCombo);
      } else if (result === "loss") {
        nextCombo = 0;
      }

      window.localStorage.setItem(SOLVE_COMBO_KEY, String(nextCombo));
      window.localStorage.setItem(BEST_COMBO_KEY, String(nextBestCombo));

      // Update totals
      if (result === "win") {
        const solved =
          parseInt(
            window.localStorage.getItem(TOTAL_SOLVED_KEY) || "0",
            10
          ) + 1;
        window.localStorage.setItem(TOTAL_SOLVED_KEY, String(solved));
      } else if (result === "loss") {
        const failed =
          parseInt(
            window.localStorage.getItem(TOTAL_FAILED_KEY) || "0",
            10
          ) + 1;
        window.localStorage.setItem(TOTAL_FAILED_KEY, String(failed));
      }

      notifyListeners();
    } catch (err) {
      console.error("Failed to record puzzle play:", err);
    }
  }, []);

  return {
    dailyStreak: stats.dailyStreak,
    streakFreezes: stats.streakFreezes,
    perfectWeekCounter: stats.perfectWeekCounter,
    isFrozenState: stats.isFrozenState,
    hasSolvedToday: stats.hasSolvedToday,
    combo: stats.combo,
    bestCombo: stats.bestCombo,
    totalSolved: stats.totalSolved,
    totalFailed: stats.totalFailed,
    lastPlayedDate: stats.lastPlayedDate,
    recordPuzzlePlay,
    refreshStats: notifyListeners,
  };
}
