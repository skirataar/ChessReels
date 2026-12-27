"use client";

import { isGuestAccount } from "@/lib/guestAccount";

export type OpeningProgressMap = Record<string, string[]>; // openingSlug -> lineId[]

const STORAGE_KEY = "doomchess_opening_progress_v1";

function dedupe(arr: string[]): string[] {
  return Array.from(new Set(arr.filter((v) => typeof v === "string" && v.length > 0)));
}

export function readLocalOpeningProgress(): OpeningProgressMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return {};
    const cleaned: OpeningProgressMap = {};
    for (const [slug, lines] of Object.entries(parsed)) {
      if (Array.isArray(lines)) {
        cleaned[slug] = dedupe(lines as string[]);
      }
    }
    return cleaned;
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
  const keys = new Set([...Object.keys(localMap), ...Object.keys(remoteMap)]);
  for (const key of keys) {
    merged[key] = dedupe([...(localMap[key] || []), ...(remoteMap[key] || [])]);
  }
  return merged;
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
    const merged = mergeOpeningProgress(local, data.progress as OpeningProgressMap);
    writeLocalOpeningProgress(merged);
    return merged;
  } catch {
    return local;
  }
}

export async function markLineMastered(
  openingSlug: string,
  lineId: string
): Promise<OpeningProgressMap> {
  const current = readLocalOpeningProgress();
  const next: OpeningProgressMap = {
    ...current,
    [openingSlug]: dedupe([...(current[openingSlug] || []), lineId]),
  };
  writeLocalOpeningProgress(next);

  const userId = getRegisteredUserId();
  if (userId) {
    try {
      await fetch("/api/openings/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, openingSlug, lineId }),
      });
    } catch {
      // Local progress is already saved; remote sync will retry next visit
    }
  }

  return next;
}
