import type { Opening } from "../types";

export const opening: Opening = {
  slug: "vs-vienna-gambit",
  name: "vs Vienna Gambit",
  eco: "C29",
  side: "b",
  category: "counter",
  difficulty: "Advanced",
  isFree: false,
  description:
    "Refute White's aggressive Vienna Gambit with the principled d5 counterstrike, Copycat traps, and sound classical setups.",
  lines: [
    {
      id: "vvg-mainline-d5-be7",
      name: "Mainline d5 Counter (Be7)",
      moves: ["e4", "e5", "Nc3", "Nf6", "f4", "d5", "fxe5", "Nxe4", "Nf3", "Be7", "d4", "O-O"],
      notes: {
        5: "Strike back in the center immediately rather than guarding f4 passively.",
        7: "Plant the knight on e4 with active central presence.",
        11: "Castle rapidly and target White's loosened kingside.",
      },
    },
    {
      id: "vvg-mainline-qf3",
      name: "Mainline d5 vs Qf3 (f5)",
      moves: ["e4", "e5", "Nc3", "Nf6", "f4", "d5", "fxe5", "Nxe4", "Qf3", "f5", "d3", "Nxc3", "bxc3", "d4"],
      notes: {
        9: "Anchor the e4 knight solidly with ...f5.",
        13: "Push forward to fracture White's pawns and open lines for your pieces.",
      },
    },
    {
      id: "vvg-mainline-qh4-trap",
      name: "Mainline d5 vs 5.d3 (Qh4+)",
      moves: ["e4", "e5", "Nc3", "Nf6", "f4", "d5", "fxe5", "Nxe4", "d3", "Qh4+", "g3", "Nxg3", "Nf3", "Qh5"],
      notes: {
        9: "Exploit the weakened e1-h4 diagonal immediately with check.",
        13: "Step back calmly after tearing open White's kingside.",
      },
    },
    {
      id: "vvg-mainline-bg4",
      name: "Mainline d5 with Bg4 Pin",
      moves: ["e4", "e5", "Nc3", "Nf6", "f4", "d5", "fxe5", "Nxe4", "Nf3", "Bg4", "Qe2", "Nc6", "Nxe4", "dxe4"],
      notes: {
        9: "Pin the f3 knight immediately to ramp up central pressure.",
        13: "Recapture with tempo against White's remaining knight.",
      },
    },
    {
      id: "vvg-mainline-bb4",
      name: "Mainline d5 with Bb4 Pin",
      moves: ["e4", "e5", "Nc3", "Nf6", "f4", "d5", "fxe5", "Nxe4", "Nf3", "Bb4", "Be2", "O-O", "O-O", "Nc6"],
      notes: {
        9: "Pin the c3 knight cleanly before castling kingside.",
        13: "Apply maximum pressure against e5 and White's center.",
      },
    },
    {
      id: "vvg-mainline-bc5-bf2",
      name: "Sharp d5 with Bc5 Counter",
      moves: ["e4", "e5", "Nc3", "Nf6", "f4", "d5", "fxe5", "Nxe4", "Nf3", "Nc6", "Bb5", "Bc5", "Qe2", "Bf2+"],
      notes: {
        11: "Seize the open a7-g1 diagonal straight away.",
        13: "Strip White of castling rights right before recapturing.",
      },
    },
    {
      id: "vvg-falkbeer-nc6-f4",
      name: "Falkbeer Nc6 vs 3.f4",
      moves: ["e4", "e5", "Nc3", "Nc6", "f4", "exf4", "Nf3", "g5", "h4", "g4", "Ng5", "h6"],
      notes: {
        5: "Accept the King's Gambit hybrid cleanly and fight back on the kingside.",
        11: "Kick the aggressive knight straight off g5 or win a piece cleanly.",
      },
    },
    {
      id: "vvg-falkbeer-bc4-d5",
      name: "Falkbeer Nc6 vs Bc4 (Bb4 + d5)",
      moves: ["e4", "e5", "Nc3", "Nc6", "Bc4", "Nf6", "d3", "Bb4", "Nf3", "d5", "exd5", "Nxd5"],
      notes: {
        9: "Equalize effortlessly by striking the center once White plays passively.",
      },
    },
    {
      id: "vvg-falkbeer-g3-bc5",
      name: "Falkbeer Nc6 vs Mieses g3",
      moves: ["e4", "e5", "Nc3", "Nc6", "g3", "Bc5", "Bg2", "Nf6", "d3", "d6", "Nge2", "a6"],
      notes: {
        5: "Claim the active a7-g1 diagonal right away.",
        11: "Create a safe retreat square on a7 against future Na4 ideas.",
      },
    },
    {
      id: "vvg-copycat-nd6",
      name: "Copycat Nf6 vs Bc4 (Nxe4)",
      moves: ["e4", "e5", "Nc3", "Nf6", "Bc4", "Nxe4", "Qh5", "Nd6", "Bb3", "Nc6", "Nb5", "g6"],
      notes: {
        5: "Execute the classic center-fork trick safely.",
        7: "Retreat cleanly to defend f7 and kick the c4 bishop.",
        11: "Drive White's queen off the attacking diagonal with ...g6.",
      },
    },
    {
      id: "vvg-frankenstein-dracula",
      name: "Frankenstein-Dracula Counter",
      moves: ["e4", "e5", "Nc3", "Nf6", "Bc4", "Nxe4", "Qh5", "Nd6", "Bb3", "Nc6", "Nb5", "g6", "Qf3", "f5", "Qd5", "Qe7"],
      notes: {
        13: "Shut down Qxf7+ cleanly while seizing huge dark-square control.",
        15: "Guard c7 and keep your extra central pawn intact.",
      },
    },
    {
      id: "vvg-copycat-safe-nc6",
      name: "Safe Nc6 vs 3.Bc4",
      moves: ["e4", "e5", "Nc3", "Nf6", "Bc4", "Nc6", "d3", "Bb4", "Nf3", "d5", "exd5", "Nxd5"],
      notes: {
        9: "Break open the center immediately for active piece coordination.",
      },
    },
    {
      id: "vvg-declined-d6",
      name: "Vienna Gambit Declined (d6)",
      moves: ["e4", "e5", "Nc3", "Nf6", "f4", "d6", "Nf3", "exf4", "d4", "Be7", "Bxf4", "O-O", "Bd3", "Nc6"],
      notes: {
        7: "Time the capture accurately so ...Be7 and ...O-O neutralize the f-file.",
      },
    },
    {
      id: "vvg-declined-g5-ne5",
      name: "King's Gambit Counter (d6 + g5)",
      moves: ["e4", "e5", "Nc3", "Nc6", "f4", "exf4", "Nf3", "d6", "d4", "g5", "d5", "Ne5"],
      notes: {
        9: "Hold the extra gambit pawn cleanly while fighting for e5.",
        11: "Drop into the golden e5 outpost immediately.",
      },
    },
    {
      id: "vvg-na5-bishop-hunt",
      name: "Early Na5 Bishop Hunt",
      moves: ["e4", "e5", "Nc3", "Nc6", "Bc4", "Nf6", "d3", "Na5", "Bb3", "Nxb3", "axb3", "d5"],
      notes: {
        7: "Trade off White's strong light-squared bishop immediately.",
        11: "Seize the center once White loses their bishop pair.",
      },
    },
    {
      id: "vvg-accepted-4e5-qe7",
      name: "Countering 4.e5 with Qe7",
      moves: ["e4", "e5", "Nc3", "Nf6", "f4", "exf4", "e5", "Qe7", "Qe2", "Ng8", "Nf3", "Nc6", "d4", "d6"],
      notes: {
        7: "Pin the e5 pawn immediately to win time and undermine White's center.",
        13: "Chip away at e5 while keeping your extra pawn.",
      },
    },
    {
      id: "vvg-nxe4-d5-trick",
      name: "Center-Fork Trick vs 4.Nxe4",
      moves: ["e4", "e5", "Nc3", "Nf6", "Bc4", "Nxe4", "Nxe4", "d5", "Bd3", "dxe4", "Bxe4", "Bd6"],
      notes: {
        7: "Recover the piece immediately with a commanding central pawn.",
        11: "Develop smoothly and prepare ...f5 or ...O-O.",
      },
    },
    {
      id: "vvg-mieses-g3-d5",
      name: "vs Mieses g3 (Immediate d5)",
      moves: ["e4", "e5", "Nc3", "Nf6", "g3", "d5", "exd5", "Nxd5", "Bg2", "Be6", "Nf3", "Nc6"],
      notes: {
        5: "Challenge White's slow fianchetto right away in the center.",
        9: "Fortify d5 solidly and prepare ...Qd7 and ...O-O-O.",
      },
    },
  ],
};
