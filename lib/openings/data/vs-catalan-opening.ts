import type { Opening } from "../types";

export const opening: Opening = {
  slug: "vs-catalan-opening",
  name: "vs Catalan Opening",
  eco: "E04",
  side: "b",
  category: "counter",
  difficulty: "Advanced",
  isFree: false,
  description:
    "Neutralize White's long-diagonal Catalan pressure with the Open dxc4, Closed Be7, Bb4+ check lines, early c5 breaks, and b5 holds.",
  lines: [
    {
      id: "vca-open-be7",
      name: "Open Catalan Safe (Be7 + O-O)",
      moves: ["d4", "Nf6", "c4", "e6", "g3", "d5", "Bg2", "dxc4", "Nf3", "Be7", "O-O", "O-O"],
      notes: {
        7: "Capture on c4 cleanly to force White's queen or knight to spend tempo winning it back.",
        11: "Complete castling smoothly before counter-attacking with ...c5.",
      },
    },
    {
      id: "vca-open-a6-b5",
      name: "Open Catalan a6 + b5 Clamp",
      moves: ["d4", "Nf6", "c4", "e6", "g3", "d5", "Bg2", "dxc4", "Nf3", "a6", "O-O", "b5", "Ne5", "Nd5"],
      notes: {
        11: "Cling to the extra c4 pawn dynamically while challenging White's diagonal.",
        13: "Block the Catalan bishop right on d5 with strong central support.",
      },
    },
    {
      id: "vca-open-c5-break",
      name: "Open Catalan Early c5",
      moves: ["d4", "Nf6", "c4", "e6", "g3", "d5", "Bg2", "dxc4", "Nf3", "c5", "O-O", "Nc6", "dxc5", "Qxd1"],
      notes: {
        9: "Strike the center immediately to give back c4 for effortless piece activity.",
        13: "Simplify into a rock-solid, balanced queenless middlegame.",
      },
    },
    {
      id: "vca-open-nc6-bb4",
      name: "Open Catalan Nc6 + Bb4+",
      moves: ["d4", "Nf6", "c4", "e6", "g3", "d5", "Bg2", "dxc4", "Nf3", "Nc6", "Qa4", "Bb4+", "Bd2", "Nd5"],
      notes: {
        11: "Insert check to disrupt White's smooth queen recapture.",
        13: "Centralize strongly and defend b4 at the same time.",
      },
    },
    {
      id: "vca-open-qa4-nbd7",
      name: "Open Catalan vs 5.Qa4+ (c5)",
      moves: ["d4", "Nf6", "c4", "e6", "g3", "d5", "Bg2", "dxc4", "Qa4+", "Nbd7", "Qxc4", "a6", "Qc2", "c5"],
      notes: {
        13: "Break immediately in the center once White's queen retreats.",
      },
    },
    {
      id: "vca-open-b5-hold",
      name: "Open Catalan Pure b5 Hold",
      moves: ["d4", "Nf6", "c4", "e6", "g3", "d5", "Bg2", "dxc4", "Nf3", "b5", "a4", "c6", "axb5", "cxb5"],
      notes: {
        11: "Defend the queenside pawn chain solidly before playing ...Bb7.",
      },
    },
    {
      id: "vca-closed-be7-c6",
      name: "Closed Catalan Mainline (Nbd7 + c6)",
      moves: ["d4", "Nf6", "c4", "e6", "g3", "d5", "Bg2", "Be7", "Nf3", "O-O", "O-O", "Nbd7", "Qc2", "c6"],
      notes: {
        13: "Fortify d5 like a rock and prepare ...b6 followed by ...Bb7.",
      },
    },
    {
      id: "vca-closed-b6-bb7",
      name: "Closed Catalan Fianchetto (b6)",
      moves: ["d4", "Nf6", "c4", "e6", "g3", "d5", "Bg2", "Be7", "Nf3", "O-O", "O-O", "b6", "Nc3", "Bb7"],
      notes: {
        13: "Neutralize the Catalan bishop head-on across the a8-h1 diagonal.",
      },
    },
    {
      id: "vca-closed-c6-b6",
      name: "Closed Catalan Solid Wall",
      moves: ["d4", "Nf6", "c4", "e6", "g3", "d5", "Bg2", "Be7", "Nf3", "O-O", "O-O", "c6", "Qc2", "b6"],
      notes: {
        13: "Shut down e4 breaks while getting ready for ...Bb7 and ...c5.",
      },
    },
    {
      id: "vca-closed-dxc4-a6",
      name: "Delayed Open Catalan (a6)",
      moves: ["d4", "Nf6", "c4", "e6", "g3", "d5", "Bg2", "Be7", "Nf3", "O-O", "O-O", "dxc4", "Qc2", "a6"],
      notes: {
        13: "Prepare ...b5 with tempo and claim the queenside light squares.",
      },
    },
    {
      id: "vca-bb4-check-be7",
      name: "Bb4+ Check Line (Be7)",
      moves: ["d4", "Nf6", "c4", "e6", "g3", "d5", "Bg2", "Bb4+", "Bd2", "Be7", "Nf3", "O-O", "O-O", "c6"],
      notes: {
        7: "Lure White's dark-squared bishop to d2 where it blocks the d-file.",
        13: "Transition smoothly into a favorable Closed Catalan structure.",
      },
    },
    {
      id: "vca-bb4-bxd2-trade",
      name: "Bb4+ Check Bishop Trade",
      moves: ["d4", "Nf6", "c4", "e6", "g3", "d5", "Bg2", "Bb4+", "Bd2", "Bxd2+", "Qxd2", "O-O", "Nf3", "c6"],
      notes: {
        9: "Eliminate one pair of bishops early to ease spatial defense.",
      },
    },
    {
      id: "vca-bb4-nd2-b6",
      name: "Bb4+ vs 5.Nd2 (b6)",
      moves: ["d4", "Nf6", "c4", "e6", "g3", "d5", "Bg2", "Bb4+", "Nd2", "O-O", "Ngf3", "b6", "O-O", "Bb7"],
      notes: {
        13: "Fianchetto effortlessly while White's d2 knight blocks the c1 bishop.",
      },
    },
    {
      id: "vca-early-c5-d4",
      name: "Early c5 Break (e5 + d4)",
      moves: ["d4", "Nf6", "c4", "e6", "g3", "c5", "Nf3", "cxd4", "Nxd4", "d5", "Bg2", "e5", "Nf3", "d4"],
      notes: {
        5: "Challenge White's Catalan move order immediately before playing ...d5.",
        13: "Seize central space cleanly and drive the knight away.",
      },
    },
    {
      id: "vca-early-c5-dxc4",
      name: "Early c5 vs 4.Bg2 (dxc4)",
      moves: ["d4", "Nf6", "c4", "e6", "g3", "d5", "Bg2", "c5", "Nf3", "Nc6", "O-O", "dxc4", "Qa4", "cxd4"],
      notes: {
        13: "Stay active in the center with open lines for all minor pieces.",
      },
    },
    {
      id: "vca-modern-benoni-catalan",
      name: "Benoni Structure vs Catalan",
      moves: ["d4", "Nf6", "c4", "e6", "g3", "c5", "d5", "exd5", "cxd5", "d6", "Nc3", "g6", "Bg2", "Bg7"],
      notes: {
        13: "Aim the dark-squared bishop straight down the h8-a1 diagonal.",
      },
    },
    {
      id: "vca-slav-catalan-b5",
      name: "Slav Catalan Hold (b5 + Bb7)",
      moves: ["d4", "d5", "c4", "e6", "Nf3", "c6", "g3", "Nf6", "Bg2", "dxc4", "O-O", "b5", "Ne5", "Bb7"],
      notes: {
        11: "Back up the extra c4 pawn solidly with both c6 and b5.",
        13: "Contest the long diagonal immediately with your light-squared bishop.",
      },
    },
    {
      id: "vca-kid-vs-catalan",
      name: "King's Indian Setup vs Catalan",
      moves: ["d4", "Nf6", "c4", "g6", "g3", "Bg7", "Bg2", "O-O", "Nf3", "d6", "O-O", "Nc6", "Nc3", "e5"],
      notes: {
        13: "Strike the center with ...e5 to blunt White's fianchetto.",
      },
    },
  ],
};
