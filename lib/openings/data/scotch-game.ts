import type { Opening } from "../types";

export const opening: Opening = {
  slug: "scotch-game",
  name: "Scotch Game",
  eco: "C45",
  side: "w",
  difficulty: "Intermediate",
  isFree: false,
  description:
    "Blow open the center on move three to earn immediate piece activity and open tactical files.",
  lines: [
    {
      id: "classical-bc5",
      name: "Classical Variation (...Bc5)",
      moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Nxd4", "Bc5", "Be3", "Qf6", "c3", "Nge7", "Bc4"],
      notes: {
        4: "Blast open the center immediately on move three.",
        6: "Centralize the knight actively right away.",
        8: "Defend the knight while threatening Nxc6 to win a bishop.",
        10: "Add solid support to d4 and neutralize the attack from f6.",
        12: "Complete kingside development eyeing f7.",
      },
    },
    {
      id: "schmidt-variation",
      name: "Schmidt Variation (...Nf6)",
      moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Nxd4", "Nf6", "Nxc6", "bxc6", "e5", "Qe7", "Qe2"],
      notes: {
        8: "Inflict doubled c-pawns right away to damage Black's queenside.",
        10: "Chase the knight with tempo and seize a huge space edge.",
        12: "Break the e-file pin cleanly while keeping the e5 wedge.",
      },
    },
    {
      id: "mieses-variation",
      name: "Mieses Variation",
      moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Nxd4", "Nf6", "Nxc6", "bxc6", "e5", "Qe7", "Qe2", "Nd5", "c4"],
      notes: {
        14: "Drive the knight out of the center to expand freely on the queenside.",
      },
    },
    {
      id: "scotch-gambit",
      name: "Scotch Gambit",
      moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Bc4", "Bc5", "c3", "Nf6", "e5", "d5", "Bb5"],
      notes: {
        6: "Skip Nxd4 to prioritize blazing development aimed at f7.",
        8: "Offer a pawn for rapid central dominance.",
        10: "Strike the f6 knight immediately before Black can castle.",
        12: "Keep the tension high by pinning c6.",
      },
    },
    {
      id: "early-qh4",
      name: "Meeting ...Qh4",
      moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Nxd4", "Qh4", "Nc3", "Bb4", "Be2", "Qxe4", "Nb5"],
      notes: {
        8: "Defend e4 smoothly with development while setting tactical traps.",
        10: "Allow the pawn grab to unleash devastating threats on c7 and e7.",
        12: "Fork c7 while clearing the road for rapid checks.",
      },
    },
    {
      id: "malaniuk-variation",
      name: "Meeting ...Bb4+",
      moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Nxd4", "Bb4+", "c3", "Be7", "Nf5", "Bf6", "Ne3"],
      notes: {
        8: "Block the check while preparing a strong central pawn duo.",
        10: "Jump into f5 to harass Black's bishop and g7 pawn.",
        12: "Reroute smoothly toward d5 with strong positional control.",
      },
    },
    {
      id: "goring-gambit",
      name: "Goring Gambit Sideline",
      moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "c3", "dxc3", "Nxc3", "Bb4", "Bc4"],
      notes: {
        6: "Sacrifice a pawn for sweeping diagonals and faster piece coordination.",
        8: "Recapture with development and open the board.",
        10: "Target f7 aggressively before Black castles.",
      },
    },
    {
      id: "d6-passive-scotch",
      name: "Against ...d6",
      moves: ["e4", "e5", "Nf3", "Nc6", "d4", "d6", "dxe5", "dxe5", "Qxd8+", "Nxd8", "Nxe5"],
      notes: {
        6: "Punish Black's move-order error by opening the d-file immediately.",
        8: "Force a queen trade that leaves Black's e5 pawn hanging.",
        10: "Snatch the free central pawn cleanly.",
      },
    },
    {
      id: "classical-nb3",
      name: "Classical Nb3 Retreat",
      moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Nxd4", "Bc5", "Nb3", "Bb6", "Nc3", "Nf6", "Qe2"],
      notes: {
        8: "Push Black's bishop back immediately with tempo.",
        10: "Keep development quick and flexible for queenside castling.",
        12: "Prepare Bg5 and O-O-O for a lively opposite-side attack.",
      },
    },
    {
      id: "classical-potter",
      name: "Potter Variation (Be3 vs ...Nf6)",
      moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Nxd4", "Bc5", "Be3", "Qf6", "c3", "Nge7", "Nc2"],
      notes: {
        12: "Sidestep Nxd4 trades and prepare Nbd2 or Bc4 cleanly.",
      },
    },
    {
      id: "scotch-tartakower",
      name: "Scotch Four Knights",
      moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Nxd4", "Nf6", "Nc3", "Bb4", "Nxc6", "bxc6", "Bd3"],
      notes: {
        8: "Develop symmetrically while keeping maximum tactical tension.",
        10: "Trade on c6 right away to damage Black's pawn structure.",
        12: "Overprotect e4 cleanly before castling.",
      },
    },
    {
      id: "scotch-gambit-haxo",
      name: "Scotch Gambit vs ...Nf6",
      moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Bc4", "Nf6", "e5", "d5", "Bb5", "Ne4", "Nxd4"],
      notes: {
        8: "Kick the knight immediately to disrupt Black's setup.",
        10: "Pin the c6 knight while targeting e4.",
        12: "Regain the central pawn with powerful piece coordination.",
      },
    },
    {
      id: "scotch-steinitz-f6",
      name: "Against Steinitz (...Bc5, ...Qf6, ...Nge7)",
      moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Nxd4", "Bc5", "Be3", "Qf6", "Nb5", "Bxe3", "fxe3"],
      notes: {
        10: "Enter a wild tactical line attacking c7 directly.",
        12: "Open the f-file toward Black's king and threaten Nxc7+.",
      },
    },
    {
      id: "scotch-mieses-ba6",
      name: "Mieses vs ...Ba6 Line",
      moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Nxd4", "Nf6", "Nxc6", "bxc6", "e5", "Qe7", "Qe2", "Nd5", "c4", "Ba6"],
      notes: {
        14: "Evict Black's active knight before untangling the kingside.",
      },
    },
    {
      id: "scotch-bb4-be7",
      name: "Quiet Reply to ...Bb4+",
      moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Nxd4", "Bb4+", "c3", "Bc5", "Be3", "Bb6", "Nf5"],
      notes: {
        12: "Jump directly into f5 to attack g7 with immediate tempo.",
      },
    },
    {
      id: "scotch-f6-error",
      name: "Punishing ...f6 Error",
      moves: ["e4", "e5", "Nf3", "Nc6", "d4", "f6", "dxe5", "fxe5", "Bc4", "Nf6", "Nc3"],
      notes: {
        6: "Open the weak f7-g8 diagonal immediately.",
        8: "Prevent Black from ever castling kingside cleanly.",
        10: "Control d5 aggressively with a huge lead in development.",
      },
    },
    {
      id: "scotch-goring-declined",
      name: "Goring Gambit Declined",
      moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "c3", "d5", "exd5", "Qxd5", "cxd4"],
      notes: {
        8: "Open the center to create active open files for your rooks.",
        10: "Recapture cleanly while preparing Nc3 with tempo against the queen.",
      },
    },
    {
      id: "scotch-nxd4-classical",
      name: "Classical Nxd4 Exchange",
      moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Nxd4", "Nxd4", "Qxd4", "Qf6", "e5", "Qb6", "Qf4"],
      notes: {
        8: "Centralize your queen cleanly where no knight can kick it.",
        10: "Seize central space with tempo against Black's queen.",
        12: "Keep your queen active and dodge unfavorable queen trades.",
      },
    },
  ],
};
