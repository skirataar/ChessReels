import type { Opening } from "../types";

export const opening: Opening = {
  slug: "vs-nimzo-indian",
  name: "vs Nimzo-Indian",
  eco: "E20",
  side: "w",
  category: "counter",
  difficulty: "Advanced",
  isFree: false,
  description:
    "Challenge Black's hyper-solid Nimzo-Indian with the Rubinstein e3, Classical Qc2, Samisch a3, Kasparov Nf3, and f3 systems.",
  lines: [
    {
      id: "vni-rubinstein-mainline",
      name: "Rubinstein 4.e3 vs O-O",
      moves: ["d4", "Nf6", "c4", "e6", "Nc3", "Bb4", "e3", "O-O", "Bd3", "d5", "Nf3", "c5", "O-O"],
      notes: {
        6: "Keep the bishop flexible and clear the kingside for rapid development.",
        8: "Target h7 immediately while keeping Ne2 or Nf3 open.",
        12: "Castle cleanly before fighting for central control around c4 and d4.",
      },
    },
    {
      id: "vni-rubinstein-c5",
      name: "Rubinstein vs c5",
      moves: ["d4", "Nf6", "c4", "e6", "Nc3", "Bb4", "e3", "c5", "Bd3", "Nc6", "Nf3", "Bxc3+", "bxc3"],
      notes: {
        10: "Stay solid and welcome doubled c-pawns in exchange for the bishop pair and e4 break.",
        12: "Reinforce d4 with the b-pawn to prepare an overwhelming central e4 push.",
      },
    },
    {
      id: "vni-rubinstein-b6",
      name: "Rubinstein vs b6 (Ne2)",
      moves: ["d4", "Nf6", "c4", "e6", "Nc3", "Bb4", "e3", "b6", "Ne2", "Ba6", "Ng3", "Bxc3+", "bxc3"],
      notes: {
        8: "Protect c3 with the knight so you never suffer ruined pawns unless you choose to.",
        10: "Shield c4 calmly while moving the knight closer to the kingside.",
      },
    },
    {
      id: "vni-rubinstein-d5",
      name: "Rubinstein vs d5 Exchange",
      moves: ["d4", "Nf6", "c4", "e6", "Nc3", "Bb4", "e3", "d5", "cxd5", "exd5", "Bd3", "O-O", "Nge2"],
      notes: {
        8: "Clarify the center cleanly to prepare f3 and e4 expansion.",
        12: "Keep the c3 knight supported and prepare f3-e4.",
      },
    },
    {
      id: "vni-classical-oo",
      name: "Classical 4.Qc2 vs O-O",
      moves: ["d4", "Nf6", "c4", "e6", "Nc3", "Bb4", "Qc2", "O-O", "a3", "Bxc3+", "Qxc3", "b6", "Bg5"],
      notes: {
        6: "Defend c3 with the queen to keep your pawn structure pristine and eye e4.",
        8: "Force the dark-squared bishop to declare its intentions immediately.",
        12: "Pin the f6 knight right away to maximize the bishop pair.",
      },
    },
    {
      id: "vni-classical-d5",
      name: "Classical 4.Qc2 vs d5",
      moves: ["d4", "Nf6", "c4", "e6", "Nc3", "Bb4", "Qc2", "d5", "cxd5", "exd5", "Bg5", "h6", "Bh4"],
      notes: {
        8: "Open the c-file cleanly while keeping the c1 bishop active.",
        10: "Establish a powerful pin before Black organizes ...c5.",
      },
    },
    {
      id: "vni-classical-c5",
      name: "Classical 4.Qc2 vs c5",
      moves: ["d4", "Nf6", "c4", "e6", "Nc3", "Bb4", "Qc2", "c5", "dxc5", "O-O", "a3", "Bxc5", "Nf3"],
      notes: {
        8: "Snap off the c5 pawn cleanly to gain the d6 and c4 outposts later.",
        12: "Develop rapidly while controlling the open d-file.",
      },
    },
    {
      id: "vni-classical-nc6",
      name: "Classical vs Nc6",
      moves: ["d4", "Nf6", "c4", "e6", "Nc3", "Bb4", "Qc2", "Nc6", "Nf3", "d6", "Bd2", "O-O", "a3"],
      notes: {
        10: "Unpin c3 cleanly so Black cannot gain tricks against d4.",
        12: "Claim the bishop pair cleanly without accepting doubled pawns.",
      },
    },
    {
      id: "vni-samisch-mainline",
      name: "Samisch 4.a3 Mainline",
      moves: ["d4", "Nf6", "c4", "e6", "Nc3", "Bb4", "a3", "Bxc3+", "bxc3", "c5", "f3", "Nc6", "e4"],
      notes: {
        6: "Demand the bishop immediately and embrace the doubled pawns for massive central power.",
        10: "Prepare e4 and shield against ...Ne4 tricks cleanly.",
        12: "Build a broad central pawn wall backed by two unopposed bishops.",
      },
    },
    {
      id: "vni-samisch-b6",
      name: "Samisch 4.a3 vs b6",
      moves: ["d4", "Nf6", "c4", "e6", "Nc3", "Bb4", "a3", "Bxc3+", "bxc3", "b6", "f3", "Ba6", "e4"],
      notes: {
        12: "Ignore the c4 pin for now and claim the center while preparing Bd3 and Qe2.",
      },
    },
    {
      id: "vni-samisch-oo",
      name: "Samisch 4.a3 vs O-O + d5",
      moves: ["d4", "Nf6", "c4", "e6", "Nc3", "Bb4", "a3", "Bxc3+", "bxc3", "O-O", "f3", "d5", "cxd5"],
      notes: {
        12: "Exchange on d5 to undouble your c-pawns if Black recaptures with the pawn.",
      },
    },
    {
      id: "vni-kasparov-c5",
      name: "Kasparov 4.Nf3 vs c5",
      moves: ["d4", "Nf6", "c4", "e6", "Nc3", "Bb4", "Nf3", "c5", "g3", "cxd4", "Nxd4", "O-O", "Bg2"],
      notes: {
        6: "Keep c4/d4 tension fluid with the flexible Kasparov knight move.",
        8: "Fianchetto the king's bishop to dominate the h1-a8 diagonal.",
      },
    },
    {
      id: "vni-kasparov-b6",
      name: "Kasparov 4.Nf3 vs b6",
      moves: ["d4", "Nf6", "c4", "e6", "Nc3", "Bb4", "Nf3", "b6", "Bg5", "Bb7", "e3", "h6", "Bh4"],
      notes: {
        8: "Pin the knight immediately to contest the e4 square.",
        12: "Preserve the pin cleanly and prepare Bd3 and O-O.",
      },
    },
    {
      id: "vni-kasparov-d5",
      name: "Kasparov 4.Nf3 vs d5",
      moves: ["d4", "Nf6", "c4", "e6", "Nc3", "Bb4", "Nf3", "d5", "cxd5", "exd5", "Bg5", "h6", "Bh4"],
      notes: {
        10: "Activate your dark-squared bishop cleanly outside the pawn chain.",
      },
    },
    {
      id: "vni-f3-system-d5",
      name: "f3 System vs d5",
      moves: ["d4", "Nf6", "c4", "e6", "Nc3", "Bb4", "f3", "d5", "a3", "Bxc3+", "bxc3", "c5", "cxd5"],
      notes: {
        6: "Signal an immediate e4 pawn push and force Black to react centrally.",
        12: "Open the center so your bishop pair and e4 break roar into life.",
      },
    },
    {
      id: "vni-f3-system-c5",
      name: "f3 System vs c5",
      moves: ["d4", "Nf6", "c4", "e6", "Nc3", "Bb4", "f3", "c5", "d5", "b5", "e4", "O-O", "Nh3"],
      notes: {
        8: "Grab space immediately with d5 before Black takes on d4.",
        12: "Route the knight smoothly to f2 to reinforce e4 and clear the bishop.",
      },
    },
    {
      id: "vni-leningrad-bg5",
      name: "Leningrad 4.Bg5 Attack",
      moves: ["d4", "Nf6", "c4", "e6", "Nc3", "Bb4", "Bg5", "h6", "Bh4", "c5", "d5", "d6", "e3"],
      notes: {
        6: "Pin the knight aggressively on move four to create dynamic imbalances.",
        10: "Push forward to cramp Black's queenside development.",
      },
    },
    {
      id: "vni-romanishin-g3",
      name: "Romanishin 4.g3 Fianchetto",
      moves: ["d4", "Nf6", "c4", "e6", "Nc3", "Bb4", "g3", "O-O", "Bg2", "d5", "Nf3", "dxc4", "O-O"],
      notes: {
        6: "Steer straight into a Catalan-hybrid structure with deep positional pressure.",
        12: "Castle first and prepare Ne5 or Qa4 to win back the c4 pawn cleanly.",
      },
    },
  ],
};
