import type { Opening } from "../types";

export const opening: Opening = {
  slug: "queens-gambit",
  name: "Queen's Gambit",
  eco: "D06",
  side: "w",
  difficulty: "Intermediate",
  isFree: false,
  description:
    "The cornerstone of classical chess: offer the c-pawn to fight for full central dominance.",
  lines: [
    {
      id: "qgd-mainline",
      name: "Queen's Gambit Declined",
      moves: ["d4", "d5", "c4", "e6", "Nc3", "Nf6", "Bg5", "Be7", "e3", "O-O", "Nf3", "h6", "Bh4"],
      notes: {
        2: "Challenge Black's d5 pawn directly with a wing pawn.",
        4: "Increase pressure on d5 and prepare central expansion.",
        6: "Pin the f6 knight to undermine the defense of d5.",
        8: "Reinforce d4 and clear the diagonal for the king's bishop.",
        12: "Maintain the pin along the h4-d8 diagonal.",
      },
    },
    {
      id: "qga-mainline",
      name: "Queen's Gambit Accepted",
      moves: ["d4", "d5", "c4", "dxc4", "Nf3", "Nf6", "e3", "e6", "Bxc4", "c5", "O-O", "a6", "Qe2"],
      notes: {
        4: "Prevent ...e5 counterplay before calmly regaining the pawn.",
        6: "Open the bishop's diagonal to recapture on c4 with tempo.",
        8: "Restore material equality while aiming at f7.",
        12: "Support a central e4 break and align your queen with the d1 rook.",
      },
    },
    {
      id: "slav-defense",
      name: "Slav Defense Mainline",
      moves: ["d4", "d5", "c4", "c6", "Nf3", "Nf6", "Nc3", "dxc4", "a4", "Bf5", "e3", "e6", "Bxc4"],
      notes: {
        4: "Develop harmoniously while guarding the central squares.",
        8: "Stop ...b5 immediately so Black cannot hold the c4 pawn.",
        10: "Blunt the f5 bishop and prepare Bxc4.",
        12: "Win back the pawn with active pieces and central space.",
      },
    },
    {
      id: "exchange-variation",
      name: "Exchange Variation",
      moves: ["d4", "d5", "c4", "e6", "Nc3", "Nf6", "cxd5", "exd5", "Bg5", "c6", "e3", "Be7", "Bd3"],
      notes: {
        6: "Fix the pawn structure to launch the classic queenside minority attack.",
        8: "Pin the knight immediately to put pressure on d5.",
        12: "Place the bishop on its ideal diagonal eyeing h7.",
      },
    },
    {
      id: "albin-countergambit",
      name: "Meeting Albin Countergambit",
      moves: ["d4", "d5", "c4", "e5", "dxe5", "d4", "Nf3", "Nc6", "g3", "Be6", "Nbd2"],
      notes: {
        4: "Accept the pawn immediately to challenge Black's speculative gambit.",
        6: "Target the advanced d4 pawn while developing your kingside.",
        8: "Fianchetto the bishop to attack d4 along the long diagonal.",
      },
    },
    {
      id: "chigorin-defense",
      name: "Meeting Chigorin Defense",
      moves: ["d4", "d5", "c4", "Nc6", "Nf3", "Bg4", "cxd5", "Bxf3", "gxf3", "Qxd5", "e3"],
      notes: {
        6: "Clarify the center immediately before Black stabilizes the knight on c6.",
        8: "Accept doubled f-pawns to earn the bishop pair and open central lines.",
        10: "Defend d4 solidly while preparing Nc3 with tempo against the queen.",
      },
    },
    {
      id: "tarrasch-defense",
      name: "Against Tarrasch Defense",
      moves: ["d4", "d5", "c4", "e6", "Nc3", "c5", "cxd5", "exd5", "Nf3", "Nc6", "g3", "Nf6", "Bg2"],
      notes: {
        6: "Open the center to isolate Black's d5 pawn.",
        10: "Use the Rubinstein fianchetto to apply relentless pressure on d5.",
        12: "Complete the diagonal battery against Black's isolated pawn.",
      },
    },
    {
      id: "semi-slav-setup",
      name: "Against Semi-Slav",
      moves: ["d4", "d5", "c4", "c6", "Nf3", "Nf6", "Nc3", "e6", "e3", "Nbd7", "Bd3", "dxc4", "Bxc4"],
      notes: {
        8: "Keep the center compact and defend c4 against premature captures.",
        10: "Develop actively to stay ready for e4 central breaks.",
        12: "Recapture smoothly and prepare O-O followed by e4.",
      },
    },
    {
      id: "qgd-elephant-trap",
      name: "Avoiding the Elephant Trap",
      moves: ["d4", "d5", "c4", "e6", "Nc3", "Nf6", "Bg5", "Nbd7", "cxd5", "exd5", "e3", "c6", "Bd3"],
      notes: {
        8: "Trade on d5 early so Black cannot spring tactical traps on the d4 pawn.",
        10: "Consolidate solidly instead of grabbing the poisoned d5 pawn.",
        12: "Finish smooth classical development with a safe king.",
      },
    },
    {
      id: "qga-e4-aggressive",
      name: "QGA Central e4 Strike",
      moves: ["d4", "d5", "c4", "dxc4", "e4", "e5", "Nf3", "exd4", "Bxc4", "Nc6", "O-O"],
      notes: {
        4: "Seize the full center immediately when Black accepts the gambit.",
        8: "Regain the pawn actively and aim straight at f7.",
        10: "Tuck your king away while Black's pieces remain tangled.",
      },
    },
    {
      id: "qgd-tartakower",
      name: "Against Tartakower (...b6)",
      moves: ["d4", "d5", "c4", "e6", "Nc3", "Nf6", "Bg5", "Be7", "e3", "O-O", "Nf3", "h6", "Bh4", "b6", "cxd5"],
      notes: {
        14: "Open the c-file immediately to target the loosened c7 square.",
      },
    },
    {
      id: "qgd-lasker",
      name: "Against Lasker Defense",
      moves: ["d4", "d5", "c4", "e6", "Nc3", "Nf6", "Bg5", "Be7", "e3", "O-O", "Nf3", "h6", "Bh4", "Ne4", "Bxe7"],
      notes: {
        14: "Exchange dark-squared bishops cleanly to fight for a lasting central edge.",
      },
    },
    {
      id: "qgd-exchange-nge2",
      name: "Exchange with Nge2 & f3",
      moves: ["d4", "d5", "c4", "e6", "Nc3", "Nf6", "cxd5", "exd5", "Bg5", "c6", "e3", "Be7", "Bd3", "O-O", "Nge2"],
      notes: {
        14: "Use the Botvinnik knight placement to prepare f3 and an eventual e4 break.",
      },
    },
    {
      id: "qgd-ragozin",
      name: "Against Ragozin (...Bb4)",
      moves: ["d4", "d5", "c4", "e6", "Nc3", "Nf6", "Nf3", "Bb4", "cxd5", "exd5", "Bg5", "h6", "Bh4"],
      notes: {
        8: "Clarify the center early before Black castles cleanly.",
        12: "Preserve the pin along the h4-d8 diagonal.",
      },
    },
    {
      id: "qgd-cambridge-springs",
      name: "Meeting Cambridge Springs",
      moves: ["d4", "d5", "c4", "e6", "Nc3", "Nf6", "Bg5", "Nbd7", "e3", "c6", "Nf3", "Qa5", "Nd2"],
      notes: {
        12: "Unpin instantly and prepare Nb3 or cxd5 to blunt Black's queen.",
      },
    },
    {
      id: "qgd-austrian-defense",
      name: "Against Austrian (...c5)",
      moves: ["d4", "d5", "c4", "c5", "cxd5", "Nf6", "e4", "Nxe4", "dxc5", "Nxc5", "Nc3"],
      notes: {
        4: "Open the center right away to expose Black's queen.",
        6: "Grab central space actively against the early flank counter.",
        10: "Develop swiftly with a clear lead in piece activity.",
      },
    },
    {
      id: "semi-slav-botvinnik-start",
      name: "Anti-Meran (Bg5) Start",
      moves: ["d4", "d5", "c4", "c6", "Nf3", "Nf6", "Nc3", "e6", "Bg5", "dxc4", "e4", "b5", "e5"],
      notes: {
        8: "Launch the razor-sharp Botvinnik setup right away.",
        10: "Claim full central control while Black grabs wing pawns.",
        12: "Pin and attack the f6 knight immediately.",
      },
    },
    {
      id: "baltic-defense",
      name: "Meeting Baltic (...Bf5)",
      moves: ["d4", "d5", "c4", "Bf5", "cxd5", "Bxb1", "Rxb1", "Qxd5", "Nf3", "Nc6", "a3"],
      notes: {
        4: "Simplify the center immediately when Black omits pawn defense of d5.",
        10: "Defend a2 solidly while preparing e3 and Bd3 with the bishop pair.",
      },
    },
  ],
};
