import type { Opening } from "../types";

export const opening: Opening = {
  slug: "slav-defense",
  name: "Slav Defense",
  eco: "D10",
  side: "b",
  difficulty: "Intermediate",
  isFree: false,
  description:
    "A rock-solid answer to the Queen's Gambit that reinforces d5 while leaving the c8 bishop free.",
  lines: [
    {
      id: "slav-mainline-bf5",
      name: "Mainline (...Bf5)",
      moves: ["d4", "d5", "c4", "c6", "Nf3", "Nf6", "Nc3", "dxc4", "a4", "Bf5", "e3", "e6", "Bxc4", "Bb4"],
      notes: {
        3: "Reinforce d5 without blocking the c8 bishop.",
        7: "Capture on c4 to open the position for your light-squared bishop.",
        9: "Activate the bishop actively outside the pawn chain.",
        13: "Pin the c3 knight to control e4 and finish kingside development.",
      },
    },
    {
      id: "slav-exchange",
      name: "Exchange Slav",
      moves: ["d4", "d5", "c4", "c6", "cxd5", "cxd5", "Nc3", "Nf6", "Nf3", "Nc6", "Bf4", "Bf5"],
      notes: {
        5: "Recapture symmetrically to open the c-file cleanly.",
        11: "Mirror White's active bishop before closing the chain with ...e6.",
      },
    },
    {
      id: "slav-accepted-e6",
      name: "Quiet Slav (...e6)",
      moves: ["d4", "d5", "c4", "c6", "Nf3", "Nf6", "Nc3", "e6", "e3", "Nbd7", "Bd3", "dxc4", "Bxc4", "b5"],
      notes: {
        11: "Trigger the Meran capture sequence on c4.",
        13: "Gain instant queenside space with tempo against the bishop.",
      },
    },
    {
      id: "steiner-slav",
      name: "Meeting ...dxc4 with ...Bg4",
      moves: ["d4", "d5", "c4", "c6", "Nf3", "Nf6", "Nc3", "dxc4", "a4", "Bg4", "Ne5", "Bh5"],
      notes: {
        9: "Pin the f3 knight immediately if White avoids Bf4 lines.",
        11: "Preserve the bishop on the kingside eyeing d1.",
      },
    },
    {
      id: "schlechter-slav",
      name: "Schlechter Slav (...g6)",
      moves: ["d4", "d5", "c4", "c6", "Nf3", "Nf6", "Nc3", "g6", "e3", "Bg7", "Be2", "O-O"],
      notes: {
        7: "Combine Slav solidity with an active Grunfeld-style fianchetto.",
        11: "Secure your king smoothly before breaking with ...c5.",
      },
    },
    {
      id: "chebanenko-slav",
      name: "Chebanenko Slav (...a6)",
      moves: ["d4", "d5", "c4", "c6", "Nf3", "Nf6", "Nc3", "a6", "e3", "b5", "b3", "Bg4"],
      notes: {
        7: "Prepare queenside expansion with ...b5 while keeping all options open.",
        11: "Activate the light-squared bishop aggressively before playing ...e6.",
      },
    },
    {
      id: "alapin-slav",
      name: "Against Slow e3",
      moves: ["d4", "d5", "c4", "c6", "e3", "Nf6", "Nf3", "Bf5", "Nc3", "e6"],
      notes: {
        7: "Exploit White's slow setup by bringing your bishop straight out to f5.",
        9: "Complete a granite light-square structure.",
      },
    },
    {
      id: "czech-slav",
      name: "Czech Slav (...Na6)",
      moves: ["d4", "d5", "c4", "c6", "Nf3", "Nf6", "Nc3", "dxc4", "a4", "Bf5", "Nh4", "e6", "Nxf5", "exf5"],
      notes: {
        11: "Stay calm against Nh4; White's doubled pawns leave you gripping e4.",
      },
    },
    {
      id: "slav-dutch-line",
      name: "Dutch Variation (e3, Nbd7, dxc4)",
      moves: ["d4", "d5", "c4", "c6", "Nf3", "Nf6", "Nc3", "dxc4", "a4", "Bf5", "e3", "e6", "Bxc4", "Bb4", "O-O", "O-O"],
      notes: {
        15: "Finish kingside safety while clamping tightly on the e4 square.",
      },
    },
    {
      id: "slav-meran-mainline",
      name: "Semi-Slav Meran (...b5, ...a6)",
      moves: ["d4", "d5", "c4", "c6", "Nf3", "Nf6", "Nc3", "e6", "e3", "Nbd7", "Bd3", "dxc4", "Bxc4", "b5", "Bd3", "a6"],
      notes: {
        15: "Prepare ...c5 right away to blow open the queenside.",
      },
    },
    {
      id: "slav-geller-gambit",
      name: "Meeting Slav Gambit (e4)",
      moves: ["d4", "d5", "c4", "c6", "Nf3", "Nf6", "Nc3", "dxc4", "e4", "b5", "e5", "Nd5"],
      notes: {
        9: "Defend the extra c4 pawn ambitiously.",
        11: "Plant the knight securely on its dream d5 outpost.",
      },
    },
    {
      id: "slav-winawer-counter",
      name: "Winawer Countergambit (...e5)",
      moves: ["d4", "d5", "c4", "c6", "Nc3", "e5", "dxe5", "d4", "Ne4", "Qa5+"],
      notes: {
        5: "Surprise White with an energetic central countergambit.",
        9: "Reclaim the e5 pawn immediately with check.",
      },
    },
    {
      id: "slav-e3-qb3",
      name: "Exchange Slav vs Qb3",
      moves: ["d4", "d5", "c4", "c6", "cxd5", "cxd5", "Nc3", "Nf6", "Bf4", "Nc6", "e3", "a6"],
      notes: {
        11: "Guard b5 solidly against Nb5 invasion threats.",
      },
    },
    {
      id: "slav-london-style",
      name: "Meeting Anti-Slav (Bf4)",
      moves: ["d4", "d5", "c4", "c6", "Nf3", "Nf6", "e3", "Bf5", "Nc3", "e6", "Nh4", "Bg6"],
      notes: {
        7: "Get the light-squared bishop out cleanly before closing the center.",
        11: "Pull back to g6 to stay active along the h7-b1 diagonal.",
      },
    },
    {
      id: "slav-ne5-main",
      name: "Mainline vs Ne5",
      moves: ["d4", "d5", "c4", "c6", "Nf3", "Nf6", "Nc3", "dxc4", "a4", "Bf5", "Ne5", "Nbd7"],
      notes: {
        11: "Challenge White's intrusive knight immediately before it digs in.",
      },
    },
    {
      id: "slav-e6-c5",
      name: "Slav ...a6 with ...b5 & ...c5",
      moves: ["d4", "d5", "c4", "c6", "Nf3", "Nf6", "Nc3", "a6", "c5", "Nbd7", "Bf4", "Nh5"],
      notes: {
        11: "Hunt down the dark-squared bishop straight away after White locks c5.",
      },
    },
    {
      id: "slav-quiet-bf5",
      name: "Symmetrical Bf5 Defense",
      moves: ["d4", "d5", "c4", "c6", "Nf3", "Nf6", "cxd5", "cxd5", "Nc3", "Nc6", "Bf4", "Bf5", "e3", "e6"],
      notes: {
        13: "Achieve effortless symmetry with an equal, resilient position.",
      },
    },
    {
      id: "slav-triangle-noteboom",
      name: "Triangle / Noteboom Setup",
      moves: ["d4", "d5", "c4", "c6", "Nf3", "e6", "Nc3", "dxc4", "a4", "Bb4", "e3", "b5"],
      notes: {
        9: "Pin the c3 knight to protect your extra queenside pawns.",
        11: "Lock onto the extra pawn and create passed queenside threats.",
      },
    },
  ],
};
