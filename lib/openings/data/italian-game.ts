import type { Opening } from "../types";

export const opening: Opening = {
  slug: "italian-game",
  name: "Italian Game",
  eco: "C50",
  side: "w",
  difficulty: "Beginner",
  isFree: true,
  description:
    "A timeless king's pawn opening targeting f7 with rapid piece development and direct central control.",
  lines: [
    {
      id: "giuoco-piano",
      name: "Giuoco Piano",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "c3", "Nf6", "d4", "exd4", "cxd4", "Bb4+", "Nc3", "Nxe4"],
      notes: {
        0: "Claim the center immediately and open lines for your queen and bishop.",
        4: "Develop actively and stare down the weak f7 square.",
        6: "Prepare the central pawn break d4 with tempo against the c5 bishop.",
        8: "Strike the center while Black's king is still uncastled.",
        10: "Recapture to build a classic dual pawn center on d4 and e4.",
        12: "Block the check with development and accept a sharp tactical battle.",
      },
    },
    {
      id: "fried-liver",
      name: "Fried Liver Attack",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Nf6", "Ng5", "d5", "exd5", "Nxd5", "Nxf7", "Kxf7", "Qf3+", "Ke6", "Nc3"],
      notes: {
        6: "Launch an immediate double attack against f7 with knight and bishop.",
        8: "Open the e-file toward Black's king before castling.",
        10: "Sacrifice the knight to drag Black's king into the open center.",
        12: "Deliver check while attacking the pinned knight on d5.",
        14: "Pile another attacker onto the pinned knight on d5.",
      },
    },
    {
      id: "evans-gambit",
      name: "Evans Gambit",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "b4", "Bxb4", "c3", "Ba5", "d4", "exd4", "O-O"],
      notes: {
        6: "Deflect the c5 bishop to seize a massive lead in central tempo.",
        8: "Gain another tempo on the bishop while preparing d4.",
        10: "Rip open the center immediately while Black lags in development.",
        12: "Castle quickly so your rook joins the attack down the central files.",
      },
    },
    {
      id: "giuoco-pianissimo",
      name: "Giuoco Pianissimo",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "d3", "Nf6", "O-O", "d6", "c3", "O-O", "Re1"],
      notes: {
        6: "Choose a flexible setup that avoids early tactical exchanges.",
        8: "Secure your king first before starting central play.",
        10: "Give the c4 bishop a safe retreat on c2 and contest d4.",
        12: "Overprotect e4 and prepare the classic Nbd2-f1-g3 maneuver.",
      },
    },
    {
      id: "polerio-defense",
      name: "Knight Attack vs ...Na5",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Nf6", "Ng5", "d5", "exd5", "Na5", "Bb5+", "c6", "dxc6", "bxc6"],
      notes: {
        6: "Test Black's knowledge of the sharp Two Knights Defense immediately.",
        10: "Insert an intermediate check to disrupt Black's pawn structure.",
        12: "Open the queenside lines while staying ahead by a pawn.",
      },
    },
    {
      id: "traxler-response",
      name: "Against Traxler Counterattack",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Nf6", "Ng5", "Bc5", "Bxf7+", "Ke7", "Bb3", "Rf8", "O-O"],
      notes: {
        8: "Capture with the bishop to deny Black's king the safe castling option.",
        10: "Tuck the bishop away to safety on b3 while keeping your extra pawn.",
        12: "Neutralize the f-file pin immediately by getting your king castled.",
      },
    },
    {
      id: "italian-four-knights",
      name: "Four Knights Transposition",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Nf6", "d3", "Be7", "O-O", "O-O", "Re1", "d6", "a4"],
      notes: {
        6: "Side-step sharp tactical lines and transition into a maneuvering game.",
        10: "Reinforce e4 to keep your bishop free to maneuver via c4 or b3.",
        12: "Clamp down on ...Na5 and gain useful queenside space.",
      },
    },
    {
      id: "hungarian-defense",
      name: "Hungarian Defense",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Be7", "d4", "d6", "d5", "Nb8", "Bd3", "Nf6", "c4"],
      notes: {
        6: "Exploit Black's passive bishop placement by striking the center early.",
        8: "Gain space with tempo and push the knight back to its starting square.",
        10: "Re-aim the bishop cleanly toward the kingside.",
        12: "Lock in a broad central pawn bind with lasting space advantage.",
      },
    },
    {
      id: "rousseau-gambit",
      name: "Crushing the Rousseau Gambit",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "f5", "d4", "fxe4", "Nxe5", "d5", "Bb5", "Qd6", "c4"],
      notes: {
        6: "Counter Black's premature flank gambit by blasting open the center.",
        8: "Seize the central outpost and threaten Qh5+ against the exposed king.",
        10: "Pin the c6 knight to ramp up pressure along the e8-a4 diagonal.",
        12: "Undermine Black's center immediately while their king remains stuck.",
      },
    },
    {
      id: "greco-attack",
      name: "Greco Attack Mainline",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "c3", "Nf6", "d4", "exd4", "cxd4", "Bb4+", "Bd2", "Bxd2+", "Nbxd2"],
      notes: {
        12: "Meet the check solidly without dropping the e4 pawn.",
        14: "Recapture with the knight to keep the f3 knight defending e5 and ready Qb3.",
      },
    },
    {
      id: "evans-declined",
      name: "Evans Gambit Declined",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "b4", "Bb6", "a4", "a6", "Nc3", "Nf6", "Nd5"],
      notes: {
        8: "Threaten a5 to trap the retreating bishop if Black is careless.",
        10: "Develop actively and prepare a central knight leap.",
        12: "Plant the knight on an annoying outpost pressuring b6 and f6.",
      },
    },
    {
      id: "evans-compromised",
      name: "Evans Gambit vs ...Be7",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "b4", "Bxb4", "c3", "Be7", "d4", "Na5", "Be2", "exd4"],
      notes: {
        10: "Seize the entire center as soon as Black's bishop drops back passively.",
        12: "Save the strong light-squared bishop from the exchange on c4.",
      },
    },
    {
      id: "pianissimo-a4-plan",
      name: "Pianissimo with a4 Clamp",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "d3", "Nf6", "O-O", "d6", "c3", "a6", "a4", "Ba7", "Re1"],
      notes: {
        12: "Stop Black's ...b5 expansion before pivoting to the kingside.",
        14: "Centralize the rook to back up e4 and clear f1 for the knight.",
      },
    },
    {
      id: "two-knights-d4",
      name: "Two Knights Modern d4",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Nf6", "d4", "exd4", "O-O", "Nxe4", "Re1", "d5", "Bxd5", "Qxd5", "Nc3"],
      notes: {
        8: "Gambit the pawn to rush a rook straight onto the open e-file.",
        10: "Pin the knight directly against Black's uncastled king.",
        12: "Sacrifice the bishop to clear the d5 square for a crushing pin.",
        14: "Attack the queen with tempo while exploiting the e-file pin.",
      },
    },
    {
      id: "two-knights-bc5-d3",
      name: "Quiet Two Knights (d3)",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Nf6", "d3", "Bc5", "c3", "d6", "O-O", "a6", "Bb3", "Ba7"],
      notes: {
        8: "Build a flexible pawn shield covering d4 and preparing b4 or Nbd2.",
        12: "Pre-empt ...Na5 by tucking the bishop safely back to b3.",
      },
    },
    {
      id: "blackburne-shilling-refutation",
      name: "Refuting Blackburne Shilling",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Nd4", "Nxd4", "exd4", "c3", "dxc3", "Nxc3", "d6", "Qb3"],
      notes: {
        6: "Ignore the poisoned e4 pawn and take the misplaced knight cleanly.",
        8: "Break open Black's awkward d4 pawn right away.",
        12: "Double up on f7 immediately while Black's kingside sleeps.",
      },
    },
    {
      id: "italian-b4-anti-a6",
      name: "Queenside Expansion (b4)",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "c3", "Nf6", "d3", "a6", "O-O", "d6", "b4", "Ba7", "Nbd2"],
      notes: {
        12: "Punish Black's slow setup by gaining queenside space with tempo.",
        14: "Route the knight smoothly to c4 or f1-g3.",
      },
    },
    {
      id: "italian-h6-sideline",
      name: "Meeting Early ...h6",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "c3", "Nf6", "d4", "exd4", "e5", "d5", "Bb5", "Ne4", "cxd4"],
      notes: {
        10: "Strike the f6 knight immediately to keep the initiative rolling.",
        12: "Pin the c6 knight before regaining the central pawn.",
        14: "Recapture and claim a powerful pawn center with active pieces.",
      },
    },
  ],
};
