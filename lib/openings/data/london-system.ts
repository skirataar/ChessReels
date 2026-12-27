import type { Opening } from "../types";

export const opening: Opening = {
  slug: "london-system",
  name: "London System",
  eco: "D02",
  side: "w",
  difficulty: "Beginner",
  isFree: true,
  description:
    "A rock-solid universal system built around Bf4 and a resilient pawn pyramid on d4-e3-c3.",
  lines: [
    {
      id: "classical-d5",
      name: "Classical ...d5 Setup",
      moves: ["d4", "d5", "Bf4", "Nf6", "e3", "e6", "Nf3", "Bd6", "Bg3", "O-O", "Bd3", "c5", "c3"],
      notes: {
        0: "Stake a claim in the center and prepare a flexible system setup.",
        2: "Develop the dark-squared bishop outside the chain before playing e3.",
        4: "Support d4 and open the diagonal for your light-squared bishop.",
        8: "Retreat to g3 so an exchange opens the h-file for your rook.",
        10: "Aim your bishop at the kingside while reinforcing e4.",
        12: "Complete the London pyramid to absorb pressure on d4.",
      },
    },
    {
      id: "kings-indian-setup",
      name: "King's Indian Setup",
      moves: ["d4", "Nf6", "Bf4", "g6", "e3", "Bg7", "Nf3", "O-O", "h3", "d6", "Be2", "Nbd7", "O-O"],
      notes: {
        2: "Immediately contest the e5 and c7 squares along the dark diagonal.",
        8: "Create an h2 retreat square for the bishop against ...Nh5.",
        10: "Keep development calm and flexible against Black's fianchetto.",
        12: "Castle early and prepare central expansion with c4 or e4.",
      },
    },
    {
      id: "early-c5-challenge",
      name: "Early ...c5 Challenge",
      moves: ["d4", "d5", "Bf4", "c5", "e3", "Nc6", "c3", "Nf6", "Nd2", "Qb6", "Qb3", "c4", "Qc2"],
      notes: {
        4: "Ignore the queenside tension and fortify your d4 pawn.",
        6: "Build an unbreakable central triangle before committing the knights.",
        8: "Support c4 and keep control of the key e4 outpost.",
        10: "Answer ...Qb6 by challenging Black's queen directly.",
        12: "Tuck the queen back safely while eyeing e4 and h7.",
      },
    },
    {
      id: "jobava-london",
      name: "Jobava London Attack",
      moves: ["d4", "d5", "Bf4", "Nf6", "Nc3", "e6", "Nb5", "Na6", "e3", "c6", "Nc3", "Nc7"],
      notes: {
        4: "Develop dynamically with Nc3 to threaten an early fork on c7.",
        6: "Provoke awkward defense of the c7 square before pulling back.",
        8: "Reinforce d4 and clear your kingside pieces for development.",
      },
    },
    {
      id: "anti-bf5",
      name: "Mirror ...Bf5 Line",
      moves: ["d4", "d5", "Bf4", "Bf5", "c4", "e6", "Nc3", "Nf6", "Qb3", "Nc6", "Nf3"],
      notes: {
        4: "Punish Black's early ...Bf5 by hitting the undefended b7 and d5 squares.",
        6: "Step up central pressure before Black consolidates the queenside.",
        8: "Target b7 directly while putting strain on d5.",
      },
    },
    {
      id: "dutch-response",
      name: "Against Dutch Defense",
      moves: ["d4", "f5", "Bf4", "Nf6", "e3", "e6", "Nf3", "Be7", "h3", "O-O", "Bd3", "b6", "O-O"],
      notes: {
        2: "Control the weakened e5 square right from move two.",
        4: "Lock down the central dark squares with a sturdy pawn chain.",
        10: "Aim the bishop down the b1-h7 diagonal against Black's castled king.",
      },
    },
    {
      id: "early-nh5-sideline",
      name: "Meeting ...Nh5",
      moves: ["d4", "Nf6", "Bf4", "d5", "e3", "c5", "c3", "Nc6", "Nd2", "Nh5", "Qxh5", "cxd4"],
      notes: {
        10: "Stay alert for premature ...Nh5 blunders and win the loose knight.",
      },
    },
    {
      id: "benoni-structure",
      name: "Against Benoni Setup",
      moves: ["d4", "Nf6", "Bf4", "c5", "d5", "d6", "Nc3", "g6", "e4", "Bg7", "Nf3", "O-O", "Be2"],
      notes: {
        4: "Grab space immediately by turning the position into a favorable Benoni.",
        8: "Claim the full pawn center while your bishop already sits actively on f4.",
        10: "Develop harmoniously to support the e5 push.",
      },
    },
    {
      id: "e4-break-plan",
      name: "Thematic Ne5 Setup",
      moves: ["d4", "d5", "Bf4", "Nf6", "e3", "c5", "c3", "Nc6", "Nd2", "e6", "Ngf3", "Bd6", "Bg3", "O-O"],
      notes: {
        8: "Prepare to jump into e5 with firm knight support from both d2 and f3.",
        12: "Preserve the bishop pair structure and keep the h-file ready.",
      },
    },
    {
      id: "rapport-jobava-e6",
      name: "Jobava vs ...c6 Solid",
      moves: ["d4", "d5", "Bf4", "Nf6", "Nc3", "c6", "e3", "Bf5", "f3", "e6", "g4", "Bg6", "h4"],
      notes: {
        8: "Prepare a direct kingside pawn storm against Black's early bishop.",
        10: "Push the bishop back with tempo and seize kingside space.",
        12: "Threaten h5 immediately to trap or displace the g6 bishop.",
      },
    },
    {
      id: "london-qb6-trade",
      name: "Early ...Qb6 with Qb3",
      moves: ["d4", "d5", "Bf4", "c5", "e3", "Qb6", "Nc3", "Nf6", "Nb5", "Na6", "c3", "c4", "a4"],
      notes: {
        6: "Ignore b2 and counterattack c7 directly with knight threats.",
        8: "Force Black's knight to the rim to guard c7.",
        12: "Fix Black's queenside pawns and keep the b5 outpost alive.",
      },
    },
    {
      id: "london-bd6-bh2",
      name: "H2 Retreat vs ...Bd6",
      moves: ["d4", "d5", "Bf4", "Nf6", "e3", "e6", "Nd2", "Bd6", "Bg3", "O-O", "Ngf3", "c5", "c3", "Nc6", "Bd3"],
      notes: {
        8: "Invite Bxg3 hxg3 to open the h-file for your rook.",
        14: "Complete smooth development aimed straight at Black's castled king.",
      },
    },
    {
      id: "london-englund-refutation",
      name: "Against Englund Gambit",
      moves: ["d4", "e5", "dxe5", "Nc6", "Nf3", "Qe7", "Bf4", "Qb4+", "Bd2", "Qxb2", "Nc3"],
      notes: {
        2: "Accept the free central pawn right away.",
        6: "Defend e5 actively with your London bishop.",
        8: "Step back calmly and set a wicked trap against Black's greedy queen.",
        10: "Develop with tempo and trap counterplay on b2 with Rb1 ideas.",
      },
    },
    {
      id: "london-b6-plan",
      name: "Against Queen's Indian ...b6",
      moves: ["d4", "Nf6", "Bf4", "e6", "e3", "b6", "Nf3", "Bb7", "h3", "Be7", "Bd3", "O-O", "O-O"],
      notes: {
        8: "Prevent ...Nh5 exchanges while keeping the h2 sanctuary ready.",
        10: "Contest the e4 central square with your active bishop.",
      },
    },
    {
      id: "london-ne5-attack",
      name: "Greek-Gift Readiness (Ne5)",
      moves: ["d4", "d5", "Bf4", "Nf6", "e3", "e6", "Nf3", "Be7", "Bd3", "O-O", "Nbd2", "c5", "c3", "Nc6", "Ne5"],
      notes: {
        14: "Plant the knight aggressively on e5 to launch kingside attacking ideas.",
      },
    },
    {
      id: "london-modern-g6",
      name: "Against Modern ...g6",
      moves: ["d4", "g6", "Bf4", "Bg7", "e3", "d6", "Nf3", "Nd7", "Be2", "e5", "dxe5", "dxe5", "Bg3"],
      notes: {
        10: "Simplify the central tension cleanly when Black pushes ...e5.",
        12: "Slide back to g3 while preserving solid pressure down the h-file.",
      },
    },
    {
      id: "london-c4-switch",
      name: "Dynamic c4 Switch",
      moves: ["d4", "d5", "Bf4", "Nf6", "e3", "e6", "Nf3", "c5", "c3", "Nc6", "Nbd2", "Bd6", "Bg3", "O-O", "Bb5"],
      notes: {
        14: "Change plans dynamically and clamp down on Black's e5 break by pinning c6.",
      },
    },
    {
      id: "london-slav-setup",
      name: "Against Slav ...c6 Setup",
      moves: ["d4", "d5", "Bf4", "c6", "e3", "Bf5", "c4", "e6", "Qb3", "Qb6", "c5", "Qxb3", "axb3"],
      notes: {
        6: "Hit the queenside immediately while Black's c8 bishop is away from b7.",
        10: "Gain massive queenside space and invite a favorable endgame.",
        12: "Open the a-file immediately for your rook.",
      },
    },
  ],
};
