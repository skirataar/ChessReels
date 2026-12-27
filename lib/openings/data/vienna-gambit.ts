import type { Opening } from "../types";

export const opening: Opening = {
  slug: "vienna-gambit",
  name: "Vienna Gambit",
  eco: "C25",
  side: "w",
  difficulty: "Club",
  isFree: false,
  description:
    "A razor-sharp weapon combining Nc3 with an early f4 strike to overwhelm Black in the center.",
  lines: [
    {
      id: "mainline-falkbeer",
      name: "Mainline vs ...Nf6",
      moves: ["e4", "e5", "Nc3", "Nf6", "f4", "d5", "fxe5", "Nxe4", "Nf3", "Bc5", "d4", "Bb4", "Bd2"],
      notes: {
        2: "Defend e4 flexibly while keeping the f4 pawn break ready.",
        4: "Launch the Vienna Gambit to shatter Black's control of e5.",
        6: "Kick the knight immediately and open the f-file for your rook.",
        8: "Control d4 and prevent ...Qh4+ threats.",
        10: "Build a commanding center with tempo against the bishop.",
      },
    },
    {
      id: "declined-nc6",
      name: "Against ...Nc6",
      moves: ["e4", "e5", "Nc3", "Nc6", "f4", "exf4", "Nf3", "g5", "h4", "g4", "Ng5"],
      notes: {
        6: "Stop ...Qh4+ immediately before pushing into the center.",
        8: "Challenge Black's overextended kingside pawn chain right away.",
        10: "Jump into g5 to target f7 and disrupt Black's coordination.",
      },
    },
    {
      id: "accepted-trap",
      name: "Tactical Trap vs ...exf4",
      moves: ["e4", "e5", "Nc3", "Nf6", "f4", "exf4", "e5", "Ng8", "Nf3", "d6", "d4"],
      notes: {
        6: "Trap the knight with tempo, forcing an embarrassing retreat to g8.",
        8: "Prevent ...Qh4+ while accelerating your piece lead.",
        10: "Seize a dream central pawn duo and prepare Bxf4.",
      },
    },
    {
      id: "bc5-reply",
      name: "Meeting ...Bc5",
      moves: ["e4", "e5", "Nc3", "Bc5", "f4", "d6", "Nf3", "Nf6", "Bc4", "Nc6", "d3", "Bg4", "Na4"],
      notes: {
        4: "Challenge Black's e5 pawn immediately since the bishop is already committed.",
        8: "Develop actively and contest f7 alongside the open f-file.",
        12: "Hunt down the strong c5 bishop to secure the bishop pair.",
      },
    },
    {
      id: "d6-passive",
      name: "Against ...d6",
      moves: ["e4", "e5", "Nc3", "d6", "f4", "exf4", "Nf3", "g5", "d4", "g4", "Bxf4", "gxf3", "Qxf3"],
      notes: {
        4: "Seize initiative early against Black's passive setup.",
        10: "Develop into the attack and stay ready for a dynamic piece sacrifice.",
        12: "Activate your queen along the open f-file against f7.",
      },
    },
    {
      id: "d5-gambit-accepted",
      name: "Central Line with Qf3",
      moves: ["e4", "e5", "Nc3", "Nf6", "f4", "d5", "fxe5", "Nxe4", "Qf3", "f5", "d3", "Nxc3", "bxc3"],
      notes: {
        8: "Target the knight on e4 directly and threaten rapid central pressure.",
        10: "Force Black to clarify the tension around the knight.",
        12: "Recapture toward the center to reinforce your d4 pawn.",
      },
    },
    {
      id: "frankenstein-dracula",
      name: "Avoiding Frankenstein-Dracula",
      moves: ["e4", "e5", "Nc3", "Nf6", "Bc4", "Nxe4", "Qh5", "Nd6", "Bb3", "Nc6", "Nb5"],
      notes: {
        6: "Counter the center fork trick immediately with the double threat on e5 and f7.",
        8: "Pull back to b3 and keep pressure pinned on f7.",
        10: "Attack the awkward knight on d6 with sharp tactical threats.",
      },
    },
    {
      id: "quiet-vienna",
      name: "Quiet Copycat Sideline",
      moves: ["e4", "e5", "Nc3", "Nc6", "Bc4", "Nf6", "d3", "Bc5", "f4", "d6", "Nf3"],
      notes: {
        8: "Delay f4 until Black's pieces are committed, earning a smooth King's Gambit.",
        10: "Prevent ...Qh4+ and keep full control of the central squares.",
      },
    },
    {
      id: "vienna-h4-muzio",
      name: "Hamppe-Allgaier Setup",
      moves: ["e4", "e5", "Nc3", "Nc6", "f4", "exf4", "Nf3", "g5", "h4", "g4", "Ng5", "h6", "Nxf7", "Kxf7", "d4"],
      notes: {
        12: "Sacrifice on f7 to expose Black's king right in the center.",
        14: "Open the c1 bishop straight at the f4 pawn and king.",
      },
    },
    {
      id: "vienna-d5-nf3-be7",
      name: "Meeting ...Be7 on d5 Line",
      moves: ["e4", "e5", "Nc3", "Nf6", "f4", "d5", "fxe5", "Nxe4", "Nf3", "Be7", "d4", "O-O", "Bd3"],
      notes: {
        10: "Build a rock-solid pawn center and control e5 firmly.",
        12: "Develop straight at the e4 knight and Black's kingside.",
      },
    },
    {
      id: "vienna-nc6-bc4",
      name: "Meeting ...Nc6 with Bc4",
      moves: ["e4", "e5", "Nc3", "Nc6", "f4", "exf4", "Bc4", "Qh4+", "Kf1", "Bc5", "Qe1", "Qxe1+", "Kxe1"],
      notes: {
        8: "Step to f1 safely where your rook eyes the open f-file.",
        10: "Trade queens to neutralize Black's attack and target f4.",
      },
    },
    {
      id: "vienna-d5-exd5",
      name: "Alternative exd5 vs ...d5",
      moves: ["e4", "e5", "Nc3", "Nf6", "f4", "d5", "exd5", "exf4", "Nf3", "Nxd5", "Nxd5", "Qxd5", "d4"],
      notes: {
        6: "Open the e-file cleanly if you want simpler positional play.",
        12: "Hit f4 and control the center while developing quickly.",
      },
    },
    {
      id: "vienna-d5-bg4",
      name: "Against ...Bg4 Pin",
      moves: ["e4", "e5", "Nc3", "Nf6", "f4", "d5", "fxe5", "Nxe4", "Nf3", "Bg4", "Qe2", "Nxc3", "dxc3"],
      notes: {
        10: "Break the pin actively and attack the e4 knight twice.",
        12: "Open the diagonal for the c1 bishop and castle queenside safely.",
      },
    },
    {
      id: "vienna-bc5-na4",
      name: "Chasing ...Bc5 with Na4",
      moves: ["e4", "e5", "Nc3", "Bc5", "f4", "d6", "Nf3", "Nc6", "Na4", "Bb6", "Nxb6", "axb6", "Bb5"],
      notes: {
        8: "Eliminate Black's most active minor piece right away.",
        12: "Pin the c6 knight to ramp up pressure down the center.",
      },
    },
    {
      id: "vienna-f5-counter",
      name: "Refuting ...f5 Countergambit",
      moves: ["e4", "e5", "Nc3", "f5", "exf5", "Nf6", "g4", "h6", "d4", "exd4", "Qxd4"],
      notes: {
        4: "Accept Black's risky countergambit immediately.",
        6: "Expand on the kingside to clamp onto the extra f5 pawn.",
        8: "Strike the center while Black's king stays exposed.",
      },
    },
    {
      id: "vienna-qe7-passive",
      name: "Against Early ...Qe7",
      moves: ["e4", "e5", "Nc3", "Qe7", "Nf3", "c6", "Bc4", "d6", "d4", "Nf6", "O-O"],
      notes: {
        6: "Target the weakened f7 square since Black's queen blocks the bishop.",
        8: "Take immediate control of the open center.",
        10: "Castle swiftly and prepare Re1 against the e-file queen.",
      },
    },
    {
      id: "vienna-d5-bb4-d3",
      name: "Sharp d3 vs ...Bb4",
      moves: ["e4", "e5", "Nc3", "Nf6", "f4", "d5", "fxe5", "Nxe4", "Nf3", "Bb4", "Qe2", "Bxc3", "dxc3", "O-O"],
      notes: {
        10: "Keep pressure pinned on e4 while clearing space to castle queenside.",
      },
    },
    {
      id: "vienna-g6-fianchetto",
      name: "Against ...g6 Defense",
      moves: ["e4", "e5", "Nc3", "g6", "f4", "Bg7", "Nf3", "d6", "Bc4", "Nc6", "d3", "Nf6", "O-O"],
      notes: {
        4: "Strike f4 straight away before Black finishes castling.",
        8: "Aim straight at f7 against Black's delayed kingside defense.",
        12: "Complete smooth development ready for f5 pawn pushes.",
      },
    },
  ],
};
