import type { Opening, OpeningMeta } from "./types";
import { opening as italianGame } from "./data/italian-game";
import { opening as londonSystem } from "./data/london-system";
import { opening as queensGambit } from "./data/queens-gambit";
import { opening as ruyLopez } from "./data/ruy-lopez";
import { opening as viennaGambit } from "./data/vienna-gambit";
import { opening as scotchGame } from "./data/scotch-game";
import { opening as englishOpening } from "./data/english-opening";
import { opening as catalanOpening } from "./data/catalan-opening";
import { opening as kingsGambit } from "./data/kings-gambit";
import { opening as retiOpening } from "./data/reti-opening";
import { opening as vsCaroKann } from "./data/vs-caro-kann";
import { opening as vsSicilian } from "./data/vs-sicilian";
import { opening as vsKingsIndian } from "./data/vs-kings-indian";
import { opening as vsFrench } from "./data/vs-french";
import { opening as vsSlav } from "./data/vs-slav";
import { opening as vsNimzoIndian } from "./data/vs-nimzo-indian";
import { opening as vsScandinavian } from "./data/vs-scandinavian";
import { opening as vsPirc } from "./data/vs-pirc";
import { opening as vsGrunfeld } from "./data/vs-grunfeld";
import { opening as vsPetroff } from "./data/vs-petroff";
import { opening as caroKannDefense } from "./data/caro-kann-defense";
import { opening as sicilianDefense } from "./data/sicilian-defense";
import { opening as kingsIndianDefense } from "./data/kings-indian-defense";
import { opening as frenchDefense } from "./data/french-defense";
import { opening as slavDefense } from "./data/slav-defense";
import { opening as nimzoIndianDefense } from "./data/nimzo-indian-defense";
import { opening as scandinavianDefense } from "./data/scandinavian-defense";
import { opening as pircDefense } from "./data/pirc-defense";
import { opening as grunfeldDefense } from "./data/grunfeld-defense";
import { opening as petroffDefense } from "./data/petroff-defense";
import { opening as vsLondonSystem } from "./data/vs-london-system";
import { opening as vsItalianGame } from "./data/vs-italian-game";
import { opening as vsQueensGambit } from "./data/vs-queens-gambit";
import { opening as vsRuyLopez } from "./data/vs-ruy-lopez";
import { opening as vsViennaGambit } from "./data/vs-vienna-gambit";
import { opening as vsScotchGame } from "./data/vs-scotch-game";
import { opening as vsEnglishOpening } from "./data/vs-english-opening";
import { opening as vsCatalanOpening } from "./data/vs-catalan-opening";
import { opening as vsKingsGambit } from "./data/vs-kings-gambit";
import { opening as vsRetiOpening } from "./data/vs-reti-opening";

export type { Opening, OpeningCategory, OpeningDifficulty, OpeningLine, OpeningMeta } from "./types";

export const WHITE_OPENINGS: Opening[] = [
  italianGame,
  londonSystem,
  queensGambit,
  ruyLopez,
  viennaGambit,
  scotchGame,
  englishOpening,
  catalanOpening,
  kingsGambit,
  retiOpening,
  vsCaroKann,
  vsSicilian,
  vsKingsIndian,
  vsFrench,
  vsSlav,
  vsNimzoIndian,
  vsScandinavian,
  vsPirc,
  vsGrunfeld,
  vsPetroff,
];

export const BLACK_OPENINGS: Opening[] = [
  caroKannDefense,
  sicilianDefense,
  kingsIndianDefense,
  frenchDefense,
  slavDefense,
  nimzoIndianDefense,
  scandinavianDefense,
  pircDefense,
  grunfeldDefense,
  petroffDefense,
  vsLondonSystem,
  vsItalianGame,
  vsQueensGambit,
  vsRuyLopez,
  vsViennaGambit,
  vsScotchGame,
  vsEnglishOpening,
  vsCatalanOpening,
  vsKingsGambit,
  vsRetiOpening,
];

export const OPENINGS: Opening[] = [...WHITE_OPENINGS, ...BLACK_OPENINGS];

export function getAllOpeningsMeta(): OpeningMeta[] {
  return OPENINGS.map((op) => ({
    slug: op.slug,
    name: op.name,
    eco: op.eco,
    side: op.side,
    category: op.category ?? "repertoire",
    difficulty: op.difficulty,
    description: op.description,
    isFree: op.isFree,
    lineCount: op.lines.length,
  }));
}

export function getOpeningBySlug(slug: string): Opening | undefined {
  return OPENINGS.find((o) => o.slug === slug);
}

export function getOpeningsBySide(side: "w" | "b"): Opening[] {
  return OPENINGS.filter((o) => o.side === side);
}

export function getTotalLinesCount(opening: Opening): number {
  return opening.lines.length;
}

export function isOpeningUnlocked(
  opening: Pick<Opening, "isFree">,
  isPro: boolean
): boolean {
  return isPro || opening.isFree === true;
}
