export interface StreakData {
  currentStreak: number;
  lastSolvedDate: string | null; // Strictly YYYY-MM-DD in local timezone
  streakFreezes: number; // Integer strictly clamped between 0 and 2
  perfectWeekCounter: number; // Tracks consecutive active solve days (0 to 7) toward earning a freeze
  isFrozenState?: boolean; // True when streak is currently preserved by a freeze awaiting solve
}

export function isValidDateString(val: unknown): val is string {
  return typeof val === "string" && /^\d{4}-\d{2}-\d{2}$/.test(val);
}

export function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function addCalendarDays(dateStr: string, days: number): string {
  try {
    const [y, m, d] = dateStr.split("-").map(Number);
    if (!y || !m || !d) return dateStr;
    const date = new Date(Date.UTC(y, m - 1, d));
    date.setUTCDate(date.getUTCDate() + days);
    const ny = date.getUTCFullYear();
    const nm = String(date.getUTCMonth() + 1).padStart(2, "0");
    const nd = String(date.getUTCDate()).padStart(2, "0");
    return `${ny}-${nm}-${nd}`;
  } catch {
    return dateStr;
  }
}

export function getCalendarDaysDiff(fromDateStr: string, toDateStr: string): number {
  try {
    const [y1, m1, d1] = fromDateStr.split("-").map(Number);
    const [y2, m2, d2] = toDateStr.split("-").map(Number);
    if (!y1 || !m1 || !d1 || !y2 || !m2 || !d2) return 0;
    const utc1 = Date.UTC(y1, m1 - 1, d1);
    const utc2 = Date.UTC(y2, m2 - 1, d2);
    return Math.round((utc2 - utc1) / (1000 * 60 * 60 * 24));
  } catch {
    return 0;
  }
}

/**
 * Check Missed Days (App Load / Day Rollover)
 * Separated strictly from active solve progression.
 * - Consuming a freeze PRESERVES currentStreak at its exact existing value (never increments it).
 * - Running out of freezes drops currentStreak strictly to 0.
 */
export function resolveStreakOnLoad(data: StreakData, todayStr: string): StreakData {
  const freezes = Math.min(2, Math.max(0, data.streakFreezes || 0));
  const perfectWeek = freezes >= 2 ? 0 : Math.min(7, Math.max(0, data.perfectWeekCounter || 0));
  if (data.currentStreak === 0 || !data.lastSolvedDate) {
    return {
      currentStreak: 0,
      lastSolvedDate: data.lastSolvedDate || null,
      streakFreezes: freezes,
      perfectWeekCounter: 0,
      isFrozenState: false,
    };
  }

  const daysDiff = getCalendarDaysDiff(data.lastSolvedDate, todayStr);

  if (daysDiff <= 0) {
    return {
      ...data,
      streakFreezes: freezes,
      perfectWeekCounter: perfectWeek,
      isFrozenState: false,
    };
  }

  if (daysDiff === 1) {
    return {
      ...data,
      streakFreezes: freezes,
      perfectWeekCounter: perfectWeek,
      isFrozenState: Boolean(data.isFrozenState),
    };
  }

  if (daysDiff === 2) {
    if (freezes >= 1) {
      const nextFreezes = freezes - 1;
      return {
        currentStreak: data.currentStreak,
        lastSolvedDate: addCalendarDays(todayStr, -1),
        streakFreezes: nextFreezes,
        perfectWeekCounter: 0,
        isFrozenState: true,
      };
    }
    return {
      currentStreak: 0,
      lastSolvedDate: data.lastSolvedDate,
      streakFreezes: 0,
      perfectWeekCounter: 0,
      isFrozenState: false,
    };
  }

  if (daysDiff === 3) {
    if (freezes >= 2) {
      return {
        currentStreak: data.currentStreak,
        lastSolvedDate: addCalendarDays(todayStr, -1),
        streakFreezes: freezes - 2,
        perfectWeekCounter: 0,
        isFrozenState: true,
      };
    }
    return {
      currentStreak: 0,
      lastSolvedDate: data.lastSolvedDate,
      streakFreezes: 0,
      perfectWeekCounter: 0,
      isFrozenState: false,
    };
  }

  return {
    currentStreak: 0,
    lastSolvedDate: data.lastSolvedDate,
    streakFreezes: 0,
    perfectWeekCounter: 0,
    isFrozenState: false,
  };
}

/**
 * Active Training Completion (Puzzle Solve / Opening Lesson / Recall Run)
 * Strictly idempotent on the same calendar day (`daysDiff === 0`).
 */
export function resolveStreakOnSolve(data: StreakData, todayStr: string): StreakData {
  if (data.isFrozenState && data.currentStreak >= 1) {
    let preservedFreezes = Math.min(2, Math.max(0, data.streakFreezes || 0));
    const streak = data.currentStreak + 1;
    let perfectWeek = 0;
    if (preservedFreezes < 2) {
      perfectWeek = (data.perfectWeekCounter || 0) + 1;
      if (perfectWeek >= 7) {
        preservedFreezes = Math.min(2, preservedFreezes + 1);
        perfectWeek = 0;
      }
      if (preservedFreezes >= 2) {
        perfectWeek = 0;
      }
    }
    return {
      currentStreak: streak,
      lastSolvedDate: todayStr,
      streakFreezes: preservedFreezes,
      perfectWeekCounter: perfectWeek,
      isFrozenState: false,
    };
  }

  const current = resolveStreakOnLoad(data, todayStr);
  let freezes = current.streakFreezes;
  let streak = current.currentStreak;
  let perfectWeek = freezes >= 2 ? 0 : current.perfectWeekCounter;

  if (streak === 0 || !current.lastSolvedDate) {
    return {
      currentStreak: 1,
      lastSolvedDate: todayStr,
      streakFreezes: freezes,
      perfectWeekCounter: freezes < 2 ? 1 : 0,
      isFrozenState: false,
    };
  }

  const daysDiff = getCalendarDaysDiff(current.lastSolvedDate, todayStr);

  if (daysDiff <= 0) {
    return {
      currentStreak: Math.max(1, streak),
      lastSolvedDate: current.lastSolvedDate,
      streakFreezes: freezes,
      perfectWeekCounter: freezes >= 2 ? 0 : Math.max(1, perfectWeek),
      isFrozenState: false,
    };
  }

  if (daysDiff === 1) {
    streak += 1;
    if (freezes < 2) {
      perfectWeek += 1;
      if (perfectWeek >= 7) {
        freezes = Math.min(2, freezes + 1);
        perfectWeek = 0;
      }
      if (freezes >= 2) {
        perfectWeek = 0;
      }
    } else {
      perfectWeek = 0;
    }
    return {
      currentStreak: streak,
      lastSolvedDate: todayStr,
      streakFreezes: freezes,
      perfectWeekCounter: perfectWeek,
      isFrozenState: false,
    };
  }

  return {
    currentStreak: 1,
    lastSolvedDate: todayStr,
    streakFreezes: freezes,
    perfectWeekCounter: freezes < 2 ? 1 : 0,
    isFrozenState: false,
  };
}
