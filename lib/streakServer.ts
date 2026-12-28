import prisma, { withDbRetry } from "@/lib/prisma";
import {
  getTodayDateString,
  isValidDateString,
  resolveStreakOnSolve,
} from "@/lib/streakLogic";

export interface TouchedStreakResult {
  streak: number;
  currentStreak: number;
  bestStreak: number;
  longestStreak: number;
  lastSolvedDate: string | null;
  streakFreezes: number;
  perfectWeekCounter: number;
  isFrozenState: boolean;
}

/**
 * Idempotently updates a registered user's daily streak in PostgreSQL
 * using the exact same calendar-day rollover & freeze logic as puzzle solves.
 */
export async function touchUserDailyStreakInDb(
  userId: string,
  clientToday?: unknown
): Promise<TouchedStreakResult | null> {
  const todayStr = isValidDateString(clientToday)
    ? clientToday
    : getTodayDateString();

  const existing = await withDbRetry(() =>
    prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        streak: true,
        bestStreak: true,
        lastSolvedDate: true,
        streakFreezes: true,
        perfectWeekCounter: true,
        isFrozenState: true,
      },
    })
  );

  if (!existing) return null;

  const next = resolveStreakOnSolve(
    {
      currentStreak: existing.streak ?? 0,
      lastSolvedDate: existing.lastSolvedDate ?? null,
      streakFreezes: existing.streakFreezes ?? 0,
      perfectWeekCounter: existing.perfectWeekCounter ?? 0,
      isFrozenState: Boolean(existing.isFrozenState),
    },
    todayStr
  );

  const nextBestStreak = Math.max(existing.bestStreak ?? 0, next.currentStreak);

  const hasChanges =
    existing.streak !== next.currentStreak ||
    existing.bestStreak !== nextBestStreak ||
    existing.lastSolvedDate !== next.lastSolvedDate ||
    existing.streakFreezes !== next.streakFreezes ||
    existing.perfectWeekCounter !== next.perfectWeekCounter ||
    Boolean(existing.isFrozenState) !== Boolean(next.isFrozenState);

  if (!hasChanges) {
    return {
      streak: existing.streak,
      currentStreak: existing.streak,
      bestStreak: nextBestStreak,
      longestStreak: nextBestStreak,
      lastSolvedDate: existing.lastSolvedDate,
      streakFreezes: existing.streakFreezes,
      perfectWeekCounter: existing.perfectWeekCounter,
      isFrozenState: Boolean(existing.isFrozenState),
    };
  }

  const updated = await withDbRetry(() =>
    prisma.user.update({
      where: { id: userId },
      data: {
        streak: next.currentStreak,
        bestStreak: nextBestStreak,
        lastSolvedDate: next.lastSolvedDate,
        streakFreezes: next.streakFreezes,
        perfectWeekCounter: next.perfectWeekCounter,
        isFrozenState: Boolean(next.isFrozenState),
      },
      select: {
        streak: true,
        bestStreak: true,
        lastSolvedDate: true,
        streakFreezes: true,
        perfectWeekCounter: true,
        isFrozenState: true,
      },
    })
  );

  return {
    streak: updated.streak,
    currentStreak: updated.streak,
    bestStreak: updated.bestStreak,
    longestStreak: updated.bestStreak,
    lastSolvedDate: updated.lastSolvedDate,
    streakFreezes: updated.streakFreezes,
    perfectWeekCounter: updated.perfectWeekCounter,
    isFrozenState: Boolean(updated.isFrozenState),
  };
}
