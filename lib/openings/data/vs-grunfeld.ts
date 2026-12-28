import type { Opening } from "../types";

export const opening: Opening = {
  slug: "vs-grunfeld",
  name: "vs Grünfeld",
  eco: "D85",
  side: "w",
  category: "counter",
  difficulty: "Advanced",
  isFree: false,
  description:
    "Dismantle Black's Grünfeld counterplay with the Modern Exchange Rb1/Bc4, Russian Qb3, Fianchetto, Anti-Grünfeld f3, and Bf4 systems.",
  lines: [
    {
      id: "vg-modern-exchange-rb1",
      name: "Modern Exchange (Nf3 + Rb1)",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "d5", "cxd5", "Nxd5", "e4", "Nxc3", "bxc3", "Bg7", "Nf3", "c5", "Rb1"],
      notes: {
        8: "Seize the full center immediately after the exchange.",
        14: "Sidestep the h8-a1 diagonal pin and take over the half-open b-file.",
      },
    },
    {
      id: "vg-modern-exchange-rc1",
      name: "Modern Exchange (Be3 + Rc1)",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "d5", "cxd5", "Nxd5", "e4", "Nxc3", "bxc3", "Bg7", "Be3", "c5", "Rc1"],
      notes: {
        12: "Overprotect d4 firmly before activating your rooks.",
        14: "Step off the long diagonal while eyeing the c-file.",
      },
    },
    {
      id: "vg-classical-exchange-ne2",
      name: "Classical Exchange (Bc4 + Ne2)",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "d5", "cxd5", "Nxd5", "e4", "Nxc3", "bxc3", "Bg7", "Bc4", "c5", "Ne2"],
      notes: {
        14: "Shield d4 without blocking the bishop or allowing ...Bg4 pins on f3.",
      },
    },
    {
      id: "vg-exchange-qa4-qa3",
      name: "Exchange Disruption (Qa4+ + Qa3)",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "d5", "cxd5", "Nxd5", "e4", "Nxc3", "bxc3", "Bg7", "Qa4+", "Bd7", "Qa3"],
      notes: {
        12: "Provoke an awkward block before cutting off Black's queenside.",
        14: "Halt ...c5 ideas cleanly from a3.",
      },
    },
    {
      id: "vg-exchange-h4-h5",
      name: "Sharp Exchange (h4 + h5)",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "d5", "cxd5", "Nxd5", "e4", "Nxc3", "bxc3", "Bg7", "h4", "c5", "h5"],
      notes: {
        12: "Launch an immediate flank attack straight at Black's fianchettoed king.",
      },
    },
    {
      id: "vg-russian-qb3-mainline",
      name: "Russian System (Qb3 + Be3)",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "d5", "Nf3", "Bg7", "Qb3", "dxc4", "Qxc4", "O-O", "e4", "Bg4", "Be3"],
      notes: {
        8: "Put immediate pressure on d5 to force Black to yield the center.",
        14: "Cement d4 cleanly while preserving strong central control.",
      },
    },
    {
      id: "vg-russian-vs-a6",
      name: "Russian System vs Prins a6",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "d5", "Nf3", "Bg7", "Qb3", "dxc4", "Qxc4", "O-O", "e4", "a6", "Bf4"],
      notes: {
        14: "Target c7 immediately to discourage ...b5.",
      },
    },
    {
      id: "vg-russian-vs-na6",
      name: "Russian System vs Hungarian Na6",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "d5", "Nf3", "Bg7", "Qb3", "dxc4", "Qxc4", "O-O", "e4", "Na6", "Be2"],
      notes: {
        14: "Prepare quick castling before challenging Black's queenside.",
      },
    },
    {
      id: "vg-russian-vs-b6",
      name: "Russian System vs b6 (Bf4)",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "d5", "Nf3", "Bg7", "Qb3", "dxc4", "Qxc4", "O-O", "e4", "b6", "Bf4"],
      notes: {
        14: "Strike at c7 immediately while Black's bishop prepares ...Ba6.",
      },
    },
    {
      id: "vg-fianchetto-mainline",
      name: "Fianchetto Bg2 (O-O + Nc3)",
      moves: ["d4", "Nf6", "c4", "g6", "Nf3", "Bg7", "g3", "d5", "Bg2", "O-O", "cxd5", "Nxd5", "O-O", "Nb6", "Nc3"],
      notes: {
        14: "Develop cleanly and get ready to push e4 with central dominance.",
      },
    },
    {
      id: "vg-fianchetto-c6-nh4",
      name: "Fianchetto vs c6 (Nbd2 + Nh4)",
      moves: ["d4", "Nf6", "c4", "g6", "g3", "Bg7", "Bg2", "d5", "Nf3", "O-O", "O-O", "c6", "Nbd2", "Bf5", "Nh4"],
      notes: {
        14: "Challenge Black's active bishop immediately to seize e4 later.",
      },
    },
    {
      id: "vg-fianchetto-na3-nxc4",
      name: "Fianchetto Gambit Recovery (Na3)",
      moves: ["d4", "Nf6", "c4", "g6", "Nf3", "Bg7", "g3", "d5", "Bg2", "O-O", "O-O", "dxc4", "Na3", "c5", "Nxc4"],
      notes: {
        14: "Recapture cleanly with an active knight eye on e5.",
      },
    },
    {
      id: "vg-anti-grunfeld-f3",
      name: "Anti-Grunfeld 3.f3 Endgame",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "d5", "f3", "c5", "cxd5", "Nxd5", "dxc5", "Nxc3", "Qxd8+", "Kxd8", "bxc3"],
      notes: {
        6: "Side-step main exchange theory and prepare a gigantic e4 center.",
      },
    },
    {
      id: "vg-anti-grunfeld-e6",
      name: "Anti-Grunfeld 3.f3 vs e6",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "d5", "f3", "e6", "e4", "dxe4", "fxe4", "Bb4", "Qd3"],
      notes: {
        8: "Establish an unopposed central duo.",
        12: "Guard e4 and prepare Bg5 or O-O-O.",
      },
    },
    {
      id: "vg-bf4-system-rc1",
      name: "4.Bf4 System (Rc1 + cxd5)",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "d5", "Bf4", "Bg7", "e3", "O-O", "Rc1", "c5", "dxc5", "Qa5", "cxd5"],
      notes: {
        14: "Open the center confidently with superior piece coordination.",
      },
    },
    {
      id: "vg-bf4-vs-c6",
      name: "4.Bf4 vs Solid c6",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "d5", "Bf4", "Bg7", "e3", "c6", "Nf3", "O-O", "Bd3"],
      notes: {
        12: "Aim straight toward Black's kingside before castling.",
      },
    },
    {
      id: "vg-bg5-rb1",
      name: "4.Bg5 System (Bh4 + Rb1)",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "d5", "Bg5", "Ne4", "Bh4", "Nxc3", "bxc3", "dxc4", "e3", "Be6", "Rb1"],
      notes: {
        14: "Target b7 immediately while Black tries to hold c4.",
      },
    },
    {
      id: "vg-kemeri-b4",
      name: "Solid e3 + b4 Expansion",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "d5", "e3", "Bg7", "Nf3", "O-O", "b4", "c6", "Bb2"],
      notes: {
        10: "Clamp down on ...c5 ideas while grabbing queenside space.",
      },
    },
  ],
};
