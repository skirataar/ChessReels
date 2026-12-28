import type { Opening } from "../types";

export const opening: Opening = {
  slug: "vs-london-system",
  name: "vs London System",
  eco: "D02",
  side: "b",
  category: "counter",
  difficulty: "Intermediate",
  isFree: false,
  description:
    "Dismantle White's solid London pyramid with early c5 + Qb6 strikes, King's Indian setups, Bd6 trades, and Jobava counters.",
  lines: [
    {
      id: "vls-c5-qb6-queenside",
      name: "Early c5 and Qb6 Pressure",
      moves: ["d4", "d5", "Bf4", "c5", "e3", "Nc6", "c3", "Qb6", "Qb3", "c4", "Qxb6", "axb6"],
      notes: {
        3: "Strike White's center immediately before they finish building the e3-c3 triangle.",
        7: "Target b2 straight away to punish White's early dark-squared bishop sortie.",
        9: "Clamp down on queenside space and seize the half-open a-file after the queen trade.",
      },
    },
    {
      id: "vls-c5-qb6-gambit",
      name: "B2 Pawn Grab vs Nc3",
      moves: ["d4", "Nf6", "Bf4", "c5", "e3", "Qb6", "Nc3", "cxd4", "exd4", "Qxb2", "Nb5", "Nd5"],
      notes: {
        5: "Attack the undefended b2 pawn immediately before White plays c3.",
        9: "Snatch the b2 pawn confidently and prepare to neutralize Nb5.",
        11: "Centralize the knight with tempo against the f4 bishop and shield c7.",
      },
    },
    {
      id: "vls-c5-nc6-bd6",
      name: "c5 Setup with Bd6 Challenge",
      moves: ["d4", "d5", "Bf4", "c5", "e3", "Nc6", "Nf3", "Nf6", "c3", "e6", "Bd3", "Bd6", "Bg3", "O-O"],
      notes: {
        11: "Contest White's prized London bishop immediately to ease central play.",
        13: "Castle quickly and prepare ...Qe7 and ...e5 central expansion.",
      },
    },
    {
      id: "vls-c5-a6-rb1",
      name: "Flexible c5 + e6 vs Rb1",
      moves: ["d4", "Nf6", "Bf4", "c5", "e3", "cxd4", "exd4", "Qb6", "Nc3", "a6", "Rb1", "e6"],
      notes: {
        9: "Prevent Nb5 tricks with ...a6 before finishing kingside development.",
        11: "Open the path for ...Be7 and smooth castling.",
      },
    },
    {
      id: "vls-kid-setup-re8",
      name: "King's Indian Setup with e5",
      moves: ["d4", "Nf6", "Bf4", "g6", "e3", "Bg7", "Nf3", "O-O", "Be2", "d6", "O-O", "Nbd7", "h3", "Re8"],
      notes: {
        3: "Fianchetto smoothly to render White's London bishop less effective.",
        13: "Prepare the ...e5 central thrust to seize space.",
      },
    },
    {
      id: "vls-kid-c5-break",
      name: "King's Indian c5 Strike",
      moves: ["d4", "Nf6", "Bf4", "g6", "Nf3", "Bg7", "e3", "O-O", "h3", "d6", "Be2", "c5", "c3", "Nc6"],
      notes: {
        11: "Challenge White's central structure with ...c5 before White locks in.",
        13: "Develop actively and increase pressure on d4.",
      },
    },
    {
      id: "vls-kid-nh5-hunt",
      name: "King's Indian Nh5 Bishop Hunt",
      moves: ["d4", "Nf6", "Bf4", "g6", "Nc3", "Bg7", "e4", "d6", "Qd2", "O-O", "O-O-O", "Nbd7", "Nf3", "c6"],
      notes: {
        11: "Prepare ...e5 or queenside ...b5 counterplay opposite White's king.",
        13: "Build a launchpad for ...b5 and ...Qa5 against White's castled position.",
      },
    },
    {
      id: "vls-classical-bd6-b6",
      name: "Classical Bd6 + b6 Fianchetto",
      moves: ["d4", "d5", "Bf4", "Nf6", "e3", "e6", "Nf3", "Bd6", "Bg3", "O-O", "Bd3", "b6", "Nbd2", "Bb7"],
      notes: {
        7: "Neutralize White's strongest minor piece immediately.",
        11: "Fianchetto the queen's bishop onto the strong a8-h1 diagonal.",
      },
    },
    {
      id: "vls-classical-c5-bd6",
      name: "Classical c5 + Bd6 Mainline",
      moves: ["d4", "d5", "Bf4", "Nf6", "e3", "c5", "c3", "Nc6", "Nd2", "e6", "Ngf3", "Bd6", "Bg3", "O-O"],
      notes: {
        11: "Time ...Bd6 only after White has committed their knights.",
        13: "Complete castling and look to push ...e5 or ...Qe7.",
      },
    },
    {
      id: "vls-classical-bg4-pin",
      name: "Active Bg4 Pin Counter",
      moves: ["d4", "d5", "Bf4", "Nf6", "e3", "c5", "Nf3", "Bg4", "Be2", "Nc6", "c3", "e6", "O-O", "Bd6"],
      notes: {
        7: "Activate the light-squared bishop outside the pawn chain before closing with ...e6.",
        13: "Challenge White's dark-squared bishop after developing every minor piece.",
      },
    },
    {
      id: "vls-jobava-bb4",
      name: "vs Jobava London (Bb4 + Qa5)",
      moves: ["d4", "d5", "Nc3", "Nf6", "Bf4", "e6", "e3", "Bb4", "Bd3", "c5", "dxc5", "Bxc3+", "bxc3", "Qa5"],
      notes: {
        7: "Pin the c3 knight immediately to punish White's move order without c3.",
        11: "Ruin White's queenside pawn structure before striking back.",
        13: "Target both c3 and c5 simultaneously for active counterplay.",
      },
    },
    {
      id: "vls-jobava-c5-qb6",
      name: "vs Jobava London (c5 + Qb6)",
      moves: ["d4", "d5", "Nc3", "Nf6", "Bf4", "c5", "e3", "cxd4", "exd4", "a6", "Nf3", "Nc6", "Ne5", "Qb6"],
      notes: {
        9: "Guard b5 permanently so White's knights cannot infiltrate c7.",
        13: "Exploit White's unguarded b2 and d4 squares immediately.",
      },
    },
    {
      id: "vls-jobava-g6-c5",
      name: "vs Jobava London (g6 Setup)",
      moves: ["d4", "Nf6", "Nc3", "d5", "Bf4", "g6", "e3", "Bg7", "h4", "c5", "Nb5", "Na6", "c3", "O-O"],
      notes: {
        9: "Strike the center while White spends a flank tempo on h4.",
        11: "Shield c7 cleanly while preparing to kick the knight with ...Bd7 later.",
      },
    },
    {
      id: "vls-early-nh5-trade",
      name: "Early Nh5 Bishop Elimination",
      moves: ["d4", "Nf6", "Bf4", "d5", "e3", "e6", "Nf3", "Nh5", "Bg3", "Nxg3", "hxg3", "Bd6"],
      notes: {
        7: "Hunt down the London bishop straight away before White plays h3.",
        11: "Claim the bishop pair and eye the kingside along b8-h2.",
      },
    },
    {
      id: "vls-f6-e5-break",
      name: "Nbd7 + Qe8 Central e5 Break",
      moves: ["d4", "Nf6", "Bf4", "d6", "e3", "Nbd7", "Nf3", "g6", "h3", "Bg7", "Be2", "O-O", "O-O", "Qe8", "Nbd2", "e5"],
      notes: {
        13: "Prepare the thematic ...e5 central thrust cleanly.",
        15: "Claim your share of the center with tempo against the f4 bishop.",
      },
    },
    {
      id: "vls-queens-indian-b6",
      name: "Queen's Indian b6 Counter",
      moves: ["d4", "Nf6", "Bf4", "b6", "e3", "Bb7", "Nf3", "e6", "Bd3", "Be7", "h3", "O-O", "O-O", "c5"],
      notes: {
        3: "Control e4 immediately with a hypermodern fianchetto.",
        13: "Attack White's central foundation once your king is castled.",
      },
    },
    {
      id: "vls-benoni-b5",
      name: "Benoni Counter vs London",
      moves: ["d4", "Nf6", "Bf4", "c5", "d5", "b5", "e3", "Qb6", "Nf3", "Bb7", "c4", "bxc4", "Bxc4", "e6"],
      notes: {
        5: "Seize queenside space immediately after White pushes d5.",
        13: "Chip away at White's d5 outpost cleanly.",
      },
    },
    {
      id: "vls-bf5-steinitz",
      name: "Symmetrical Bf5 with Bb4",
      moves: ["d4", "d5", "Bf4", "Nf6", "e3", "Bf5", "c4", "e6", "Nc3", "Bb4", "Qb3", "Nc6", "Nf3", "O-O"],
      notes: {
        5: "Match White's light-square control outside your pawn chain.",
        9: "Pin the c3 knight to generate immediate central counterplay.",
      },
    },
  ],
};
