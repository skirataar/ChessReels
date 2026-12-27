export interface OpeningLine {
  id: string;
  name: string;
  moves: string[];
  notes?: Record<number, string>;
}

export interface OpeningMeta {
  slug: string;
  name: string;
  eco: string;
  side: "w" | "b";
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
  difficulty: "Beginner" | "Intermediate" | "Club";
  description: string;
  isFree?: boolean;
  lines: OpeningLine[];
}
