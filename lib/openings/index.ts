import type { Opening } from "./types";
import { WHITE_OPENINGS } from "./white";
import { BLACK_OPENINGS } from "./black";

export type { Opening, OpeningLine } from "./types";
export { WHITE_OPENINGS } from "./white";
export { BLACK_OPENINGS } from "./black";

export const OPENINGS: Opening[] = [...WHITE_OPENINGS, ...BLACK_OPENINGS];

export function getOpeningBySlug(slug: string): Opening | undefined {
  return OPENINGS.find((o) => o.slug === slug);
}

export function getOpeningsBySide(side: "w" | "b"): Opening[] {
  return OPENINGS.filter((o) => o.side === side);
}

export function getTotalLinesCount(opening: Opening): number {
  return opening.lines.length;
}

export function isOpeningUnlocked(opening: Opening, isPro: boolean): boolean {
  return isPro || opening.isFree === true;
}
