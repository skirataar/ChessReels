import type { Opening } from "../types";

export const opening: Opening = {
  slug: "petroff-defense",
  name: "Petroff Defense",
  eco: "C42",
  side: "b",
  category: "repertoire",
  difficulty: "Advanced",
  isFree: false,
  description:
    "Counter 1.e4 e5 2.Nf3 symmetrically with 2...Nf6, combining rock-solid Classical theory with venomous Stafford Gambit traps.",
  lines: [
    {
      id: "pd-classical-mainline",
      name: "Classical Mainline (Nc6 + Be7)",
      moves: ["e4", "e5", "Nf3", "Nf6", "Nxe5", "d6", "Nf3", "Nxe4", "d4", "d5", "Bd3", "Nc6", "O-O", "Be7"],
      notes: {
        5: "Always kick the knight with ...d6 before capturing on e4.",
        9: "Cement the centralized knight solidly with ...d5.",
        13: "Develop cleanly and stay ready to counter ...Bg4 or ...O-O.",
      },
    },
    {
      id: "pd-classical-qe2-trade",
      name: "Classical vs 5.Qe2 (Qe7)",
      moves: ["e4", "e5", "Nf3", "Nf6", "Nxe5", "d6", "Nf3", "Nxe4", "Qe2", "Qe7", "d3", "Nf6", "Bg5", "Qxe2+"],
      notes: {
        9: "Mirror White's queen to break the e-file pin cleanly.",
        13: "Enter a completely equal endgame smoothly.",
      },
    },
    {
      id: "pd-classical-nc3-be7",
      name: "Classical vs 5.Nc3 (Be7)",
      moves: ["e4", "e5", "Nf3", "Nf6", "Nxe5", "d6", "Nf3", "Nxe4", "Nc3", "Nxc3", "dxc3", "Be7", "Be3", "O-O"],
      notes: {
        9: "Simplify knights cleanly so White's queenside pawns stay doubled.",
      },
    },
    {
      id: "pd-classical-lasker-nb4",
      name: "Classical Lasker (Be7 + Nb4)",
      moves: ["e4", "e5", "Nf3", "Nf6", "Nxe5", "d6", "Nf3", "Nxe4", "d4", "d5", "Bd3", "Be7", "O-O", "Nc6", "c4", "Nb4"],
      notes: {
        15: "Hunt down White's dangerous light-squared bishop immediately.",
      },
    },
    {
      id: "pd-classical-marshall-bd6",
      name: "Classical Marshall (Bd6 + c6)",
      moves: ["e4", "e5", "Nf3", "Nf6", "Nxe5", "d6", "Nf3", "Nxe4", "d4", "d5", "Bd3", "Bd6", "O-O", "O-O", "c4", "c6"],
      notes: {
        11: "Place the bishop aggressively toward h2 and support e4.",
      },
    },
    {
      id: "pd-modern-steinitz-nd7",
      name: "Modern Attack 3.d4 (Nd7 + Bd6)",
      moves: ["e4", "e5", "Nf3", "Nf6", "d4", "Nxe4", "Bd3", "d5", "Nxe5", "Nd7", "Nxd7", "Bxd7", "O-O", "Bd6"],
      notes: {
        5: "Snap off the e4 pawn confidently knowing ...d5 supports it.",
        13: "Point the dark-squared bishop straight at White's kingside.",
      },
    },
    {
      id: "pd-modern-exd4",
      name: "Modern Attack (exd4 + Nc6)",
      moves: ["e4", "e5", "Nf3", "Nf6", "d4", "exd4", "e5", "Ne4", "Qxd4", "d5", "exd6", "Nxd6", "Nc3", "Nc6"],
      notes: {
        9: "Challenge White's central queen while anchoring the e4 knight.",
        13: "Develop with gain of time against the exposed queen.",
      },
    },
    {
      id: "pd-modern-bd6-bxe5",
      name: "Modern Attack (Bd6 + Bxe5)",
      moves: ["e4", "e5", "Nf3", "Nf6", "d4", "Nxe4", "Bd3", "d5", "Nxe5", "Bd6", "O-O", "O-O", "c4", "Bxe5"],
      notes: {
        13: "Eliminate White's centralized knight cleanly before playing ...Nc6.",
      },
    },
    {
      id: "pd-nimzowitsch-bg4",
      name: "Nimzowitsch Setup (Nc6 + Bg4)",
      moves: ["e4", "e5", "Nf3", "Nf6", "Nxe5", "d6", "Nf3", "Nxe4", "d4", "d5", "Bd3", "Nc6", "O-O", "Bg4"],
      notes: {
        13: "Pin the f3 knight immediately to target d4.",
      },
    },
    {
      id: "pd-nimzowitsch-queen-side",
      name: "Nimzowitsch vs Nc3 (Qd2 + Bg4)",
      moves: ["e4", "e5", "Nf3", "Nf6", "Nxe5", "d6", "Nf3", "Nxe4", "Nc3", "Nxc3", "dxc3", "Be7", "Bf4", "Nc6", "Qd2", "Bg4"],
      notes: {
        15: "Prepare queenside castling into an unbalanced fighting middlegame.",
      },
    },
    {
      id: "pd-cochrane-gambit",
      name: "vs Cochrane Gambit (Nxf7)",
      moves: ["e4", "e5", "Nf3", "Nf6", "Nxe5", "d6", "Nxf7", "Kxf7", "d4", "c5", "dxc5", "Nc6"],
      notes: {
        9: "Counter-attack White's center immediately while ahead a piece.",
        11: "Develop actively and prepare ...dxc5 to open lines.",
      },
    },
    {
      id: "pd-cochrane-bc4",
      name: "vs Cochrane (Bc4+ + d5)",
      moves: ["e4", "e5", "Nf3", "Nf6", "Nxe5", "d6", "Nxf7", "Kxf7", "Bc4+", "d5", "exd5", "Bd6"],
      notes: {
        9: "Shut the dangerous a2-g8 diagonal immediately.",
        11: "Keep the bishop solidly blocking and prepare ...Re8+.",
      },
    },
    {
      id: "pd-stafford-mainline",
      name: "Stafford Gambit Mainline (Bc5 + h5)",
      moves: ["e4", "e5", "Nf3", "Nf6", "Nxe5", "Nc6", "Nxc6", "dxc6", "d3", "Bc5", "Be2", "h5", "Bg5", "Qd6"],
      notes: {
        5: "Launch the venomous Stafford Gambit for blazing open-file activity.",
        9: "Eye f2 straight away while clearing ...Ng4.",
        11: "Clear the h-file and guard g4 for the knight leap.",
      },
    },
    {
      id: "pd-stafford-nc3-ng4",
      name: "Stafford Gambit vs Nc3 (Ng4)",
      moves: ["e4", "e5", "Nf3", "Nf6", "Nxe5", "Nc6", "Nxc6", "dxc6", "Nc3", "Bc5", "Be2", "h5", "d3", "Ng4"],
      notes: {
        13: "Double up on f2 with knight and bishop immediately.",
      },
    },
    {
      id: "pd-stafford-vs-e5",
      name: "Stafford Gambit vs 5.e5 (Ne4)",
      moves: ["e4", "e5", "Nf3", "Nf6", "Nxe5", "Nc6", "Nxc6", "dxc6", "e5", "Ne4", "Qf3", "Qd4"],
      notes: {
        9: "Target f2 immediately instead of retreating backward.",
        11: "Centralize the queen and attack both f2 and e5.",
      },
    },
    {
      id: "pd-three-knights-bb4",
      name: "vs Three Knights (Bb4 + O-O)",
      moves: ["e4", "e5", "Nf3", "Nf6", "Nc3", "Bb4", "Nxe5", "O-O", "Nd3", "Bxc3", "dxc3", "Nxe4"],
      notes: {
        5: "Counter-pin the c3 knight to recapture e4 comfortably.",
      },
    },
    {
      id: "pd-boden-kieseritzky",
      name: "vs Boden-Kieseritzky 3.Bc4",
      moves: ["e4", "e5", "Nf3", "Nf6", "Bc4", "Nxe4", "Nc3", "Nxc3", "dxc3", "f6", "O-O", "Nc6"],
      notes: {
        9: "Solidify e5 completely so White's bishop battery hits a wall.",
      },
    },
    {
      id: "pd-urusov-gambit",
      name: "vs Urusov Gambit 4.Bc4",
      moves: ["e4", "e5", "Nf3", "Nf6", "d4", "exd4", "Bc4", "Nxe4", "Qxd4", "Nf6", "Nc3", "Nc6"],
      notes: {
        11: "Develop with gain of tempo straight at White's centralized queen.",
      },
    },
  ],
};
