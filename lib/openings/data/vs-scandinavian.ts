import type { Opening } from "../types";

export const opening: Opening = {
  slug: "vs-scandinavian",
  name: "vs Scandinavian",
  eco: "B01",
  side: "w",
  category: "counter",
  difficulty: "Intermediate",
  isFree: false,
  description:
    "Punish Black's early queen sortie or gambit replies in the Scandinavian Defense with crisp development and central space.",
  lines: [
    {
      id: "vsc-qa5-mainline",
      name: "Mainline 3.Nc3 vs Qa5",
      moves: ["e4", "d5", "exd5", "Qxd5", "Nc3", "Qa5", "d4", "Nf6", "Nf3", "Bf5", "Bd2", "c6"],
      notes: {
        4: "Develop with an immediate tempo on Black's exposed queen.",
        6: "Claim the center freely while Black repositions their queen.",
        10: "Line up a discovered attack along the d2-a5 diagonal against the queen.",
      },
    },
    {
      id: "vsc-qa5-bc4",
      name: "Mainline Qa5 with Bc4",
      moves: ["e4", "d5", "exd5", "Qxd5", "Nc3", "Qa5", "d4", "c6", "Nf3", "Nf6", "Bc4", "Bf5", "Bd2"],
      notes: {
        10: "Point the light-squared bishop cleanly at f7 and prepare Ne5.",
        12: "Set up Nd5 discovered threats against Black's queen.",
      },
    },
    {
      id: "vsc-qa5-ne5",
      name: "Qa5 vs c6 (Ne5 Strike)",
      moves: ["e4", "d5", "exd5", "Qxd5", "Nc3", "Qa5", "d4", "Nf6", "Nf3", "c6", "Bc4", "Bf5", "Ne5"],
      notes: {
        12: "Leap into e5 immediately to attack f7 and seize outpost control.",
      },
    },
    {
      id: "vsc-qa5-b4-trap",
      name: "Sharp 4.b4 Wing Counter",
      moves: ["e4", "d5", "exd5", "Qxd5", "Nc3", "Qa5", "b4", "Qxb4", "Rb1", "Qd6", "Nf3", "Nf6", "Bc4"],
      notes: {
        6: "Sacrifice a flank pawn to win massive open-file tempos against Black's queen.",
        8: "Drive the queen back again while seizing the half-open b-file.",
      },
    },
    {
      id: "vsc-qd6-g3",
      name: "vs Qd6 Fianchetto",
      moves: ["e4", "d5", "exd5", "Qxd5", "Nc3", "Qd6", "d4", "Nf6", "Nf3", "a6", "g3", "Bg4", "Bg2"],
      notes: {
        10: "Prepare Bf4 with tempo against the d6 queen while fianchettoing safely.",
        12: "Aim down the long diagonal and prepare Ne5 or Bf4.",
      },
    },
    {
      id: "vsc-qd6-ne5",
      name: "vs Qd6 (Ne5 + Nc4)",
      moves: ["e4", "d5", "exd5", "Qxd5", "Nc3", "Qd6", "d4", "Nf6", "Nf3", "c6", "Ne5", "Nbd7", "Nc4"],
      notes: {
        10: "Jump into e5 right away to prepare Nc4 or Bf4 with tempo.",
        12: "Hunt Black's queen again and force another awkward retreat.",
      },
    },
    {
      id: "vsc-qd8-bg4",
      name: "vs Qd8 (h3 + Qxf3)",
      moves: ["e4", "d5", "exd5", "Qxd5", "Nc3", "Qd8", "d4", "Nf6", "Nf3", "Bg4", "h3", "Bxf3", "Qxf3"],
      notes: {
        10: "Challenge the pinning bishop at once while leading in development.",
        12: "Recapture with the queen, hitting b7 and seizing the bishop pair.",
      },
    },
    {
      id: "vsc-qd8-g6",
      name: "vs Qd8 + g6",
      moves: ["e4", "d5", "exd5", "Qxd5", "Nc3", "Qd8", "d4", "g6", "Nf3", "Bg7", "Bc4", "Nh6", "O-O"],
      notes: {
        10: "Develop actively onto c4 before Black finishes kingside coordination.",
        12: "Castle cleanly and prepare Re1 or Bf4 to pressure the center.",
      },
    },
    {
      id: "vsc-nf6-modern-mainline",
      name: "Modern Nf6 Mainline",
      moves: ["e4", "d5", "exd5", "Nf6", "d4", "Nxd5", "Nf3", "g6", "Be2", "Bg7", "O-O", "O-O", "c4"],
      notes: {
        4: "Claim the center with d4 instead of trying to cling greedily to the d5 pawn.",
        12: "Gain tempo by kicking the d5 knight and building a broad pawn center.",
      },
    },
    {
      id: "vsc-nf6-bg4",
      name: "Modern Nf6 vs Bg4",
      moves: ["e4", "d5", "exd5", "Nf6", "d4", "Nxd5", "Nf3", "Bg4", "Be2", "e6", "O-O", "Be7", "c4"],
      notes: {
        8: "Break the pin calmly before expanding with c4.",
        12: "Push the knight off d5 and claim a clean space edge.",
      },
    },
    {
      id: "vsc-nf6-c4-e5",
      name: "Modern 4.c4 vs c6 Endgame",
      moves: ["e4", "d5", "exd5", "Nf6", "d4", "Nxd5", "c4", "Nb6", "Nc3", "e5", "dxe5", "Qxd1+", "Kxd1"],
      notes: {
        6: "Drive the knight away immediately with c4.",
        10: "Stay up a clean pawn and welcome a favorable queenless middlegame.",
      },
    },
    {
      id: "vsc-nf6-bb5",
      name: "Leonhardt 3.Bb5+ System",
      moves: ["e4", "d5", "exd5", "Nf6", "Bb5+", "Bd7", "Be2", "Nxd5", "d4", "g6", "Nf3", "Bg7", "O-O"],
      notes: {
        4: "Draw Black's light-squared bishop onto d7 where it blocks the d-file.",
        6: "Preserve the bishop cleanly while Black spent a move on ...Bd7.",
      },
    },
    {
      id: "vsc-nf6-c4-c6",
      name: "Panov Hybrid 3.c4 vs c6",
      moves: ["e4", "d5", "exd5", "Nf6", "c4", "c6", "d4", "cxd5", "Nc3", "Nc6", "Bg5", "dxc4"],
      notes: {
        4: "Defend d5 with c4 so if Black plays ...c6, you get a favorable Panov-Botvinnik.",
        10: "Pin the f6 knight immediately to pressure Black's center.",
      },
    },
    {
      id: "vsc-icelandic-gambit",
      name: "Refuting the Icelandic Gambit",
      moves: ["e4", "d5", "exd5", "Nf6", "c4", "e6", "dxe6", "Bxe6", "d4", "Bb4+", "Nc3", "Ne4", "Qd3"],
      notes: {
        8: "Establish a massive central pawn duo while keeping your extra pawn.",
        12: "Defend c3 calmly and attack the centralized e4 knight at once.",
      },
    },
    {
      id: "vsc-portuguese-f3",
      name: "Refuting the Portuguese (4.f3)",
      moves: ["e4", "d5", "exd5", "Nf6", "d4", "Bg4", "f3", "Bf5", "Bb5+", "Nbd7", "c4", "e6", "dxe6"],
      notes: {
        6: "Force the bishop off the d1-h5 pin immediately while locking in space.",
        8: "Insert a disruptive check before Black settles on c6 or e6.",
      },
    },
    {
      id: "vsc-portuguese-be2",
      name: "Safe 4.Be2 vs Portuguese",
      moves: ["e4", "d5", "exd5", "Nf6", "d4", "Bg4", "Be2", "Bxe2", "Qxe2", "Qxd5", "Nf3", "Nc6", "Be3"],
      notes: {
        6: "Trade off Black's most active piece simply and safely.",
        12: "Guard d4 firmly while preparing Nc3 with tempo against Black's queen.",
      },
    },
    {
      id: "vsc-kiel-nb4",
      name: "Punishing Nb4 in the Kiel",
      moves: ["e4", "d5", "exd5", "Nf6", "d4", "Nxd5", "c4", "Nb4", "Qa4+", "N8c6", "d5", "b5", "Qxb5"],
      notes: {
        8: "Check the king and target the loose knight on b4 at the same time.",
        12: "Win material cleanly while Black's queenside collapses.",
      },
    },
    {
      id: "vsc-anti-scand-bd2",
      name: "Quick Development vs Qa5 (Bd2)",
      moves: ["e4", "d5", "exd5", "Nf6", "d4", "Qxd5", "Nc3", "Qa5", "Bd2", "c6", "Nf3", "Bf5", "Bc4"],
      notes: {
        8: "Develop with an immediate discovery threat along the d2-a5 diagonal.",
        12: "Activate the king's bishop toward f7 and castle cleanly.",
      },
    },
  ],
};
