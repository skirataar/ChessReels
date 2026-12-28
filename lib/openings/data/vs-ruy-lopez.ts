import type { Opening } from "../types";

export const opening: Opening = {
  slug: "vs-ruy-lopez",
  name: "vs Ruy Lopez",
  eco: "C65",
  side: "b",
  category: "counter",
  difficulty: "Advanced",
  isFree: false,
  description:
    "Neutralize White's Spanish torture with the Berlin Wall, Marshall Attack, Open Spanish, Arkhangelsk, and Schliemann Gambit.",
  lines: [
    {
      id: "vrl-berlin-mainline",
      name: "Berlin Defense Mainline",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "Nf6", "O-O", "Nxe4", "d4", "Nd6", "Bxc6", "dxc6", "dxe5", "Nf5"],
      notes: {
        7: "Capture the e4 pawn cleanly knowing ...Nd6 returns it for active bishop play.",
        11: "Recapture away from the edge to open the d-file for your queen.",
      },
    },
    {
      id: "vrl-berlin-endgame",
      name: "Berlin Endgame Queen Trade",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "Nf6", "O-O", "Nxe4", "d4", "Nd6", "Bxc6", "dxc6", "dxe5", "Nf5", "Qxd8+", "Kxd8"],
      notes: {
        15: "Welcome the famous Berlin Wall endgame backed by your bishop pair.",
      },
    },
    {
      id: "vrl-anti-berlin-d3",
      name: "Berlin vs Anti-Berlin 4.d3",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "Nf6", "d3", "Bc5", "c3", "O-O", "O-O", "d6", "Nbd2", "a6"],
      notes: {
        7: "Activate the bishop straight onto c5 against White's quiet d3 choice.",
        13: "Question White's Spanish bishop cleanly after securing your king.",
      },
    },
    {
      id: "vrl-berlin-rio",
      name: "Berlin Rio de Janeiro",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "Nf6", "O-O", "Nxe4", "Re1", "Nd6", "Nxe5", "Be7", "Bf1", "Nxe5", "Rxe5", "O-O"],
      notes: {
        11: "Unpin the e-file calmly and prepare quick castling.",
        15: "Complete castling with effortless development and zero weaknesses.",
      },
    },
    {
      id: "vrl-morphy-closed-chigorin",
      name: "Morphy Closed Defense (d6)",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "a6", "Ba4", "Nf6", "O-O", "Be7", "Re1", "b5", "Bb3", "d6"],
      notes: {
        5: "Push the bishop back immediately so you can play ...b5 anytime.",
        13: "Reinforce e5 solidly and keep ...Na5 or ...O-O ready.",
      },
    },
    {
      id: "vrl-marshall-attack",
      name: "Marshall Attack (d5)",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "a6", "Ba4", "Nf6", "O-O", "Be7", "Re1", "b5", "Bb3", "O-O", "c3", "d5"],
      notes: {
        15: "Sacrifice the e5 pawn boldly for roaring kingside attacking initiative.",
      },
    },
    {
      id: "vrl-anti-marshall-a4",
      name: "vs Anti-Marshall 8.a4",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "a6", "Ba4", "Nf6", "O-O", "Be7", "Re1", "b5", "Bb3", "O-O", "a4", "Bb7"],
      notes: {
        15: "Defend b5 indirectly with the bishop while eyeing the long e4 diagonal.",
      },
    },
    {
      id: "vrl-anti-marshall-h3",
      name: "vs Anti-Marshall 8.h3",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "a6", "Ba4", "Nf6", "O-O", "Be7", "Re1", "b5", "Bb3", "O-O", "h3", "Bb7"],
      notes: {
        15: "Claim the a8-h1 diagonal immediately against e4.",
      },
    },
    {
      id: "vrl-open-spanish-mainline",
      name: "Open Spanish Mainline (d5 + Be6)",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "a6", "Ba4", "Nf6", "O-O", "Nxe4", "d4", "b5", "Bb3", "d5"],
      notes: {
        9: "Enter the dynamic Open Spanish by grabbing e4 on move five.",
        13: "Plant a pawn on d5 to cement the centralized e4 knight.",
      },
    },
    {
      id: "vrl-open-spanish-howell",
      name: "Open Spanish vs 9.Qe2",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "a6", "Ba4", "Nf6", "O-O", "Nxe4", "d4", "b5", "Bb3", "d5", "dxe5", "Be6"],
      notes: {
        15: "Guard d5 solidly and prepare active piece development with ...Be7.",
      },
    },
    {
      id: "vrl-open-spanish-nc5",
      name: "Open Spanish (Be6 + Nc5 Ideas)",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "a6", "Ba4", "Nf6", "O-O", "Nxe4", "Re1", "Nc5", "Bxc6", "dxc6"],
      notes: {
        11: "Attack the a4 bishop with tempo to neutralize White's e-file pin.",
      },
    },
    {
      id: "vrl-arkhangelsk-bb7",
      name: "Arkhangelsk Variation (Bb7 + Bc5)",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "a6", "Ba4", "Nf6", "O-O", "b5", "Bb3", "Bb7", "d3", "Bc5"],
      notes: {
        11: "Fianchetto early without wasting a tempo on ...Be7.",
        13: "Aim both bishops aggressively toward White's kingside.",
      },
    },
    {
      id: "vrl-neo-arkhangelsk-bc5",
      name: "Neo-Arkhangelsk (Bc5 + Bb6)",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "a6", "Ba4", "Nf6", "O-O", "b5", "Bb3", "Bc5", "c3", "d6", "d4", "Bb6"],
      notes: {
        15: "Keep the dark-squared bishop active on the a7-g1 diagonal.",
      },
    },
    {
      id: "vrl-schliemann-mainline",
      name: "Schliemann Gambit vs 4.Nc3",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "f5", "Nc3", "fxe4", "Nxe4", "d5", "Nxe5", "dxe4", "Nxc6", "Qd5"],
      notes: {
        5: "Counter-punch immediately on the kingside with the sharp Schliemann Gambit.",
        13: "Centralize the queen with double threats against c6 and b5.",
      },
    },
    {
      id: "vrl-schliemann-d3",
      name: "Schliemann vs Solid 4.d3",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "f5", "d3", "fxe4", "dxe4", "Nf6", "O-O", "Bc5", "Bxc6", "bxc6"],
      notes: {
        11: "Develop actively onto the a7-g1 diagonal before castling.",
      },
    },
    {
      id: "vrl-exchange-f6-bg4",
      name: "vs Exchange Lopez (f6 + Bg4)",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "a6", "Bxc6", "dxc6", "O-O", "f6", "d4", "Bg4", "dxe5", "Qxd1"],
      notes: {
        9: "Fortify e5 rock-solidly and free your bishops for rapid counterplay.",
        13: "Trade queens to enter a comfortable endgame with the bishop pair.",
      },
    },
    {
      id: "vrl-exchange-nc3-f6",
      name: "vs Exchange 5.Nc3 (f6)",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "a6", "Bxc6", "dxc6", "Nc3", "f6", "d4", "exd4", "Qxd4", "Qxd4"],
      notes: {
        13: "Simplify into a healthy endgame with two bishops.",
      },
    },
    {
      id: "vrl-modern-steinitz",
      name: "Modern Steinitz Deferred",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "a6", "Ba4", "d6", "c3", "Bd7", "d4", "g6", "O-O", "Bg7"],
      notes: {
        11: "Fianchetto the dark-squared bishop to target White's central pawns.",
      },
    },
  ],
};
