import type { Opening } from "../types";

export const opening: Opening = {
  slug: "vs-english-opening",
  name: "vs English Opening",
  eco: "A20",
  side: "b",
  category: "counter",
  difficulty: "Advanced",
  isFree: false,
  description:
    "Fight back dynamically against 1.c4 with the Reversed Sicilian, Symmetrical c5, Anglo-Indian, Four Knights, and Mikenas setups.",
  lines: [
    {
      id: "veo-reversed-sicilian-f5",
      name: "Reversed Sicilian (g6 + f5)",
      moves: ["c4", "e5", "Nc3", "Nc6", "g3", "g6", "Bg2", "Bg7", "d3", "d6", "Nf3", "f5"],
      notes: {
        1: "Claim central e5 space immediately and play a Sicilian with colors reversed.",
        11: "Expand on the kingside before White organizes b4-b5.",
      },
    },
    {
      id: "veo-reversed-sicilian-d5",
      name: "Reversed Dragon Central d5",
      moves: ["c4", "e5", "Nc3", "Nf6", "Nf3", "Nc6", "g3", "d5", "cxd5", "Nxd5", "Bg2", "Nb6"],
      notes: {
        7: "Blast open the center before White finishes their fianchetto.",
        11: "Drop back to b6 to preserve strong central presence.",
      },
    },
    {
      id: "veo-reversed-bb4-e4",
      name: "Reversed Sicilian vs e4 (Bb4)",
      moves: ["c4", "e5", "Nc3", "Nf6", "g3", "Bb4", "Bg2", "O-O", "Nf3", "e4", "Nd4", "Nc6"],
      notes: {
        9: "Gain tempo against the f3 knight before White castles.",
      },
    },
    {
      id: "veo-keres-bb4-d6",
      name: "Keres System vs 4.e4 (Bxc3)",
      moves: ["c4", "e5", "Nc3", "Nf6", "g3", "Bb4", "Bg2", "O-O", "e4", "Bxc3", "bxc3", "d6"],
      notes: {
        9: "Cash in on the doubled c-pawns before organizing ...c6 and ...d5.",
      },
    },
    {
      id: "veo-closed-e4-break",
      name: "Closed English Counter (f5 + e4)",
      moves: ["c4", "e5", "Nc3", "Nc6", "Nf3", "f5", "d4", "e4", "Nd2", "Nf6", "e3", "g6"],
      notes: {
        7: "Push past d4 to cramp White's kingside pieces.",
        11: "Prepare ...Bg7 and kingside castling cleanly.",
      },
    },
    {
      id: "veo-symmetrical-mainline",
      name: "Symmetrical c5 Fianchetto",
      moves: ["c4", "c5", "Nc3", "Nc6", "g3", "g6", "Bg2", "Bg7", "Nf3", "Nf6", "O-O", "O-O"],
      notes: {
        1: "Match White's c4 grip cleanly with the Symmetrical English.",
        11: "Castle swiftly while keeping ...d6 and ...a6 or ...d5 flexible.",
      },
    },
    {
      id: "veo-symmetrical-hedgehog",
      name: "Symmetrical Hedgehog (b6 + e6)",
      moves: ["c4", "c5", "Nf3", "Nf6", "Nc3", "e6", "g3", "b6", "Bg2", "Bb7", "O-O", "Be7"],
      notes: {
        7: "Fianchetto onto the long diagonal to contest White's g2 bishop.",
        11: "Build the ultra-resilient Hedgehog shell before breaking with ...d5 or ...b5.",
      },
    },
    {
      id: "veo-symmetrical-four-knights",
      name: "Symmetrical Four Knights (Bb4)",
      moves: ["c4", "c5", "Nc3", "Nf6", "Nf3", "Nc6", "d4", "cxd4", "Nxd4", "e6", "g3", "Bb4"],
      notes: {
        11: "Pin the c3 knight right away to target d4.",
      },
    },
    {
      id: "veo-symmetrical-ultra-d5",
      name: "Ultra-Symmetrical d5 Break",
      moves: ["c4", "c5", "Nc3", "Nf6", "Nf3", "d5", "cxd5", "Nxd5", "e4", "Nxc3", "bxc3", "g6"],
      notes: {
        5: "Challenge White's central ambitions immediately with ...d5.",
        11: "Fianchetto to pile pressure onto White's exposed d4-c3 squares.",
      },
    },
    {
      id: "veo-symmetrical-botvinnik",
      name: "Symmetrical e6 + Nge7 Setup",
      moves: ["c4", "c5", "g3", "g6", "Bg2", "Bg7", "Nc3", "Nc6", "e3", "e6", "Nge2", "Nge7"],
      notes: {
        11: "Prepare ...d5 with strong central knight backing.",
      },
    },
    {
      id: "veo-anglo-indian-d4",
      name: "Anglo-Indian Anti-Flohr (d5 + d4)",
      moves: ["c4", "Nf6", "Nc3", "e6", "e4", "d5", "e5", "d4", "exf6", "dxc3", "bxc3", "Qxf6"],
      notes: {
        7: "Counter-attack White's c3 knight instead of retreating passively.",
        11: "Recapture cleanly with active queen placement and ruined White queenside pawns.",
      },
    },
    {
      id: "veo-anglo-indian-kid",
      name: "King's Indian Setup vs English",
      moves: ["c4", "Nf6", "Nc3", "g6", "g3", "Bg7", "Bg2", "O-O", "Nf3", "d6", "O-O", "e5"],
      notes: {
        11: "Claim your share of the center cleanly with ...e5.",
      },
    },
    {
      id: "veo-anglo-indian-grunfeld",
      name: "Grunfeld Counter vs English",
      moves: ["c4", "Nf6", "Nc3", "d5", "cxd5", "Nxd5", "g3", "g6", "Bg2", "Nxc3", "bxc3", "Bg7"],
      notes: {
        9: "Trade on c3 to clear the long diagonal for your g7 bishop.",
      },
    },
    {
      id: "veo-anglo-indian-nimzo",
      name: "Nimzo Hybrid (Bb4 + b6)",
      moves: ["c4", "Nf6", "Nc3", "e6", "Nf3", "Bb4", "Qc2", "O-O", "a3", "Bxc3", "Qxc3", "b6"],
      notes: {
        11: "Fianchetto onto b7 to clamp down firmly on e4.",
      },
    },
    {
      id: "veo-four-knights-bb4",
      name: "Four Knights English (Bb4 + Qe7)",
      moves: ["c4", "e5", "Nc3", "Nf6", "Nf3", "Nc6", "e3", "Bb4", "Qc2", "Bxc3", "Qxc3", "Qe7"],
      notes: {
        11: "Guard e5 cleanly and prepare ...d5 or ...b6.",
      },
    },
    {
      id: "veo-mikenas-c5-counter",
      name: "vs Mikenas-Carls 3.e4 (c5)",
      moves: ["c4", "Nf6", "Nc3", "e6", "e4", "c5", "e5", "Ng8", "Nf3", "Nc6", "d4", "cxd4"],
      notes: {
        5: "Prevent e5 pressure from cramping you by fighting for d4.",
        11: "Open the c-file and prepare ...d6 to target e5.",
      },
    },
    {
      id: "veo-agincourt-qgd",
      name: "Agincourt QGD Setup (e6 + d5)",
      moves: ["c4", "e6", "Nc3", "d5", "d4", "Nf6", "Nf3", "Be7", "Bf4", "O-O", "e3", "Nbd7"],
      notes: {
        11: "Reach a rock-solid QGD posture with flexible ...c5 breaks ready.",
      },
    },
    {
      id: "veo-dutch-counter",
      name: "Dutch Setup vs English (f5)",
      moves: ["c4", "f5", "Nc3", "Nf6", "g3", "e6", "Bg2", "Be7", "Nf3", "O-O", "O-O", "d6"],
      notes: {
        11: "Keep e5 controlled and prepare ...Qe8-h5 or ...e5 breaks.",
      },
    },
  ],
};
