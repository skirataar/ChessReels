import type { Opening } from "../types";

export const opening: Opening = {
  slug: "vs-slav",
  name: "vs Slav",
  eco: "D15",
  side: "w",
  category: "counter",
  difficulty: "Advanced",
  isFree: false,
  description:
    "Crack the sturdy Slav and Semi-Slav structures using the Exchange, Slow Slav, Classical Mainline, Slav Gambit, and Meran Attack.",
  lines: [
    {
      id: "vsl-exchange-bf4",
      name: "Exchange Slav with Bf4",
      moves: ["d4", "d5", "c4", "c6", "cxd5", "cxd5", "Nc3", "Nf6", "Nf3", "Nc6", "Bf4"],
      notes: {
        4: "Strip away symmetrical tension early to fight down the open c-file.",
        10: "Stake a claim on the b8-h2 diagonal and prevent ...e5 breaks cleanly.",
      },
    },
    {
      id: "vsl-exchange-symmetrical",
      name: "Exchange Slav Symmetrical e3",
      moves: ["d4", "d5", "c4", "c6", "cxd5", "cxd5", "Nf3", "Nf6", "Nc3", "Nc6", "Bf4", "Bf5", "e3"],
      notes: {
        12: "Open the f1-a6 diagonal and prepare Bb5 followed by Ne5 pressure.",
      },
    },
    {
      id: "vsl-exchange-qb3",
      name: "Exchange Slav Early Qb3",
      moves: ["d4", "d5", "c4", "c6", "cxd5", "cxd5", "Nc3", "Nf6", "Bf4", "Nc6", "e3", "a6", "Qb3"],
      notes: {
        12: "Target b7 immediately while keeping the c-file open for your rook.",
      },
    },
    {
      id: "vsl-slow-slav-nh4",
      name: "Slow Slav 4.e3 vs Bf5",
      moves: ["d4", "d5", "c4", "c6", "Nf3", "Nf6", "e3", "Bf5", "Nc3", "e6", "Nh4", "Bg6", "Nxg6"],
      notes: {
        6: "Choose a calm setup that avoids sharp ...dxc4 sidelines.",
        10: "Hunt down Black's light-squared bishop immediately to win the bishop pair.",
        12: "Secure the two bishops while damaging Black's kingside pawn symmetry.",
      },
    },
    {
      id: "vsl-slow-slav-bg4",
      name: "Slow Slav vs Bg4",
      moves: ["d4", "d5", "c4", "c6", "Nf3", "Nf6", "e3", "Bg4", "h3", "Bh5", "cxd5", "cxd5", "Qb3"],
      notes: {
        8: "Ask the g4 bishop an immediate question before developing your queenside.",
        12: "Exploit the absent c8 bishop by aiming straight at b7.",
      },
    },
    {
      id: "vsl-slow-slav-a6",
      name: "Slow Slav vs a6 (b3)",
      moves: ["d4", "d5", "c4", "c6", "Nf3", "Nf6", "e3", "a6", "b3", "Bg4", "Be2", "e6", "O-O"],
      notes: {
        8: "Fianchetto the dark-squared bishop to reinforce c4 and guard the long diagonal.",
        12: "Castle cleanly and prepare Nbd2 followed by Ne5 or Bb2.",
      },
    },
    {
      id: "vsl-classical-a4",
      name: "Classical Mainline 5.a4 vs Bf5",
      moves: ["d4", "d5", "c4", "c6", "Nf3", "Nf6", "Nc3", "dxc4", "a4", "Bf5", "e3", "e6", "Bxc4"],
      notes: {
        8: "Stop ...b5 cold before recovering the c4 pawn effortlessly.",
        12: "Regain your pawn with comfortable central control and harmonious pieces.",
      },
    },
    {
      id: "vsl-classical-ne5",
      name: "Classical 6.Ne5 Attack",
      moves: ["d4", "d5", "c4", "c6", "Nf3", "Nf6", "Nc3", "dxc4", "a4", "Bf5", "Ne5", "e6", "f3"],
      notes: {
        10: "Plant the knight on e5 right away to threaten f3 and e4 central expansion.",
        12: "Prepare an immediate e4 pawn push with tempo against the f5 bishop.",
      },
    },
    {
      id: "vsl-classical-nh4",
      name: "Classical 6.Nh4 vs Bf5",
      moves: ["d4", "d5", "c4", "c6", "Nf3", "Nf6", "Nc3", "dxc4", "a4", "Bf5", "Nh4", "Bc8", "e4"],
      notes: {
        10: "Drive the bishop back immediately so you can reclaim the center.",
        12: "Seize a massive central pawn duo before developing your bishops.",
      },
    },
    {
      id: "vsl-slav-gambit",
      name: "Slav Gambit 5.e4",
      moves: ["d4", "d5", "c4", "c6", "Nf3", "Nf6", "Nc3", "dxc4", "e4", "b5", "e5", "Nd5", "a4"],
      notes: {
        8: "Leave c4 behind temporarily to seize the full center with e4.",
        10: "Kick the knight off f6 with gain of space.",
        12: "Undermine Black's overextended queenside pawn chain immediately.",
      },
    },
    {
      id: "vsl-smyslov-na6",
      name: "vs Smyslov Na6",
      moves: ["d4", "d5", "c4", "c6", "Nf3", "Nf6", "Nc3", "dxc4", "a4", "Na6", "e4", "Bg4", "Bxc4"],
      notes: {
        10: "Build a commanding center right away while Black's knight sits passively on a6.",
        12: "Capture the pawn smoothly and threaten Bxf7+ tactics if Black slips.",
      },
    },
    {
      id: "vsl-semi-slav-e3",
      name: "Anti-Slav 5.e3 vs Semi-Slav",
      moves: ["d4", "d5", "c4", "c6", "Nf3", "Nf6", "Nc3", "e6", "e3", "Nbd7", "Bd3", "Be7", "O-O"],
      notes: {
        8: "Fortify d4 and keep the c4 pawn protected solidly.",
        10: "Aim your bishop cleanly at h7 while preparing e4 later.",
      },
    },
    {
      id: "vsl-meran-mainline",
      name: "Meran Attack vs dxc4",
      moves: ["d4", "d5", "c4", "c6", "Nf3", "Nf6", "Nc3", "e6", "e3", "Nbd7", "Bd3", "dxc4", "Bxc4", "b5", "Bd3"],
      notes: {
        14: "Retreat to d3 to eye both e4 central expansion and the h7 square.",
      },
    },
    {
      id: "vsl-anti-meran-qc2",
      name: "Anti-Meran 6.Qc2",
      moves: ["d4", "d5", "c4", "c6", "Nf3", "Nf6", "Nc3", "e6", "e3", "Nbd7", "Qc2", "Bd6", "b3"],
      notes: {
        10: "Side-step the Meran complications while preparing e4 or Bd3 with tempo.",
        12: "Fianchetto the dark-squared bishop cleanly to guard d4 and pressure c5.",
      },
    },
    {
      id: "vsl-anti-moscow",
      name: "Anti-Moscow Gambit (5.Bg5)",
      moves: ["d4", "d5", "c4", "c6", "Nf3", "Nf6", "Nc3", "e6", "Bg5", "h6", "Bh4", "dxc4", "e4"],
      notes: {
        8: "Keep the tension sharp and challenge Black's king safety early.",
        12: "Seize the center boldly in true Anti-Moscow gambit fashion.",
      },
    },
    {
      id: "vsl-botvinnik-system",
      name: "Botvinnik Semi-Slav Chaos",
      moves: ["d4", "d5", "c4", "c6", "Nf3", "Nf6", "Nc3", "e6", "Bg5", "dxc4", "e4", "b5", "e5", "h6", "Bh4"],
      notes: {
        12: "Drive straight forward to pin the f6 knight into an explosive tactical battle.",
        14: "Keep the pin alive while preparing exf6.",
      },
    },
    {
      id: "vsl-chebanenko-c5",
      name: "vs Chebanenko a6 (5.c5)",
      moves: ["d4", "d5", "c4", "c6", "Nf3", "Nf6", "Nc3", "a6", "c5", "Nbd7", "Bf4", "Nh5", "Bd2"],
      notes: {
        8: "Clamp down on the queenside dark squares and lock Black's c8 bishop in.",
        12: "Step safely aside while leaving Black's knight awkwardly stranded on h5.",
      },
    },
    {
      id: "vsl-winawer-countergambit",
      name: "Crushing Winawer e5",
      moves: ["d4", "d5", "c4", "c6", "Nc3", "e5", "dxe5", "d4", "Ne4", "Qa5+", "Bd2", "Qxe5", "Ng3"],
      notes: {
        6: "Accept the central gambit calmly rather than retreating passively.",
        12: "Bring the knight back safely to g3 while retaining strong central presence.",
      },
    },
  ],
};
