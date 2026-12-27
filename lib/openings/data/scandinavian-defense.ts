import type { Opening } from "../types";

export const opening: Opening = {
  slug: "scandinavian-defense",
  name: "Scandinavian Defense",
  eco: "B01",
  side: "b",
  difficulty: "Beginner",
  isFree: false,
  description:
    "Immediately challenge 1.e4 with ...d5 to yank White out of main-line theory and simplify early.",
  lines: [
    {
      id: "qa5-mainline",
      name: "Mainline (...Qa5)",
      moves: ["e4", "d5", "exd5", "Qxd5", "Nc3", "Qa5", "d4", "Nf6", "Nf3", "c6", "Bc4", "Bf5"],
      notes: {
        1: "Challenge e4 straight away on move one.",
        5: "Retreat to a5 keeping a sneaky pin against the c3 knight.",
        9: "Give your queen a safe retreat path on c7.",
        11: "Slip the light-squared bishop out before closing with ...e6.",
      },
    },
    {
      id: "qd6-mainline",
      name: "Modern ...Qd6 Line",
      moves: ["e4", "d5", "exd5", "Qxd5", "Nc3", "Qd6", "d4", "Nf6", "Nf3", "a6", "g3", "Nc6"],
      notes: {
        5: "Tuck the queen on d6 to cover e5 and stay ready to support ...Bg4 or ...e5.",
        9: "Stop Nb5 harassment immediately.",
      },
    },
    {
      id: "modern-nf6",
      name: "Modern Variation (...Nf6)",
      moves: ["e4", "d5", "exd5", "Nf6", "d4", "Nxd5", "Nf3", "Bg4", "Be2", "e6", "O-O", "Be7"],
      notes: {
        3: "Delay moving the queen by recapturing smoothly with the knight.",
        7: "Develop actively and pin the f3 knight.",
        9: "Solidify the center with a balanced, Caro-Kann-like feel.",
      },
    },
    {
      id: "portuguese-gambit",
      name: "Portuguese Gambit",
      moves: ["e4", "d5", "exd5", "Nf6", "d4", "Bg4", "f3", "Bf5", "c4", "e6"],
      notes: {
        5: "Develop with tempo right away to provoke weaknesses.",
        9: "Sacrifice a pawn to blow open lines against White's uncastled king.",
      },
    },
    {
      id: "qd8-retreat",
      name: "Ultra-Solid ...Qd8",
      moves: ["e4", "d5", "exd5", "Qxd5", "Nc3", "Qd8", "d4", "Nf6", "Nf3", "Bg4", "h3", "Bxf3", "Qxf3", "c6"],
      notes: {
        5: "Choose absolute safety where the queen can never be chased again.",
        13: "Build an unbreakable fortress along the d5 and c6 squares.",
      },
    },
    {
      id: "advance-scandi",
      name: "Meeting 2.e5 Advance",
      moves: ["e4", "d5", "e5", "c5", "Nf3", "Nc6", "c3", "Bg4", "Be2", "e6"],
      notes: {
        3: "Immediately transition into a favorable French where your c8 bishop is free.",
        7: "Pin the f3 knight to pile pressure on d4.",
        9: "Complete a rock-solid central structure.",
      },
    },
    {
      id: "b4-leonhardt",
      name: "Meeting Leonhardt Gambit",
      moves: ["e4", "d5", "exd5", "Qxd5", "Nc3", "Qa5", "b4", "Qxb4", "Rb1", "Qd6"],
      notes: {
        7: "Accept the free wing pawn calmly.",
        9: "Step back safely to d6 before White traps your queen.",
      },
    },
    {
      id: "nf3-delayed",
      name: "Against 2.Nf3 Sideline",
      moves: ["e4", "d5", "Nf3", "dxe4", "Ng5", "Nf6", "Bc4", "e6", "Nc3", "Nc6"],
      notes: {
        3: "Grab the free e4 pawn immediately.",
        5: "Defend the pawn comfortably while developing.",
        7: "Shut down the f7 attack instantly.",
      },
    },
    {
      id: "qa5-bg4-line",
      name: "Mainline ...Qa5 with ...Bg4",
      moves: ["e4", "d5", "exd5", "Qxd5", "Nc3", "Qa5", "d4", "Nf6", "Nf3", "Bg4", "h3", "Bh5"],
      notes: {
        9: "Pin the f3 knight aggressively to put instant strain on d4.",
        11: "Maintain the active pin on the kingside diagonal.",
      },
    },
    {
      id: "qa5-bc4-bf5-e6",
      name: "Caro-Kann Shell (...c6, ...Bf5, ...e6)",
      moves: ["e4", "d5", "exd5", "Qxd5", "Nc3", "Qa5", "d4", "c6", "Nf3", "Bf5", "Bc4", "e6"],
      notes: {
        9: "Get your light-squared bishop out before closing the pawn chain.",
        11: "Lock down the f7 diagonal and stay super solid.",
      },
    },
    {
      id: "qd6-c6-solid",
      name: "Modern ...Qd6 Solid (...c6)",
      moves: ["e4", "d5", "exd5", "Qxd5", "Nc3", "Qd6", "d4", "Nf6", "Nf3", "c6", "Ne5", "Nbd7"],
      notes: {
        11: "Challenge White's central outpost knight immediately.",
      },
    },
    {
      id: "scandi-icelandic",
      name: "Icelandic-Palme Gambit",
      moves: ["e4", "d5", "exd5", "Nf6", "c4", "e6", "dxe6", "Bxe6", "d4", "Bb4+"],
      notes: {
        5: "Gambit a pawn to rip open lines straight toward White's king.",
        9: "Pin c3 with tempo and race ahead in development.",
      },
    },
    {
      id: "scandi-c4-response",
      name: "Meeting 3.c4 Hold Attempt",
      moves: ["e4", "d5", "exd5", "Nf6", "c4", "c6", "dxc6", "Nxc6", "Nf3", "e5"],
      notes: {
        5: "Undermine White's overextended pawn front immediately.",
        9: "Grab the full center while White's king sleeps.",
      },
    },
    {
      id: "scandi-mieses-kotroc",
      name: "Meeting 2.Nc3 Transposition",
      moves: ["e4", "d5", "Nc3", "d4", "Nce2", "e5", "Ng3", "Be6", "Nf3", "f6"],
      notes: {
        3: "Gain immediate central space with tempo against the knight.",
        9: "Fortify e5 solidly and ready ...Nc6 and ...Qd7.",
      },
    },
    {
      id: "scandi-blackmar-diemer",
      name: "Meeting Blackmar-Diemer Gambit",
      moves: ["e4", "d5", "d4", "dxe4", "Nc3", "Nf6", "f3", "exf3", "Nxf3", "Bg4"],
      notes: {
        7: "Accept the pawn cleanly and neutralize the attack through active piece play.",
        9: "Pin f3 immediately to pressure d4.",
      },
    },
    {
      id: "scandi-gubinsky-melts",
      name: "Quiet ...Qd6 vs Bd2",
      moves: ["e4", "d5", "exd5", "Qxd5", "Nc3", "Qd6", "d4", "Nf6", "Nf3", "a6", "Be2", "Bg4"],
      notes: {
        11: "Develop actively and contest the central d4 square.",
      },
    },
    {
      id: "scandi-qa5-ne5",
      name: "Meeting Early Ne5 vs ...Qa5",
      moves: ["e4", "d5", "exd5", "Qxd5", "Nc3", "Qa5", "d4", "Nf6", "Nf3", "c6", "Ne5", "Bf5"],
      notes: {
        11: "Develop the bishop smoothly and prepare ...e6 to solidify.",
      },
    },
    {
      id: "scandi-2-e5-bf5",
      name: "Advance 2.e5 with ...Bf5",
      moves: ["e4", "d5", "e5", "Bf5", "d4", "e6", "Nf3", "c5", "c3", "Nc6"],
      notes: {
        3: "Slip the bishop outside right away before playing ...e6.",
        7: "Hit White's central d4 base immediately.",
      },
    },
  ],
};
