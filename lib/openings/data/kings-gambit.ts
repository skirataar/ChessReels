import type { Opening } from "../types";

export const opening: Opening = {
  slug: "kings-gambit",
  name: "King's Gambit",
  eco: "C30",
  side: "w",
  category: "repertoire",
  difficulty: "Advanced",
  isFree: false,
  description:
    "Unleash relentless kingside pressure with open f-files, rapid piece sacrifices, and classical romantic attacks.",
  lines: [
    {
      id: "kg-knight-gambit-g5",
      name: "King's Knight Gambit vs g5",
      moves: ["e4", "e5", "f4", "exf4", "Nf3", "g5", "h4", "g4", "Ne5", "Nf6", "Bc4", "d5", "exd5"],
      notes: {
        2: "Offer the f-pawn immediately to open the f-file and clear a broad center.",
        6: "Undermine Black's kingside pawn chain right away.",
        10: "Target f7 directly while threatening to win the d5 break.",
      },
    },
    {
      id: "kg-kieseritzky-mainline",
      name: "Kieseritzky Mainline (d4 + Nd3)",
      moves: ["e4", "e5", "f4", "exf4", "Nf3", "g5", "h4", "g4", "Ne5", "Nf6", "d4", "d6", "Nd3", "Nxe4", "Bxf4"],
      notes: {
        8: "Claim a commanding outpost on e5.",
        10: "Grab central space before tucking the knight back to d3.",
        14: "Recover the gambit pawn cleanly with active piece play.",
      },
    },
    {
      id: "kg-muzio-gambit",
      name: "Muzio Gambit Sacrifice",
      moves: ["e4", "e5", "f4", "exf4", "Nf3", "g5", "Bc4", "g4", "O-O", "gxf3", "Qxf3", "Qf6", "e5"],
      notes: {
        8: "Sacrifice the f3 knight boldly for a blazing attack down the f-file.",
        10: "Maintain battery pressure straight onto f7 and f4.",
        12: "Rip open central lines while Black's queen is overloaded.",
      },
    },
    {
      id: "kg-polerio-muzio",
      name: "Muzio Attack vs Qe7",
      moves: ["e4", "e5", "f4", "exf4", "Nf3", "g5", "Bc4", "g4", "O-O", "gxf3", "Qxf3", "Qe7", "d4", "Nc6"],
      notes: {
        12: "Claim the full center and prepare Bxf4 with decisive lead in development.",
      },
    },
    {
      id: "kg-allgaier-gambit",
      name: "Allgaier Knight Sacrifice",
      moves: ["e4", "e5", "f4", "exf4", "Nf3", "g5", "h4", "g4", "Ng5", "h6", "Nxf7", "Kxf7", "d4", "d5", "Bxf4"],
      notes: {
        10: "Drag Black's king out into the open center immediately.",
        14: "Develop with tempo and pile pressure onto the exposed monarch.",
      },
    },
    {
      id: "kg-vs-fischer-defense",
      name: "vs Fischer Defense (d4 + h4)",
      moves: ["e4", "e5", "f4", "exf4", "Nf3", "d6", "d4", "g5", "h4", "g4", "Ng1", "Nf6", "Nc3"],
      notes: {
        6: "Establish an ideal two-pawn center first.",
        12: "Develop calmly and prepare Bxf4 or Nge2 to recapture f4 cleanly.",
      },
    },
    {
      id: "kg-vs-becker-defense",
      name: "vs Becker Defense (b3 + Bb2)",
      moves: ["e4", "e5", "f4", "exf4", "Nf3", "h6", "b3", "d5", "exd5", "Nf6", "Bb2", "Nxd5"],
      notes: {
        6: "Fianchetto the dark-squared bishop onto the long diagonal toward Black's king.",
      },
    },
    {
      id: "kg-vs-cunningham",
      name: "vs Cunningham Defense (Bc4 + Kf1)",
      moves: ["e4", "e5", "f4", "exf4", "Nf3", "Be7", "Bc4", "Bh4+", "Kf1", "d6", "d4", "Bg4", "Bxf4"],
      notes: {
        8: "Step safely to f1 so you can kick the bishop later with Nxh4 or g3.",
        12: "Regain your gambit pawn cleanly with strong central dominance.",
      },
    },
    {
      id: "kg-quaade-gambit",
      name: "Quaade Gambit (Nc3)",
      moves: ["e4", "e5", "f4", "exf4", "Nf3", "g5", "Nc3", "g4", "Ne5", "Qh4+", "g3", "fxg3", "Qxg4"],
      notes: {
        6: "Develop rapidly while preparing Nd5 or d4 tricks.",
        12: "Neutralize the check cleanly while keeping active piece coordination.",
      },
    },
    {
      id: "kg-rosentreter-gambit",
      name: "Rosentreter Gambit (d4)",
      moves: ["e4", "e5", "f4", "exf4", "Nf3", "g5", "d4", "g4", "Ne5", "Qh4+", "g3", "fxg3", "Qxg4"],
      notes: {
        6: "Open the c1-h6 diagonal immediately so Bxf4 threatens at once.",
      },
    },
    {
      id: "kg-bishops-gambit-nf6",
      name: "Bishop's Gambit vs Nf6",
      moves: ["e4", "e5", "f4", "exf4", "Bc4", "Nf6", "Nc3", "c6", "d4", "d5", "exd5", "cxd5", "Bb5+"],
      notes: {
        4: "Invite ...Qh4+ so you can play Kf1 and kick the queen with tempo.",
        12: "Check the king and prepare Nf3 followed by Bxf4.",
      },
    },
    {
      id: "kg-bishops-gambit-qh4",
      name: "Bishop's Gambit vs Qh4+",
      moves: ["e4", "e5", "f4", "exf4", "Bc4", "Qh4+", "Kf1", "d6", "Nf3", "Qh6", "d4", "Nc6"],
      notes: {
        8: "Develop with gain of time against Black's stranded queen.",
        10: "Seize the center while preparing Bxf4 or Nc3.",
      },
    },
    {
      id: "kg-declined-classical-bc5",
      name: "Declined vs Classical Bc5",
      moves: ["e4", "e5", "f4", "Bc5", "Nf3", "d6", "Nc3", "Nf6", "Bc4", "Nc6", "d3", "Bg4"],
      notes: {
        8: "Pinpoint f7 cleanly and keep the tension on f4.",
      },
    },
    {
      id: "kg-declined-d6",
      name: "Declined vs Solid d6",
      moves: ["e4", "e5", "f4", "d6", "Nf3", "Nc6", "Bc4", "Bg4", "O-O", "Nf6", "Nc3", "Be7"],
      notes: {
        8: "Castle swiftly to activate your rook down the half-open f-file.",
      },
    },
    {
      id: "kg-falkbeer-accepted",
      name: "vs Falkbeer Countergambit (d3)",
      moves: ["e4", "e5", "f4", "d5", "exd5", "e4", "d3", "Nf6", "dxe4", "Nxe4", "Nf3", "Bc5"],
      notes: {
        6: "Strike straight at Black's overextended e4 spearhead.",
        8: "Simplify the center cleanly while staying up a healthy pawn.",
      },
    },
    {
      id: "kg-falkbeer-exf4",
      name: "Falkbeer Modern (exf4)",
      moves: ["e4", "e5", "f4", "d5", "exd5", "exf4", "Nf3", "Nf6", "Bc4", "Nxd5", "O-O", "Be7"],
      notes: {
        8: "Eye f7 and keep your central pawn majority ready to roll.",
        10: "Castle fast to threaten Re1+ down the open e-file.",
      },
    },
    {
      id: "kg-modern-qxd5",
      name: "vs Modern Nimzowitsch Qxd5",
      moves: ["e4", "e5", "f4", "d5", "exd5", "Qxd5", "Nc3", "Qe6", "Nf3", "exf4+", "Kf2", "Qb6+", "d4"],
      notes: {
        6: "Develop with tempo against Black's exposed queen.",
        12: "Claim the center with tempo and threaten Bb5+ plus Re1.",
      },
    },
    {
      id: "kg-abbazia-e5",
      name: "vs Abbazia Defense (e5 + Bc4)",
      moves: ["e4", "e5", "f4", "exf4", "Nf3", "Nf6", "e5", "Nh5", "d4", "d6", "Bc4", "dxe5"],
      notes: {
        6: "Drive the knight awkwardly to the rim with tempo.",
        10: "Point straight at f7 while threatening Nxe5 tactics.",
      },
    },
  ],
};
