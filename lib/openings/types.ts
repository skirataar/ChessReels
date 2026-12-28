export interface OpeningLine {
  id: string;
  name: string;
  moves: string[];
  notes?: Record<number, string>;
}

export type OpeningCategory = "repertoire" | "counter";

export interface OpeningMeta {
  slug: string;
  name: string;
  eco: string;
  side: "w" | "b";
  category?: OpeningCategory;
  difficulty: "Beginner" | "Intermediate" | "Club";
  description: string;
  isFree?: boolean;
  lineCount: number;
}

export interface Opening {
  slug: string;
  name: string;
  eco: string;
  side: "w" | "b";
  category?: OpeningCategory;
  difficulty: "Beginner" | "Intermediate" | "Club";
  description: string;
  isFree?: boolean;
  lines: OpeningLine[];
}
