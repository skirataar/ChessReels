import type { Opening } from "../types";

export const opening: Opening = {
  slug: "vs-pirc",
  name: "vs Pirc",
  eco: "B09",
  side: "w",
  category: "counter",
  difficulty: "Advanced",
  isFree: false,
  description:
    "Overrun the Pirc and Modern Defenses using the Austrian Attack, 150 Attack, Byrne System, Classical, and Argentine setups.",
  lines: [
    {
      id: "vp-austrian-mainline",
      name: "Austrian Attack Mainline",
      moves: ["e4", "d6", "d4", "Nf6", "Nc3", "g6", "f4", "Bg7", "Nf3", "O-O", "Bd3", "Nc6", "O-O"],
      notes: {
        6: "Claim massive central space immediately with the three-pawn Austrian front.",
        10: "Point the bishop straight toward Black's castled kingside.",
        12: "Castle swiftly before pushing e5 or f5 to launch the attack.",
      },
    },
    {
      id: "vp-austrian-c5",
      name: "Austrian vs c5",
      moves: ["e4", "d6", "d4", "Nf6", "Nc3", "g6", "f4", "Bg7", "Nf3", "c5", "Bb5+", "Bd7", "e5"],
      notes: {
        10: "Disrupt Black's coordination with check before striking centrally.",
        12: "Seize space and kick the f6 knight awkwardly off its post.",
      },
    },
    {
      id: "vp-austrian-na6",
      name: "Austrian vs Na6 + c5",
      moves: ["e4", "d6", "d4", "Nf6", "Nc3", "g6", "f4", "Bg7", "Nf3", "O-O", "Bd3", "Na6", "O-O", "c5", "d5"],
      notes: {
        14: "Push past the flank break to deny Black's a6 knight useful central squares.",
      },
    },
    {
      id: "vp-austrian-e5-break",
      name: "Austrian Early 6.e5 Thrust",
      moves: ["e4", "d6", "d4", "Nf6", "Nc3", "g6", "f4", "Bg7", "Nf3", "O-O", "e5", "Nfd7", "h4"],
      notes: {
        10: "Drive the defender away right after castling.",
        12: "Send the h-pawn forward immediately to tear open the g6 shield.",
      },
    },
    {
      id: "vp-150-attack-mainline",
      name: "150 Attack Mainline",
      moves: ["e4", "d6", "d4", "Nf6", "Nc3", "g6", "Be3", "Bg7", "Qd2", "c6", "f3", "b5", "O-O-O"],
      notes: {
        6: "Set up the lethal Be3-Qd2 battery to eliminate the g7 fianchetto bishop.",
        10: "Shield against ...Ng4 and pave the way for g4-h4.",
        12: "Tuck the king safely on the queenside before storming Black's kingside.",
      },
    },
    {
      id: "vp-150-attack-c6",
      name: "150 Attack vs c6 + b5",
      moves: ["e4", "d6", "d4", "Nf6", "Nc3", "g6", "Be3", "c6", "Qd2", "b5", "Bd3", "Nbd7", "Nf3"],
      notes: {
        10: "Keep options open between O-O and O-O-O while protecting e4 firmly.",
        12: "Complete kingside development swiftly before Black expands on the flank.",
      },
    },
    {
      id: "vp-150-attack-bh6",
      name: "150 Attack Quick Bh6",
      moves: ["e4", "d6", "d4", "Nf6", "Nc3", "g6", "Be3", "Bg7", "Qd2", "O-O", "O-O-O", "Nc6", "Bh6"],
      notes: {
        12: "Trade off Black's strongest defender immediately after castling long.",
      },
    },
    {
      id: "vp-classical-bg4",
      name: "Classical Nf3 + Be2 vs Bg4",
      moves: ["e4", "d6", "d4", "Nf6", "Nc3", "g6", "Nf3", "Bg7", "Be2", "O-O", "O-O", "Bg4", "Be3"],
      notes: {
        8: "Choose the rock-solid Classical setup prioritizing quick castling and control.",
        12: "Reinforce d4 solidly before challenging the g4 bishop with Nd2 or h3.",
      },
    },
    {
      id: "vp-classical-c6-a4",
      name: "Classical vs c6 (a4 Clamp)",
      moves: ["e4", "d6", "d4", "Nf6", "Nc3", "g6", "Nf3", "Bg7", "Be2", "O-O", "O-O", "c6", "a4"],
      notes: {
        12: "Shut down ...b5 queenside expansion before Black ever gets started.",
      },
    },
    {
      id: "vp-classical-e5",
      name: "Classical vs e5 Endgame",
      moves: ["e4", "d6", "d4", "Nf6", "Nc3", "g6", "Nf3", "Bg7", "Be2", "O-O", "O-O", "e5", "dxe5", "dxe5", "Qxd8"],
      notes: {
        14: "Simplify into a favorable endgame where White targets c7 and controls d5.",
      },
    },
    {
      id: "vp-byrne-g5",
      name: "Byrne System vs h6",
      moves: ["e4", "d6", "d4", "Nf6", "Nc3", "g6", "Bg5", "Bg7", "Qd2", "h6", "Bh4", "g5", "Bg3"],
      notes: {
        6: "Pin early and invite Black to weaken their kingside pawns.",
        12: "Drop back cleanly after provoking permanent dark-square holes around Black's king.",
      },
    },
    {
      id: "vp-byrne-oo",
      name: "Byrne System vs O-O",
      moves: ["e4", "d6", "d4", "Nf6", "Nc3", "g6", "Bg5", "Bg7", "Qd2", "O-O", "O-O-O", "c6", "f3"],
      notes: {
        10: "Castle queenside with immediate central rook pressure and Bh6 threats.",
      },
    },
    {
      id: "vp-be3-nge2",
      name: "Flexible Be3 + Nge2 Setup",
      moves: ["e4", "d6", "d4", "Nf6", "Nc3", "g6", "Be3", "c6", "f3", "Nbd7", "Qd2", "b5", "Nge2"],
      notes: {
        12: "Keep the bishop flexible while routing the knight to f4 or g3.",
      },
    },
    {
      id: "vp-bc4-qe2",
      name: "Aggressive Bc4 + Qe2 (e5)",
      moves: ["e4", "d6", "d4", "Nf6", "Nc3", "g6", "Bc4", "Bg7", "Qe2", "Nc6", "e5", "Nd7", "Nf3"],
      notes: {
        8: "Support an immediate e5 central thrust while clearing O-O-O.",
        10: "Blast the center open before Black has time to castle.",
      },
    },
    {
      id: "vp-argentine-g3",
      name: "Argentine Fianchetto (g3 + Nge2)",
      moves: ["e4", "d6", "d4", "Nf6", "Nc3", "g6", "g3", "Bg7", "Bg2", "O-O", "Nge2", "e5", "h3"],
      notes: {
        6: "Mirror Black's fianchetto to fight on the light squares with e4-d4 intact.",
        12: "Prevent ...Bg4 pins cleanly while preparing Be3 and Qd2.",
      },
    },
    {
      id: "vp-h3-system",
      name: "Patient h3 + Be3 Setup",
      moves: ["e4", "d6", "d4", "Nf6", "Nc3", "g6", "h3", "Bg7", "Be3", "O-O", "Qd2", "e5", "Nf3"],
      notes: {
        6: "Take away ...Bg4 early so your development flows with zero annoyance.",
        12: "Hold the center comfortably and prepare Bh6 or O-O-O.",
      },
    },
    {
      id: "vp-anti-modern-averbakh",
      name: "Averbakh vs Modern Move Order",
      moves: ["e4", "g6", "d4", "Bg7", "c4", "d6", "Nc3", "Nf6", "Be2", "O-O", "Bg5", "c5", "d5"],
      notes: {
        4: "Punish Black's delayed ...Nf6 by grabbing c4 space for a full Maroczy/KID clamp.",
        12: "Lock the center down with lasting queenside and central space.",
      },
    },
    {
      id: "vp-anti-modern-150",
      name: "150 Attack vs Modern (a6 + b5)",
      moves: ["e4", "g6", "d4", "Bg7", "Nc3", "d6", "Be3", "a6", "Qd2", "b5", "f3", "Bb7", "O-O-O"],
      notes: {
        12: "Castle opposite sides confidently and launch h4-h5 against Black's fianchetto.",
      },
    },
  ],
};
