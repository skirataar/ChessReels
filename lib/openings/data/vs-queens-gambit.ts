import type { Opening } from "../types";

export const opening: Opening = {
  slug: "vs-queens-gambit",
  name: "vs Queen's Gambit",
  eco: "D30",
  side: "b",
  category: "counter",
  difficulty: "Advanced",
  isFree: false,
  description:
    "Meet 1.d4 d5 2.c4 with confidence using the QGD Orthodox, QGA, Tartakower, Ragozin, Tarrasch, and Albin Countergambit.",
  lines: [
    {
      id: "vqg-orthodox-mainline",
      name: "QGD Orthodox Mainline",
      moves: ["d4", "d5", "c4", "e6", "Nc3", "Nf6", "Bg5", "Be7", "e3", "O-O", "Nf3", "Nbd7", "Rc1", "c6"],
      notes: {
        7: "Break the f6 pin immediately and prepare quick castling.",
        11: "Keep the c-pawn free to support d5 or launch ...c5 later.",
        13: "Fortify d5 solidly before freeing the c8 bishop with ...dxc4 or ...Ne4.",
      },
    },
    {
      id: "vqg-capablanca-freeing",
      name: "QGD Capablanca Freeing Maneuver",
      moves: ["d4", "d5", "c4", "e6", "Nc3", "Nf6", "Bg5", "Be7", "e3", "O-O", "Nf3", "Nbd7", "Bd3", "dxc4", "Bxc4", "Nd5"],
      notes: {
        15: "Exchange minor pieces via d5 to eliminate your cramped queenside bishop problem.",
      },
    },
    {
      id: "vqg-tartakower-b6",
      name: "QGD Tartakower Variation",
      moves: ["d4", "d5", "c4", "e6", "Nc3", "Nf6", "Bg5", "Be7", "e3", "O-O", "Nf3", "h6", "Bh4", "b6"],
      notes: {
        11: "Force the bishop to declare itself before fianchettoing.",
        13: "Activate your light-squared bishop cleanly on b7.",
      },
    },
    {
      id: "vqg-lasker-ne4",
      name: "QGD Lasker Defense (Ne4)",
      moves: ["d4", "d5", "c4", "e6", "Nc3", "Nf6", "Bg5", "Be7", "e3", "O-O", "Nf3", "h6", "Bh4", "Ne4"],
      notes: {
        13: "Offer piece trades right away to relieve all spatial cramping.",
      },
    },
    {
      id: "vqg-exchange-bf5",
      name: "vs QGD Exchange (Bf5)",
      moves: ["d4", "d5", "c4", "e6", "Nc3", "Nf6", "cxd5", "exd5", "Bg5", "c6", "e3", "Bf5", "Qf3", "Bg6"],
      notes: {
        11: "Develop your light-squared bishop outside the pawn chain once White closes e3.",
        13: "Step back calmly and keep control of the key b1-h7 diagonal.",
      },
    },
    {
      id: "vqg-exchange-bd3",
      name: "vs QGD Exchange (Nbd7)",
      moves: ["d4", "d5", "c4", "e6", "Nc3", "Nf6", "cxd5", "exd5", "Bg5", "Be7", "e3", "c6", "Bd3", "Nbd7"],
      notes: {
        13: "Route the knight to f8-g6 or e4 to neutralize White's minority attack.",
      },
    },
    {
      id: "vqg-qga-mainline",
      name: "QGA Classical Mainline",
      moves: ["d4", "d5", "c4", "dxc4", "Nf3", "Nf6", "e3", "e6", "Bxc4", "c5", "O-O", "a6", "Qe2", "b5"],
      notes: {
        9: "Strike back against White's d4 center immediately.",
        13: "Gain queenside space with tempo and fianchetto on b7.",
      },
    },
    {
      id: "vqg-qga-a4-nc6",
      name: "QGA vs 7.a4 Restraint",
      moves: ["d4", "d5", "c4", "dxc4", "e3", "Nf6", "Bxc4", "e6", "Nf3", "c5", "O-O", "a6", "a4", "Nc6"],
      notes: {
        13: "Put immediate central pressure on d4 and exploit the hole on b4.",
      },
    },
    {
      id: "vqg-qga-e4-strike",
      name: "QGA vs Aggressive 3.e4",
      moves: ["d4", "d5", "c4", "dxc4", "e4", "e5", "Nf3", "exd4", "Bxc4", "Nc6", "O-O", "Be6"],
      notes: {
        5: "Challenge White's bold center right away with ...e5.",
        11: "Blockade the c4 bishop and catch up effortlessly in development.",
      },
    },
    {
      id: "vqg-albin-mainline",
      name: "Albin Countergambit Mainline",
      moves: ["d4", "d5", "c4", "e5", "dxe5", "d4", "Nf3", "Nc6", "g3", "Be6", "Nbd2", "Qd7", "Bg2", "O-O-O"],
      notes: {
        5: "Drive a cramping wedge into White's camp on d4.",
        13: "Castle queenside and ramp up pressure along the open d-file.",
      },
    },
    {
      id: "vqg-albin-lasker-trap",
      name: "Albin Lasker Underpromotion Trap",
      moves: ["d4", "d5", "c4", "e5", "dxe5", "d4", "e3", "Bb4+", "Bd2", "dxe3", "Bxb4", "exf2+", "Ke2", "fxg1=N+"],
      notes: {
        9: "Ignore the b4 bishop to launch a vicious tactical check.",
        13: "Underpromote to a knight with check, avoiding Qxg1 and winning cleanly.",
      },
    },
    {
      id: "vqg-tarrasch-mainline",
      name: "Tarrasch Defense Mainline",
      moves: ["d4", "d5", "c4", "e6", "Nc3", "c5", "cxd5", "exd5", "Nf3", "Nc6", "g3", "Nf6", "Bg2", "Be7"],
      notes: {
        5: "Play actively for free piece play in the center even at the cost of an IQP.",
        13: "Prepare quick castling before mobilizing ...c4 or ...Bg4.",
      },
    },
    {
      id: "vqg-tarrasch-swedish",
      name: "Tarrasch Swedish c4 Wedge",
      moves: ["d4", "d5", "c4", "e6", "Nc3", "c5", "cxd5", "exd5", "Nf3", "Nc6", "g3", "c4", "Bg2", "Bb4"],
      notes: {
        11: "Lock down the queenside dark squares and stop White's b3-c4 play.",
      },
    },
    {
      id: "vqg-ragozin-dxc4",
      name: "Ragozin Defense Sharp dxc4",
      moves: ["d4", "d5", "c4", "e6", "Nc3", "Nf6", "Nf3", "Bb4", "Bg5", "dxc4", "e4", "c5"],
      notes: {
        7: "Pin the c3 knight to create immediate dynamic tension.",
        11: "Counter-strike the center before White consolidates e4-d4.",
      },
    },
    {
      id: "vqg-ragozin-g5",
      name: "Ragozin vs 5.cxd5 (h6 + g5)",
      moves: ["d4", "d5", "c4", "e6", "Nc3", "Nf6", "Nf3", "Bb4", "cxd5", "exd5", "Bg5", "h6", "Bh4", "g5"],
      notes: {
        13: "Break the pin boldly and prepare ...Ne4 to seize the dark squares.",
      },
    },
    {
      id: "vqg-vienna-variation",
      name: "Vienna Variation (dxc4 + Bb4)",
      moves: ["d4", "d5", "c4", "e6", "Nc3", "Nf6", "Nf3", "dxc4", "e4", "Bb4", "Bg5", "c5", "Bxc4", "cxd4"],
      notes: {
        9: "Counter-attack e4 immediately using the pin.",
        13: "Rip the center open while White's king has not castled yet.",
      },
    },
    {
      id: "vqg-chigorin-counter",
      name: "Chigorin Defense (Nc6)",
      moves: ["d4", "d5", "c4", "Nc6", "Nc3", "Nf6", "Nf3", "Bg4", "cxd5", "Nxd5", "e4", "Bxf3", "gxf3", "Nb6"],
      notes: {
        7: "Target d4 immediately with rapid piece pressure.",
        11: "Damage White's kingside pawns before retreating to safety.",
      },
    },
    {
      id: "vqg-semi-tarrasch-solid",
      name: "Semi-Tarrasch Center Break",
      moves: ["d4", "d5", "c4", "e6", "Nf3", "Nf6", "Nc3", "c5", "cxd5", "Nxd5", "e3", "Nc6", "Bd3", "Be7"],
      notes: {
        9: "Recapture with the knight to keep your pawn structure clean and active.",
      },
    },
  ],
};
