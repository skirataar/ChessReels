import type { Opening } from "../types";

export const opening: Opening = {
  slug: "reti-opening",
  name: "Réti Opening",
  eco: "A04",
  side: "w",
  category: "repertoire",
  difficulty: "Advanced",
  isFree: false,
  description:
    "Control the center hypermodernly with 1.Nf3 and 2.c4, undermining Black's pawn front from the flanks.",
  lines: [
    {
      id: "reti-advance-nc6",
      name: "Advance Reti vs Nc6",
      moves: ["Nf3", "d5", "c4", "d4", "e3", "Nc6", "exd4", "Nxd4", "Nxd4", "Qxd4", "Nc3"],
      notes: {
        2: "Challenge Black's d5 anchor immediately from the flank.",
        4: "Undermine d4 straight away to open the center.",
        10: "Develop with tempo against Black's queen.",
      },
    },
    {
      id: "reti-advance-b4",
      name: "Advance Reti Queenside b4 Strike",
      moves: ["Nf3", "d5", "c4", "d4", "b4", "f6", "e3", "e5", "c5", "a5", "Qa4+"],
      notes: {
        4: "Grab queenside space immediately and prepare Bb2 pressure.",
        8: "Clamp down on the queenside dark squares and lock in space.",
      },
    },
    {
      id: "reti-accepted-e3",
      name: "Reti Gambit Accepted (e3 + Bxc4)",
      moves: ["Nf3", "d5", "c4", "dxc4", "e3", "Nf6", "Bxc4", "e6", "O-O", "c5", "d4"],
      notes: {
        6: "Recover the pawn smoothly with harmonious development.",
        10: "Strike the center cleanly once your king is safe.",
      },
    },
    {
      id: "reti-accepted-na3",
      name: "Reti Accepted (Na3 + Nxc4)",
      moves: ["Nf3", "d5", "c4", "dxc4", "Na3", "c5", "Nxc4", "Nc6", "b3", "Nf6", "Bb2"],
      notes: {
        4: "Route the knight smoothly to c4 while keeping e3 or g3 flexible.",
        10: "Fianchetto onto the long diagonal to control e5.",
      },
    },
    {
      id: "reti-accepted-e4",
      name: "Sharp 3.e4 vs Accepted",
      moves: ["Nf3", "d5", "c4", "dxc4", "e4", "b5", "a4", "c6", "b3", "cxb3", "axb5"],
      notes: {
        4: "Seize the e4 square boldly instead of passively taking on c4.",
        8: "Crack open Black's queenside pawn shelter immediately.",
      },
    },
    {
      id: "reti-kia-vs-e6",
      name: "King's Indian Attack Setup vs e6",
      moves: ["Nf3", "d5", "g3", "Nf6", "Bg2", "e6", "O-O", "Be7", "d3", "O-O", "Nbd2"],
      notes: {
        4: "Fianchetto the king's bishop to pressure d5 and the queenside.",
        10: "Prepare e4 central expansion cleanly.",
      },
    },
    {
      id: "reti-kia-vs-bf5",
      name: "KIA Setup vs Bf5",
      moves: ["Nf3", "d5", "g3", "c6", "Bg2", "Bf5", "O-O", "e6", "d3", "Nf6", "Nbd2"],
      notes: {
        8: "Shut out Black's bishop and prepare Qe1 + e4.",
      },
    },
    {
      id: "reti-kia-vs-c5",
      name: "KIA vs Reversed Sicilian",
      moves: ["Nf3", "c5", "g3", "Nc6", "Bg2", "g6", "O-O", "Bg7", "d3", "d6", "e4"],
      notes: {
        10: "Stake your claim in the center to launch a classic f4-g4 kingside attack.",
      },
    },
    {
      id: "reti-symmetrical-double-fianchetto",
      name: "Symmetrical Double Fianchetto",
      moves: ["Nf3", "Nf6", "c4", "c5", "b3", "g6", "Bb2", "Bg7", "g3", "O-O", "Bg2"],
      notes: {
        6: "Claim the a1-h8 diagonal early before committing central pawns.",
      },
    },
    {
      id: "reti-symmetrical-nc3",
      name: "Symmetrical English Transposition",
      moves: ["Nf3", "Nf6", "c4", "c5", "Nc3", "Nc6", "g3", "d5", "cxd5", "Nxd5", "Bg2"],
      notes: {
        10: "Press straight down the long diagonal against Black's centralized knight.",
      },
    },
    {
      id: "reti-reversed-blumenfeld",
      name: "Reversed Blumenfeld Counter",
      moves: ["Nf3", "d5", "c4", "d4", "e3", "c5", "b4", "Bg4", "exd4", "cxd4", "h3"],
      notes: {
        6: "Undermine Black's pawn chain immediately with a sharp wing push.",
        10: "Ask the bishop an immediate question before expanding.",
      },
    },
    {
      id: "reti-reversed-benoni",
      name: "Reversed Benoni Structure",
      moves: ["Nf3", "d5", "c4", "d4", "g3", "Nc6", "Bg2", "e5", "O-O", "Nf6", "d3"],
      notes: {
        10: "Halt ...e4 breaks and prepare e3 or b4 queenside counterplay.",
      },
    },
    {
      id: "reti-double-fianchetto-d5",
      name: "Classic Reti Double Fianchetto",
      moves: ["Nf3", "d5", "g3", "Nf6", "Bg2", "c6", "O-O", "Bf5", "b3", "e6", "Bb2"],
      notes: {
        10: "Complete both fianchettos smoothly with d3 and c4 ready.",
      },
    },
    {
      id: "reti-capablanca-system",
      name: "Capablanca Reti (c4 + b3)",
      moves: ["Nf3", "d5", "c4", "c6", "b3", "Bf5", "Bb2", "e6", "g3", "Nf6", "Bg2"],
      notes: {
        6: "Aim directly at the e5 square and kingside.",
      },
    },
    {
      id: "reti-new-york-qb3",
      name: "New York System (Qb3)",
      moves: ["Nf3", "d5", "c4", "c6", "e3", "Bf5", "Nc3", "e6", "Qb3", "Qb6", "d4"],
      notes: {
        8: "Pressure b7 immediately after Black commits their bishop to f5.",
        10: "Claim central space smoothly.",
      },
    },
    {
      id: "reti-slav-transposition",
      name: "Slav-Reti Transposition (a4)",
      moves: ["Nf3", "d5", "c4", "c6", "d4", "Nf6", "Nc3", "dxc4", "a4", "Bf5", "e3"],
      notes: {
        8: "Prevent ...b5 right away before recovering the c4 pawn.",
      },
    },
    {
      id: "reti-vs-kid-fianchetto",
      name: "b3 + g3 vs King's Indian",
      moves: ["Nf3", "Nf6", "g3", "g6", "b3", "Bg7", "Bb2", "O-O", "Bg2", "d6", "d4"],
      notes: {
        10: "Seize central territory cleanly after completing your double fianchetto.",
      },
    },
    {
      id: "reti-vs-dutch-lasker",
      name: "vs Dutch Defense (e4 Gambit)",
      moves: ["Nf3", "f5", "d3", "Nf6", "e4", "fxe4", "dxe4", "Nxe4", "Bd3", "Nf6", "Ng5"],
      notes: {
        4: "Blast open the center immediately against Black's flank weakening ...f5.",
        10: "Eye h7 and threaten Nxh7 followed by Bg6+.",
      },
    },
  ],
};
