import type { Opening } from "../types";

export const opening: Opening = {
  slug: "caro-kann-defense",
  name: "Caro-Kann Defense",
  eco: "B10",
  side: "b",
  difficulty: "Beginner",
  isFree: true,
  description:
    "A resilient, ultra-reliable answer to 1.e4 that prepares ...d5 while keeping the light-squared bishop free.",
  lines: [
    {
      id: "advance-variation",
      name: "Advance Variation",
      moves: ["e4", "c6", "d4", "d5", "e5", "Bf5", "Nf3", "e6", "Be2", "c5", "Be3", "Nc6"],
      notes: {
        1: "Prepare ...d5 with pawn support while keeping the c8 bishop unblocked.",
        3: "Challenge White's central e4 pawn immediately.",
        5: "Slip your light-squared bishop outside the chain before playing ...e6.",
        7: "Lock in a sturdy light-square structure.",
        9: "Strike the base of White's pawn chain right away.",
        11: "Pile extra pressure onto d4 with active development.",
      },
    },
    {
      id: "classical-variation",
      name: "Classical Variation",
      moves: ["e4", "c6", "d4", "d5", "Nc3", "dxe4", "Nxe4", "Bf5", "Ng3", "Bg6", "h4", "h6", "Nf3", "Nd7"],
      notes: {
        5: "Simplify the central tension immediately.",
        7: "Develop the bishop with tempo against the e4 knight.",
        9: "Retreat safely where the bishop still controls the h7-b1 diagonal.",
        11: "Create an escape square on h7 before White traps the bishop.",
        13: "Prepare ...Ngf6 without walking into structural damage.",
      },
    },
    {
      id: "exchange-variation",
      name: "Exchange Variation",
      moves: ["e4", "c6", "d4", "d5", "exd5", "cxd5", "Bd3", "Nc6", "c3", "Nf6", "Bf4", "Bg4"],
      notes: {
        5: "Recapture symmetrically to open the c-file for your rook.",
        7: "Pressure White's d4 pawn immediately.",
        9: "Develop smoothly and prevent annoying knight jumps.",
        11: "Claim an active diagonal against White's queen and knight.",
      },
    },
    {
      id: "panov-botvinnik",
      name: "Panov-Botvinnik Attack",
      moves: ["e4", "c6", "d4", "d5", "exd5", "cxd5", "c4", "Nf6", "Nc3", "e6", "Nf3", "Bb4"],
      notes: {
        7: "Guard d5 immediately while accelerating kingside development.",
        9: "Build a flexible anchor supporting d5.",
        11: "Pin the c3 knight to weaken White's grip on d5.",
      },
    },
    {
      id: "tartakower-variation",
      name: "Tartakower Variation",
      moves: ["e4", "c6", "d4", "d5", "Nc3", "dxe4", "Nxe4", "Nf6", "Nxf6+", "exf6", "c3", "Bd6"],
      notes: {
        7: "Challenge the e4 knight immediately and keep your position active.",
        9: "Recapture toward the center to open the e-file and free both bishops.",
        11: "Point your bishop straight at White's kingside.",
      },
    },
    {
      id: "karpov-variation",
      name: "Karpov Variation",
      moves: ["e4", "c6", "d4", "d5", "Nc3", "dxe4", "Nxe4", "Nd7", "Ng5", "Ngf6", "Bd3", "e6"],
      notes: {
        7: "Prepare ...Ngf6 so you can recapture cleanly without doubled pawns.",
        9: "Develop the knight and watch for tactical sacrifices on f7.",
        11: "Blunt the d3 bishop and guard the weakened f7 square.",
      },
    },
    {
      id: "two-knights",
      name: "Two Knights Attack",
      moves: ["e4", "c6", "Nc3", "d5", "Nf3", "Bg4", "h3", "Bxf3", "Qxf3", "e6"],
      notes: {
        5: "Pin the f3 knight before closing the diagonal.",
        7: "Trade the bishop cleanly to avoid cramped play.",
        9: "Establish an unbreakable light-square center.",
      },
    },
    {
      id: "short-advance",
      name: "Short System vs Advance",
      moves: ["e4", "c6", "d4", "d5", "e5", "Bf5", "Nf3", "e6", "Be2", "Ne7", "O-O", "c5"],
      notes: {
        9: "Reroute the knight flexibly to d7 or f5.",
        11: "Challenge White's central wedge immediately.",
      },
    },
    {
      id: "fantasy-variation",
      name: "Meeting Fantasy Variation",
      moves: ["e4", "c6", "d4", "d5", "f3", "dxe4", "fxe4", "e5", "Nf3", "Bg4", "Bc4", "Nd7"],
      notes: {
        7: "Strike the weakened center immediately while White's king diagonal is open.",
        9: "Pin the f3 knight to pressure d4.",
        11: "Defend f7 firmly while completing queenside development.",
      },
    },
    {
      id: "advance-botvinnik-carls",
      name: "Advance Botvinnik-Carls (...c5)",
      moves: ["e4", "c6", "d4", "d5", "e5", "c5", "dxc5", "e6", "Be3", "Nd7", "Nf3", "Bxc5"],
      notes: {
        5: "Hit White's center immediately in French-style fashion.",
        11: "Regain the pawn actively with harmonious development.",
      },
    },
    {
      id: "advance-tal-variation",
      name: "Meeting Tal Variation (h4)",
      moves: ["e4", "c6", "d4", "d5", "e5", "Bf5", "h4", "h5", "Bd3", "Bxd3", "Qxd3", "e6"],
      notes: {
        7: "Stop h5 from trapping your bishop immediately.",
        9: "Trade off White's strong light-squared bishop cleanly.",
      },
    },
    {
      id: "advance-van-der-wiel",
      name: "Meeting 4.Nc3 vs Advance",
      moves: ["e4", "c6", "d4", "d5", "e5", "Bf5", "Nc3", "e6", "g4", "Bg6", "Nge2", "c5"],
      notes: {
        9: "Retreat safely while keeping the h7-b1 diagonal alive.",
        11: "Strike d4 right away to exploit White's kingside pawn pushes.",
      },
    },
    {
      id: "classical-bronstein-larsen",
      name: "Bronstein-Larsen Variation",
      moves: ["e4", "c6", "d4", "d5", "Nc3", "dxe4", "Nxe4", "Nf6", "Nxf6+", "gxf6", "c3", "Bf5"],
      notes: {
        9: "Accept doubled f-pawns to seize the open g-file and lively piece play.",
        11: "Activate the bishop actively toward White's queenside.",
      },
    },
    {
      id: "karpov-smyslov",
      name: "Smyslov Trap Avoidance",
      moves: ["e4", "c6", "d4", "d5", "Nc3", "dxe4", "Nxe4", "Nd7", "Ng5", "Ngf6", "Bc4", "e6", "Qe2", "Nb6"],
      notes: {
        11: "Block the deadly f7 diagonal instantly.",
        13: "Hit the c4 bishop with tempo to break White's pressure.",
      },
    },
    {
      id: "exchange-qb6-pressure",
      name: "Exchange with ...Qb6 Ideas",
      moves: ["e4", "c6", "d4", "d5", "exd5", "cxd5", "Bd3", "Nc6", "c3", "Nf6", "Bf4", "Bg4", "Qb3", "Na5"],
      notes: {
        13: "Counter White's attack on b7 by harassing the queen immediately.",
      },
    },
    {
      id: "panov-fianchetto",
      name: "Panov vs ...g6 Fianchetto",
      moves: ["e4", "c6", "d4", "d5", "exd5", "cxd5", "c4", "Nf6", "Nc3", "g6", "Qb3", "Bg7", "cxd5", "O-O"],
      notes: {
        9: "Contest d5 along the long diagonal instead of closing with ...e6.",
        13: "Castle quickly and target White's overextended d5 pawn.",
      },
    },
    {
      id: "hillbilly-attack",
      name: "Refuting Hillbilly Attack (Bc4)",
      moves: ["e4", "c6", "Bc4", "d5", "exd5", "cxd5", "Bb3", "Nf6", "d4", "Nc6", "Nf3", "Bg4"],
      notes: {
        3: "Punish the premature bishop move with immediate central tempo.",
        11: "Pin the f3 knight actively and cruise with easy development.",
      },
    },
    {
      id: "two-knights-d5-trade",
      name: "Two Knights vs ...dxe4",
      moves: ["e4", "c6", "Nc3", "d5", "Nf3", "dxe4", "Nxe4", "Bf5", "Ng3", "Bg6", "h4", "h6"],
      notes: {
        5: "Simplify the center early when White omits d4.",
        11: "Carve out an escape square on h7 right on cue.",
      },
    },
  ],
};
