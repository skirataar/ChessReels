import type { Opening } from "../types";

export const opening: Opening = {
  slug: "vs-petroff",
  name: "vs Petroff",
  eco: "C43",
  side: "w",
  category: "counter",
  difficulty: "Advanced",
  isFree: false,
  description:
    "Crack Black's symmetrical Petroff Defense using the Modern Attack 3.d4, Nimzowitsch Nc3, Classical c4, and clean Stafford Gambit refutations.",
  lines: [
    {
      id: "vp-modern-attack-mainline",
      name: "Modern Attack 3.d4 (c4)",
      moves: ["e4", "e5", "Nf3", "Nf6", "d4", "Nxe4", "Bd3", "d5", "Nxe5", "Nd7", "Nxd7", "Bxd7", "O-O", "Bd6", "c4"],
      notes: {
        4: "Strike the center immediately to grab open files and rapid development.",
        14: "Undermine Black's d5 anchor right away.",
      },
    },
    {
      id: "vp-modern-vs-exd4",
      name: "Modern Attack vs exd4 (Qf4)",
      moves: ["e4", "e5", "Nf3", "Nf6", "d4", "exd4", "e5", "Ne4", "Qxd4", "d5", "exd6", "Nxd6", "Nc3", "Nc6", "Qf4"],
      notes: {
        14: "Tuck the queen safely on f4 while keeping a strong lead in development.",
      },
    },
    {
      id: "vp-modern-vs-be7",
      name: "Modern Attack vs Be7 (c4)",
      moves: ["e4", "e5", "Nf3", "Nf6", "d4", "Nxe4", "Bd3", "d5", "Nxe5", "Be7", "O-O", "O-O", "c4"],
      notes: {
        12: "Attack d5 before Black consolidates with ...c6.",
      },
    },
    {
      id: "vp-classical-c4",
      name: "Classical 3.Nxe5 Mainline (c4)",
      moves: ["e4", "e5", "Nf3", "Nf6", "Nxe5", "d6", "Nf3", "Nxe4", "d4", "d5", "Bd3", "Nc6", "O-O", "Be7", "c4"],
      notes: {
        14: "Apply immediate pressure on d5 and the e4 knight.",
      },
    },
    {
      id: "vp-classical-qe2",
      name: "5.Qe2 Simplification",
      moves: ["e4", "e5", "Nf3", "Nf6", "Nxe5", "d6", "Nf3", "Nxe4", "Qe2", "Qe7", "d3", "Nf6", "Bg5", "Qxe2+", "Bxe2"],
      notes: {
        8: "Pin the knight immediately to force queens off or gain development tempo.",
      },
    },
    {
      id: "vp-classical-bd6-c4",
      name: "Classical vs Marshall Bd6",
      moves: ["e4", "e5", "Nf3", "Nf6", "Nxe5", "d6", "Nf3", "Nxe4", "d4", "d5", "Bd3", "Bd6", "O-O", "O-O", "c4"],
      notes: {
        14: "Challenge the center immediately while keeping Nc3 and Re1 ready.",
      },
    },
    {
      id: "vp-nimzowitsch-nc3-qd2",
      name: "Nimzowitsch 5.Nc3 (Be3 + Qd2)",
      moves: ["e4", "e5", "Nf3", "Nf6", "Nxe5", "d6", "Nf3", "Nxe4", "Nc3", "Nxc3", "dxc3", "Be7", "Be3", "O-O", "Qd2"],
      notes: {
        10: "Open both bishop diagonals to prepare effortless queenside castling.",
        14: "Link your rooks and gear up for O-O-O.",
      },
    },
    {
      id: "vp-nimzowitsch-ooo",
      name: "Nimzowitsch Attack O-O-O",
      moves: ["e4", "e5", "Nf3", "Nf6", "Nxe5", "d6", "Nf3", "Nxe4", "Nc3", "Nxc3", "dxc3", "Be7", "Bf4", "Nc6", "Qd2"],
      notes: {
        12: "Control e5 and guard the kingside before castling long.",
      },
    },
    {
      id: "vp-nimzowitsch-nd7",
      name: "Nimzowitsch vs Nd7",
      moves: ["e4", "e5", "Nf3", "Nf6", "Nxe5", "d6", "Nf3", "Nxe4", "Nc3", "Nxc3", "dxc3", "Be7", "Be3", "Nd7", "Qd2"],
      notes: {
        14: "Prepare O-O-O and launch h4-h5 on the kingside.",
      },
    },
    {
      id: "vp-refute-stafford-c3-d4",
      name: "Refuting Stafford (d3 + c3 + d4)",
      moves: ["e4", "e5", "Nf3", "Nf6", "Nxe5", "Nc6", "Nxc6", "dxc6", "d3", "Bc5", "Be2", "h5", "c3", "Ng4", "d4"],
      notes: {
        10: "Develop quietly and stay completely immune to ...Ng4 tricks.",
        14: "Kick the c5 bishop with tempo and seize a rock-solid extra pawn.",
      },
    },
    {
      id: "vp-refute-stafford-h3",
      name: "Refuting Stafford (Nc3 + h3 + d3)",
      moves: ["e4", "e5", "Nf3", "Nf6", "Nxe5", "Nc6", "Nxc6", "dxc6", "Nc3", "Bc5", "h3", "Qd4", "Qe2", "Be6", "d3"],
      notes: {
        10: "Shut down ...Ng4 cold before completing smooth development.",
        14: "Defend everything cleanly and keep your extra pawn securely.",
      },
    },
    {
      id: "vp-refute-stafford-f3",
      name: "Refuting Stafford Fortress (f3 + g3)",
      moves: ["e4", "e5", "Nf3", "Nf6", "Nxe5", "Nc6", "Nxc6", "dxc6", "d3", "Bc5", "f3", "Nh5", "g3", "Qd4", "Qe2"],
      notes: {
        10: "Build an unbreakable f3-e4 wall against Black's bishop and knight.",
        14: "Defend f2 and c2 solidly while trading down any threats.",
      },
    },
    {
      id: "vp-refute-stafford-e5",
      name: "Refuting Stafford with 5.e5",
      moves: ["e4", "e5", "Nf3", "Nf6", "Nxe5", "Nc6", "Nxc6", "dxc6", "e5", "Ne4", "Qf3", "Ng5", "Qg3"],
      notes: {
        10: "Develop with tempo against the centralized knight.",
      },
    },
    {
      id: "vp-cochrane-gambit-attack",
      name: "Cochrane Gambit Attack (Nxf7)",
      moves: ["e4", "e5", "Nf3", "Nf6", "Nxe5", "d6", "Nxf7", "Kxf7", "d4", "c5", "dxc5", "Nc6", "Bc4+"],
      notes: {
        6: "Sacrifice a knight to drag Black's king out of safety immediately.",
        12: "Exploit the weakened a2-g8 diagonal with check.",
      },
    },
    {
      id: "vp-three-knights-bb4",
      name: "Three Knights vs Bb4",
      moves: ["e4", "e5", "Nf3", "Nf6", "Nc3", "Bb4", "Nxe5", "O-O", "Be2", "Re8", "Nd3", "Bxc3", "dxc3"],
      notes: {
        8: "Stay calm, guard your king, and enjoy the bishop pair.",
      },
    },
    {
      id: "vp-three-knights-nc6",
      name: "Three Knights (Spanish Transition)",
      moves: ["e4", "e5", "Nf3", "Nf6", "Nc3", "Nc6", "Bb5", "Bb4", "O-O", "O-O", "d3", "d6", "Bg5"],
      notes: {
        12: "Establish an irritating pin on f6 while keeping c3 in reserve.",
      },
    },
    {
      id: "vp-boden-kieseritzky",
      name: "Boden-Kieseritzky Gambit (3.Bc4)",
      moves: ["e4", "e5", "Nf3", "Nf6", "Bc4", "Nxe4", "Nc3", "Nxc3", "dxc3", "f6", "O-O", "d6", "Nh4"],
      notes: {
        12: "Threaten Qh5+ down the weakened light-square diagonal.",
      },
    },
    {
      id: "vp-millenium-c4",
      name: "Millenium Attack (5.c4)",
      moves: ["e4", "e5", "Nf3", "Nf6", "Nxe5", "d6", "Nf3", "Nxe4", "c4", "Be7", "Nc3", "Nxc3", "dxc3"],
      notes: {
        8: "Clamp down on d5 before pushing d4 or developing rapidly.",
      },
    },
  ],
};
