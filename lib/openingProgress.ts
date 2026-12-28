"use client";

import { isGuestAccount } from "@/lib/guestAccount";
import { getTodayDateString } from "@/lib/streakLogic";
import { hydrateStreakFromDb, touchDailyStreakLocal } from "@/lib/useStreak";

export type OpeningStage = 0 | 1 | 2 | 3;
export type OpeningProgressMap = Record<string, Record<string, OpeningStage>>;

const LEGACY_STORAGE_KEY = "doomchess_opening_progress_v1";
const STORAGE_KEY = "doomchess_opening_progress_v2";

function clampStage(val: unknown): OpeningStage {
  const num = Number(val);
  if (!Number.isFinite(num) || num <= 0) return 0;
  if (num === 1) return 1;
  if (num === 2) return 2;
  return 3;
}

function normalizeMap(raw: unknown): OpeningProgressMap {
  if (!raw || typeof raw !== "object") return {};
  const cleaned: OpeningProgressMap = {};
  for (const [slug, entry] of Object.entries(raw as Record<string, unknown>)) {
    if (Array.isArray(entry)) {
      // Legacy v1 format: array of mastered line IDs -> stage 3
      const linesMap: Record<string, OpeningStage> = {};
      for (const lineId of entry) {
        if (typeof lineId === "string" && lineId.length > 0) {
          linesMap[lineId] = 3;
        }
      }
      cleaned[slug] = linesMap;
    } else if (entry && typeof entry === "object") {
      const linesMap: Record<string, OpeningStage> = {};
      for (const [lineId, stageVal] of Object.entries(entry as Record<string, unknown>)) {
        if (lineId.length > 0) {
          linesMap[lineId] = clampStage(stageVal);
        }
      }
      cleaned[slug] = linesMap;
    }
  }
  return cleaned;
}

export function readLocalOpeningProgress(): OpeningProgressMap {
  if (typeof window === "undefined") return {};
  try {
    const rawV2 = window.localStorage.getItem(STORAGE_KEY);
    if (rawV2) {
      return normalizeMap(JSON.parse(rawV2));
    }
    const rawV1 = window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (rawV1) {
      const migrated = normalizeMap(JSON.parse(rawV1));
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
      return migrated;
    }
    return {};
  } catch {
    return {};
  }
}

export function writeLocalOpeningProgress(map: OpeningProgressMap): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
    window.dispatchEvent(new CustomEvent("opening-progress-updated", { detail: map }));
  } catch {}
}

export function mergeOpeningProgress(
  localMap: OpeningProgressMap,
  remoteMap: OpeningProgressMap
): OpeningProgressMap {
  const merged: OpeningProgressMap = {};
  const slugs = new Set([...Object.keys(localMap), ...Object.keys(remoteMap)]);
  for (const slug of slugs) {
    const localSlug = localMap[slug] || {};
    const remoteSlug = remoteMap[slug] || {};
    const lineIds = new Set([...Object.keys(localSlug), ...Object.keys(remoteSlug)]);
    merged[slug] = {};
    for (const lineId of lineIds) {
      const a = clampStage(localSlug[lineId] ?? 0);
      const b = clampStage(remoteSlug[lineId] ?? 0);
      merged[slug][lineId] = (a > b ? a : b) as OpeningStage;
    }
  }
  return merged;
}

export function getLineStage(
  map: OpeningProgressMap,
  openingSlug: string,
  lineId: string
): OpeningStage {
  return clampStage(map[openingSlug]?.[lineId] ?? 0);
}

export function getOpeningStageSummary(
  map: OpeningProgressMap,
  openingSlug: string,
  lineIds: string[]
): { masteredCount: number; completedStages: number; totalStages: number; percent: number } {
  const totalStages = lineIds.length * 3;
  let masteredCount = 0;
  let completedStages = 0;
  for (const id of lineIds) {
    const st = getLineStage(map, openingSlug, id);
    completedStages += st;
    if (st === 3) masteredCount++;
  }
  const percent = totalStages > 0 ? Math.round((completedStages / totalStages) * 100) : 0;
  return { masteredCount, completedStages, totalStages, percent };
}

export function isOpeningFullyMastered(
  map: OpeningProgressMap,
  openingSlug: string,
  lineIds: string[]
): boolean {
  return lineIds.length > 0 && lineIds.every((id) => getLineStage(map, openingSlug, id) >= 3);
}

export function getTotalMasteredOpeningsCount(
  map: OpeningProgressMap,
  openings: Array<{ slug: string; lines: Array<{ id: string }> }>
): number {
  let total = 0;
  for (const opening of openings) {
    if (
      isOpeningFullyMastered(
        map,
        opening.slug,
        opening.lines.map((l) => l.id)
      )
    ) {
      total++;
    }
  }
  return total;
}

export function getRegisteredUserId(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem("chess_reel_account");
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.id || isGuestAccount(parsed)) return null;
    return String(parsed.id);
  } catch {
    return null;
  }
}

export async function loadAndSyncOpeningProgress(): Promise<OpeningProgressMap> {
  const local = readLocalOpeningProgress();
  const userId = getRegisteredUserId();
  if (!userId) return local;

  try {
    const res = await fetch(`/api/openings/progress?userId=${encodeURIComponent(userId)}`, {
      cache: "no-store",
    });
    if (!res.ok) return local;
    const data = await res.json();
    if (!data?.progress || typeof data.progress !== "object") return local;
    const merged = mergeOpeningProgress(local, normalizeMap(data.progress));
    writeLocalOpeningProgress(merged);
    return merged;
  } catch {
    return local;
  }
}

export async function touchOpeningDailyStreak(): Promise<void> {
  touchDailyStreakLocal();

  const userId = getRegisteredUserId();
  if (!userId) return;

  try {
    const res = await fetch("/api/streak/touch", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, today: getTodayDateString() }),
    });
    if (!res.ok) return;
    const data = await res.json();
    if (data?.streak) {
      hydrateStreakFromDb(data.streak);
    }
  } catch {
    // Local streak is already updated; DB sync will occur on next action
  }
}

export async function advanceLineStage(
  openingSlug: string,
  lineId: string,
  targetStage: OpeningStage
): Promise<OpeningProgressMap> {
  const current = readLocalOpeningProgress();
  const prevStage = getLineStage(current, openingSlug, lineId);
  const nextStage = (targetStage > prevStage ? targetStage : prevStage) as OpeningStage;

  const next: OpeningProgressMap = {
    ...current,
    [openingSlug]: {
      ...(current[openingSlug] || {}),
      [lineId]: nextStage,
    },
  };
  writeLocalOpeningProgress(next);

  // Immediately update local daily streak (once per calendar day)
  touchDailyStreakLocal();

  const userId = getRegisteredUserId();
  if (userId) {
    try {
      const res = await fetch("/api/openings/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          openingSlug,
          lineId,
          stage: nextStage,
          today: getTodayDateString(),
        }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data?.streak) {
          hydrateStreakFromDb(data.streak);
        }
      }
    } catch {
      // Local progress is already saved; remote sync will retry next visit
    }
  }

  return next;
}
