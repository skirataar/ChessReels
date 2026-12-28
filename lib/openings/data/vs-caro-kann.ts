import type { Opening } from "../types";

export const opening: Opening = {
  slug: "vs-caro-kann",
  name: "vs Caro-Kann",
  eco: "B12",
  side: "w",
  category: "counter",
  difficulty: "Advanced",
  isFree: false,
  description:
    "Dismantle Black's solid Caro-Kann fortress with the Short Advance, Panov-Botvinnik, Tal, and Fantasy systems.",
  lines: [
    {
      id: "vck-advance-short",
      name: "Advance Short System",
      moves: ["e4", "c6", "d4", "d5", "e5", "Bf5", "Nf3", "e6", "Be2", "c5", "Be3", "cxd4", "Nxd4", "Ne7"],
      notes: {
        4: "Clamp down on central space and deny the g8 knight its natural f6 square.",
        6: "Keep development flexible rather than committing early with h4 or g4.",
        10: "Reinforce d4 calmly so you can recapture with a piece if Black trades.",
        12: "Centralize the knight with tempo against the f5 bishop.",
      },
    },
    {
      id: "vck-advance-tal",
      name: "Advance Tal Variation",
      moves: ["e4", "c6", "d4", "d5", "e5", "Bf5", "h4", "h5", "Bd3", "Bxd3", "Qxd3", "e6", "Bg5", "Qb6"],
      notes: {
        6: "Launch an immediate flank thrust threatening to trap the f5 bishop with g4.",
        8: "Challenge Black's active bishop before completing queenside development.",
        12: "Seize the dark squares and provoke weaknesses along the d8-h4 diagonal.",
      },
    },
    {
      id: "vck-advance-bayonet",
      name: "Advance Bayonet Attack",
      moves: ["e4", "c6", "d4", "d5", "e5", "Bf5", "Nc3", "e6", "g4", "Bg6", "Nge2", "c5", "h4", "h5"],
      notes: {
        8: "Drive the bishop back immediately and prepare a kingside pawn storm.",
        10: "Route the knight to f4 where it pressures g6 and e6 simultaneously.",
        12: "Keep tightening the kingside clamp before Black can organize counterplay.",
      },
    },
    {
      id: "vck-advance-botvinnik-carls",
      name: "Advance Botvinnik-Carls",
      moves: ["e4", "c6", "d4", "d5", "e5", "c5", "dxc5", "e6", "Be3", "Nc6", "Nf3", "Nh6"],
      notes: {
        4: "Seize space on move three while keeping both the center and wings fluid.",
        6: "Accept the pawn temporarily to target the weak d5 and b5 squares.",
        8: "Back up the extra c5 pawn with development rather than passive defense.",
      },
    },
    {
      id: "vck-advance-c5-strike",
      name: "Advance Early c5 Strike",
      moves: ["e4", "c6", "d4", "d5", "e5", "c5", "Nf3", "Nc6", "dxc5", "Bg4", "Bb5", "e6"],
      notes: {
        6: "Ignore the flank tension briefly to develop and wait before capturing on c5.",
        8: "Now open the d-file while keeping the c6 knight pinned in mind.",
        10: "Pin the c6 knight so Black struggles to win back the c5 pawn cleanly.",
      },
    },
    {
      id: "vck-advance-bishop-trade",
      name: "Advance Short Bishop Exchange",
      moves: ["e4", "c6", "d4", "d5", "e5", "Bf5", "Nf3", "e6", "Be2", "Nd7", "O-O", "Ne7", "Nbd2"],
      notes: {
        8: "Choose the solid Short bishop placement to prepare quick castling.",
        10: "Secure the king before starting queenside expansion with c4 or Nb3.",
        12: "Develop harmoniously while maintaining control over the key c4 square.",
      },
    },
    {
      id: "vck-panov-nc6",
      name: "Panov-Botvinnik vs Nc6",
      moves: ["e4", "c6", "d4", "d5", "exd5", "cxd5", "c4", "Nf6", "Nc3", "Nc6", "Bg5", "e6", "Nf3"],
      notes: {
        6: "Strike Black's center immediately to create active piece play around d5.",
        10: "Pin the defender of d5 and maximize pressure on Black's central pawn.",
        12: "Complete kingside development swiftly to prepare castling and Rc1.",
      },
    },
    {
      id: "vck-panov-e6",
      name: "Panov-Botvinnik vs e6",
      moves: ["e4", "c6", "d4", "d5", "exd5", "cxd5", "c4", "Nf6", "Nc3", "e6", "Nf3", "Bb4", "cxd5", "Nxd5"],
      notes: {
        6: "Transition into an isolated queen's pawn battle favoring active pieces.",
        10: "Maintain pressure against d5 while getting ready to castle kingside.",
        12: "Resolve the central tension before Black settles comfortably behind ...Be7.",
      },
    },
    {
      id: "vck-panov-g6",
      name: "Panov-Botvinnik vs g6",
      moves: ["e4", "c6", "d4", "d5", "exd5", "cxd5", "c4", "Nf6", "Nc3", "g6", "Qb3", "Bg7", "cxd5"],
      notes: {
        10: "Target both b7 and d5 at once before Black finishes the kingside fianchetto.",
        12: "Snatch the d5 pawn while Black's light squares remain unguarded.",
      },
    },
    {
      id: "vck-accelerated-panov",
      name: "Accelerated Panov Gambit",
      moves: ["e4", "c6", "c4", "d5", "cxd5", "cxd5", "exd5", "Nf6", "Qa4+", "Nbd7", "Nc3", "g6", "Bc4"],
      notes: {
        2: "Side-step mainstream theory on move two with an immediate flank challenge.",
        8: "Disrupt Black's coordination with check while defending the d5 pawn.",
        12: "Develop rapidly toward f7 before Black can win back the central pawn.",
      },
    },
    {
      id: "vck-fantasy-dxe4",
      name: "Fantasy Variation Accepted",
      moves: ["e4", "c6", "d4", "d5", "f3", "dxe4", "fxe4", "e5", "Nf3", "exd4", "Bc4", "Be7", "O-O"],
      notes: {
        4: "Bolster e4 aggressively so you can build a sweeping pawn center.",
        6: "Recapture with the pawn to open the f-file for future rook attacks.",
        10: "Aim the bishop straight at f7 rather than wasting time taking back on d4.",
      },
    },
    {
      id: "vck-fantasy-e6",
      name: "Fantasy vs e6 Solid",
      moves: ["e4", "c6", "d4", "d5", "f3", "e6", "Nc3", "Bb4", "Bf4", "Nf6", "Qd3", "O-O", "O-O-O"],
      notes: {
        8: "Stake out the active e5 diagonal before locking in your dark-squared bishop.",
        10: "Support e4 firmly and prepare to castle queenside for a sharp opposite-side battle.",
        12: "Tuck the king away and get ready to launch g4-h4 on the kingside.",
      },
    },
    {
      id: "vck-fantasy-qb6",
      name: "Fantasy vs Qb6",
      moves: ["e4", "c6", "d4", "d5", "f3", "Qb6", "Nc3", "dxe4", "fxe4", "e5", "Nf3", "exd4", "Nxd4"],
      notes: {
        6: "Defend d4 naturally while keeping your bishop flexible on move four.",
        10: "Develop with pressure against e5 and keep control of the open central lines.",
        12: "Centralize your knight smoothly while Black's queen remains exposed on b6.",
      },
    },
    {
      id: "vck-two-knights-bg4",
      name: "Two Knights vs Bg4",
      moves: ["e4", "c6", "Nf3", "d5", "Nc3", "Bg4", "h3", "Bxf3", "Qxf3", "e6", "d4", "Nf6", "Bd3"],
      notes: {
        6: "Ask the bishop a direct question and claim the bishop pair cleanly.",
        8: "Recapture with the queen to preserve kingside pawn structure and eye f7.",
        10: "Claim full central presence while backed by two active bishops.",
      },
    },
    {
      id: "vck-two-knights-dxe4",
      name: "Two Knights vs dxe4",
      moves: ["e4", "c6", "Nf3", "d5", "Nc3", "dxe4", "Nxe4", "Bf5", "Ng3", "Bg6", "h4", "h6", "Ne5", "Bh7"],
      notes: {
        8: "Retreat with tempo against the bishop to open up h4-h5 threats.",
        10: "Expand on the kingside immediately to squeeze the g6 bishop.",
        12: "Plant the knight on a commanding outpost while eyeing Qh5.",
      },
    },
    {
      id: "vck-two-knights-nf6",
      name: "Two Knights vs Nf6",
      moves: ["e4", "c6", "Nf3", "d5", "Nc3", "Nf6", "e5", "Ne4", "Ne2", "Qb6", "d4", "e6", "Ng3"],
      notes: {
        6: "Drive Black's knight forward onto an unstable square with space gain.",
        8: "Sidestep exchanges and prepare to kick the e4 knight off its perch.",
        10: "Shut down the a7-g1 diagonal cleanly and cement your center.",
      },
    },
    {
      id: "vck-exchange-bd3",
      name: "Exchange Variation with Bd3",
      moves: ["e4", "c6", "d4", "d5", "exd5", "cxd5", "Bd3", "Nc6", "c3", "Nf6", "Bf4", "Bg4", "Qb3"],
      notes: {
        6: "Claim the b1-h7 diagonal immediately before playing c3.",
        10: "Take control of the e5 square and mirror Black's ideal bishop spot.",
        12: "Step out of the pin while counter-attacking b7 at once.",
      },
    },
    {
      id: "vck-classical-4nf3",
      name: "Classical Mainline 4.Nf3",
      moves: ["e4", "c6", "d4", "d5", "Nc3", "dxe4", "Nxe4", "Bf5", "Ng3", "Bg6", "Nf3", "Nd7", "h4", "h6"],
      notes: {
        8: "Kick the bishop away from the active central diagonal with gain of time.",
        12: "Push h4 to threaten trapping the g6 bishop with h5 and Nh4.",
      },
    },
    {
      id: "vck-karpov-variation",
      name: "Against Karpov Nd7",
      moves: ["e4", "c6", "d4", "d5", "Nc3", "dxe4", "Nxe4", "Nd7", "Bc4", "Ngf6", "Ng5", "e6", "Qe2"],
      notes: {
        8: "Target f7 directly since Black has not played ...Bf5 yet.",
        10: "Strike at f7 immediately to force Black into defensive concessions.",
        12: "Build battery pressure on e6 while threatening Nxf7 tactics.",
      },
    },
  ],
};
