import type { Opening } from "../types";

export const opening: Opening = {
  slug: "vs-reti-opening",
  name: "vs Réti Opening",
  eco: "A09",
  side: "b",
  category: "counter",
  difficulty: "Advanced",
  isFree: false,
  description:
    "Neutralize White's hypermodern 1.Nf3 move orders with the Advance d4 push, Classical d5+c6 setups, and Reversed Sicilian play.",
  lines: [
    {
      id: "vro-advance-nc6",
      name: "Advance d4 + Nc6 Counter",
      moves: ["Nf3", "d5", "c4", "d4", "e3", "Nc6", "exd4", "Nxd4", "Nxd4", "Qxd4", "Nc3", "e5"],
      notes: {
        3: "Grab space immediately by advancing past c4.",
        11: "Lock down central space while keeping your queen active.",
      },
    },
    {
      id: "vro-advance-vs-b4",
      name: "Advance vs b4 (f6 + e5)",
      moves: ["Nf3", "d5", "c4", "d4", "b4", "f6", "e3", "e5", "c5", "a5", "Qa4+", "Bd7"],
      notes: {
        5: "Reinforce e5 solidly before White undermines your pawn chain.",
        9: "Challenge White's overextended queenside pawns immediately.",
      },
    },
    {
      id: "vro-advance-vs-g3",
      name: "Advance vs g3 Fianchetto",
      moves: ["Nf3", "d5", "c4", "d4", "g3", "Nc6", "Bg2", "e5", "O-O", "Nf6", "d3", "Be7"],
      notes: {
        7: "Build an imposing e5-d4 pawn center against White's fianchetto.",
      },
    },
    {
      id: "vro-advance-c5-bg4",
      name: "Advance c5 vs Blumenfeld",
      moves: ["Nf3", "d5", "c4", "d4", "e3", "c5", "b4", "Bg4", "exd4", "cxd4", "h3", "Bxf3"],
      notes: {
        7: "Pin the knight immediately to put pressure on White's center.",
      },
    },
    {
      id: "vro-classical-c6-bf5",
      name: "Classical d5 + c6 + Bf5",
      moves: ["Nf3", "d5", "c4", "c6", "b3", "Bf5", "Bb2", "e6", "g3", "Nf6", "Bg2", "Nbd7"],
      notes: {
        3: "Build a rock-solid Slav pyramid keeping your light-squared bishop free.",
        5: "Activate your bishop outside the pawn chain before playing ...e6.",
      },
    },
    {
      id: "vro-classical-bg4-qb6",
      name: "Classical vs Qb3 (Bg4 + Qb6)",
      moves: ["Nf3", "d5", "c4", "c6", "e3", "Bg4", "Qb3", "Qb6", "Ne5", "Bf5", "cxd5", "Qxb3"],
      notes: {
        7: "Neutralize Qb3 cleanly without weakening your queenside pawns.",
      },
    },
    {
      id: "vro-classical-vs-kia",
      name: "Solid London Structure vs KIA",
      moves: ["Nf3", "d5", "g3", "Nf6", "Bg2", "c6", "O-O", "Bf5", "d3", "e6", "Nbd2", "h6"],
      notes: {
        11: "Create a safe escape square on h7 for your active bishop.",
      },
    },
    {
      id: "vro-accepted-c5",
      name: "Accepted dxc4 + c5 Equalizer",
      moves: ["Nf3", "d5", "c4", "dxc4", "e3", "Nf6", "Bxc4", "e6", "O-O", "c5", "d4", "a6"],
      notes: {
        9: "Challenge d4 immediately for easy equality.",
      },
    },
    {
      id: "vro-accepted-na3",
      name: "Accepted vs 3.Na3 (c5 + Nc6)",
      moves: ["Nf3", "d5", "c4", "dxc4", "Na3", "c5", "Nxc4", "Nc6", "b3", "Nf6", "Bb2", "e6"],
      notes: {
        5: "Clamp down on d4 before White finishes queenside development.",
      },
    },
    {
      id: "vro-accepted-qa4",
      name: "Accepted vs Qa4+ (c6 + Bf5)",
      moves: ["Nf3", "d5", "c4", "dxc4", "Qa4+", "c6", "Qxc4", "Bf5", "g3", "Nf6", "Bg2", "e6"],
      notes: {
        7: "Develop actively and control the key b1-h7 diagonal.",
      },
    },
    {
      id: "vro-symmetrical-d5",
      name: "Symmetrical d5 Break",
      moves: ["Nf3", "Nf6", "c4", "c5", "Nc3", "Nc6", "g3", "d5", "cxd5", "Nxd5", "Bg2", "Nc7"],
      notes: {
        11: "Step back calmly to keep control of e5 and d4.",
      },
    },
    {
      id: "vro-symmetrical-fianchetto",
      name: "Symmetrical Double Fianchetto",
      moves: ["Nf3", "Nf6", "c4", "c5", "b3", "g6", "Bb2", "Bg7", "g3", "O-O", "Bg2", "Nc6"],
      notes: {
        11: "Develop harmoniously and prepare ...d5 or ...d6.",
      },
    },
    {
      id: "vro-hedgehog-bb7",
      name: "Hedgehog Setup vs g3",
      moves: ["Nf3", "Nf6", "g3", "b6", "Bg2", "Bb7", "O-O", "c5", "c4", "e6", "Nc3", "Be7"],
      notes: {
        5: "Contest the long diagonal immediately.",
      },
    },
    {
      id: "vro-reversed-sicilian-e5",
      name: "Reversed Sicilian vs c5 + KIA",
      moves: ["Nf3", "c5", "g3", "Nc6", "Bg2", "g6", "O-O", "Bg7", "d3", "d6", "e4", "e5"],
      notes: {
        11: "Clamp down on d4 and prepare ...Nge7 followed by ...O-O.",
      },
    },
    {
      id: "vro-early-bf5-e6",
      name: "Early Bf5 vs KIA",
      moves: ["Nf3", "d5", "g3", "Bf5", "Bg2", "e6", "O-O", "Nf6", "d3", "Be7", "Nbd2", "h6"],
      notes: {
        3: "Stake out the light squares early before White pushes d3.",
      },
    },
    {
      id: "vro-qgd-setup-c5",
      name: "Anti-Reti e6 + c5 Setup",
      moves: ["Nf3", "d5", "c4", "e6", "g3", "Nf6", "Bg2", "Be7", "O-O", "O-O", "b3", "c5"],
      notes: {
        11: "Challenge White's center cleanly once your king is castled.",
      },
    },
    {
      id: "vro-queens-indian-b6",
      name: "Queen's Indian Response vs b3",
      moves: ["Nf3", "Nf6", "b3", "b6", "Bb2", "Bb7", "e3", "e6", "c4", "c5", "Be2", "Be7"],
      notes: {
        5: "Neutralize White's b2 bishop immediately across the long diagonal.",
      },
    },
    {
      id: "vro-grunfeld-qb3",
      name: "Grunfeld Hybrid vs Qb3",
      moves: ["Nf3", "Nf6", "c4", "g6", "Nc3", "d5", "cxd5", "Nxd5", "Qb3", "Nb6", "d4", "Bg7"],
      notes: {
        9: "Sidestep the trade and keep pressure aimed down the d4 diagonal.",
      },
    },
  ],
};
