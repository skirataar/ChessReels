import type { Opening } from "../types";

export const opening: Opening = {
  slug: "vs-french",
  name: "vs French",
  eco: "C02",
  side: "w",
  category: "counter",
  difficulty: "Advanced",
  isFree: false,
  description:
    "Crack open the French Defense with the Advance, Tarrasch, Classical 3.Nc3, Winawer Poisoned Pawn, and King's Indian Attack.",
  lines: [
    {
      id: "vf-advance-mainline",
      name: "Advance Mainline 6.a3",
      moves: ["e4", "e6", "d4", "d5", "e5", "c5", "c3", "Nc6", "Nf3", "Qb6", "a3", "c4", "Nbd2"],
      notes: {
        4: "Gain central space immediately and bottle in Black's c8 bishop.",
        10: "Prepare queenside expansion with b4 and kick Black's active pieces.",
        12: "Aim to play b3 and challenge Black's queenside wedge on c4.",
      },
    },
    {
      id: "vf-advance-milner-barry",
      name: "Advance Milner-Barry Gambit",
      moves: ["e4", "e6", "d4", "d5", "e5", "c5", "c3", "Nc6", "Nf3", "Qb6", "Bd3", "cxd4", "cxd4", "Bd7", "O-O"],
      notes: {
        10: "Invite Black to take on d4 so you can sacrifice for open files and quick castling.",
        14: "Leave the d4 pawn poisoned by Nxd4 tactics after Bb5+.",
      },
    },
    {
      id: "vf-advance-paulsen",
      name: "Advance vs Bd7",
      moves: ["e4", "e6", "d4", "d5", "e5", "c5", "c3", "Nc6", "Nf3", "Bd7", "Be2", "Nge7", "O-O"],
      notes: {
        10: "Develop harmoniously while avoiding tactical traps along the a7-g1 diagonal.",
        12: "Castle swiftly before fighting for control of the c5 and f4 squares.",
      },
    },
    {
      id: "vf-advance-euwe",
      name: "Advance Euwe Line (Bc2)",
      moves: ["e4", "e6", "d4", "d5", "e5", "c5", "c3", "Qb6", "Nf3", "Nc6", "Bd3", "cxd4", "cxd4", "Bd7", "Bc2"],
      notes: {
        14: "Preserve the light-squared bishop cleanly so d4 remains defended after ...Nxd4.",
      },
    },
    {
      id: "vf-tarrasch-closed",
      name: "Tarrasch Closed vs Nf6",
      moves: ["e4", "e6", "d4", "d5", "Nd2", "Nf6", "e5", "Nfd7", "Bd3", "c5", "c3", "Nc6", "Ne2"],
      notes: {
        4: "Develop flexibly with Nd2 to avoid the Winawer pin and keep c3 available.",
        8: "Aim straight at h7 while preparing c3 and Ne2 to lock down d4.",
        12: "Keep the center rock-solid before transferring the d2 knight to f3.",
      },
    },
    {
      id: "vf-tarrasch-open",
      name: "Tarrasch Open vs c5",
      moves: ["e4", "e6", "d4", "d5", "Nd2", "c5", "exd5", "exd5", "Ngf3", "Nc6", "Bb5", "Bd6", "O-O"],
      notes: {
        6: "Isolate Black's d5 pawn cleanly by exchanging in the center.",
        10: "Pin the c6 knight and create fast piece pressure against d5.",
        12: "Secure your king first and prepare Re1 and dxc5.",
      },
    },
    {
      id: "vf-tarrasch-guimard",
      name: "Tarrasch vs Guimard Nc6",
      moves: ["e4", "e6", "d4", "d5", "Nd2", "Nc6", "Ngf3", "Nf6", "e5", "Nd7", "Nb3", "Be7", "Bb5"],
      notes: {
        10: "Guard d4 tightly and prepare to clamp down on Black's c-file counterplay.",
        12: "Apply pressure along the a4-e8 diagonal while eyeing kingside castling.",
      },
    },
    {
      id: "vf-tarrasch-rubinstein",
      name: "Tarrasch vs dxe4",
      moves: ["e4", "e6", "d4", "d5", "Nd2", "dxe4", "Nxe4", "Nd7", "Nf3", "Ngf6", "Nxf6+", "Nxf6", "Bd3"],
      notes: {
        10: "Simplify one pair of knights cleanly while maintaining a lasting space edge.",
        12: "Aim the bishop straight at Black's kingside before castling.",
      },
    },
    {
      id: "vf-classical-burn",
      name: "Classical Burn Variation",
      moves: ["e4", "e6", "d4", "d5", "Nc3", "Nf6", "Bg5", "dxe4", "Nxe4", "Be7", "Bxf6", "gxf6", "Nf3"],
      notes: {
        6: "Pin the knight immediately to put pressure on Black's center.",
        10: "Trade on f6 to ruin Black's kingside pawn structure.",
        12: "Develop calmly and prepare to exploit Black's compromised king shelter.",
      },
    },
    {
      id: "vf-classical-steinitz",
      name: "Classical Steinitz (e5 + f4)",
      moves: ["e4", "e6", "d4", "d5", "Nc3", "Nf6", "e5", "Nfd7", "f4", "c5", "Nf3", "Nc6", "Be3"],
      notes: {
        8: "Reinforce your e5 spearhead with f4 and build kingside attacking potential.",
        12: "Anchor d4 firmly before deciding between Qd2 and Be2.",
      },
    },
    {
      id: "vf-classical-maccutcheon",
      name: "Classical vs MacCutcheon",
      moves: ["e4", "e6", "d4", "d5", "Nc3", "Nf6", "Bg5", "Bb4", "e5", "h6", "Bd2", "Bxc3", "bxc3", "Ne4", "Qg4"],
      notes: {
        10: "Avoid dropping a pawn and keep both bishops safe behind your chain.",
        14: "Target the weakened g7 square immediately after Black's ...h6 thrust.",
      },
    },
    {
      id: "vf-classical-alekhine-chatard",
      name: "Alekhine-Chatard Gambit",
      moves: ["e4", "e6", "d4", "d5", "Nc3", "Nf6", "Bg5", "Be7", "e5", "Nfd7", "h4", "Bxg5", "hxg5", "Qxg5"],
      notes: {
        10: "Offer the g5 pawn boldly to rip open the h-file toward Black's king.",
        12: "Open the h-file cleanly for your rook and gain rapid attacking tempo.",
      },
    },
    {
      id: "vf-winawer-poisoned-pawn",
      name: "Winawer Poisoned Pawn",
      moves: ["e4", "e6", "d4", "d5", "Nc3", "Bb4", "e5", "c5", "a3", "Bxc3+", "bxc3", "Ne7", "Qg4", "Qc7", "Qxg7"],
      notes: {
        8: "Force Black to give up their dark-squared bishop immediately.",
        12: "Strike straight at the exposed g7 pawn once the dark-squared bishop has left.",
        14: "Gobble g7 and force Black's rook off the h8 corner in chaos.",
      },
    },
    {
      id: "vf-winawer-positional",
      name: "Winawer Positional 7.Nf3",
      moves: ["e4", "e6", "d4", "d5", "Nc3", "Bb4", "e5", "c5", "a3", "Bxc3+", "bxc3", "Ne7", "Nf3", "Bd7", "a4"],
      notes: {
        12: "Choose calm development over greedy pawn-grabbing on g7.",
        14: "Claim space on the a-file and prepare Ba3 to dominate the dark squares.",
      },
    },
    {
      id: "vf-winawer-exchange",
      name: "Winawer 4.exd5 System",
      moves: ["e4", "e6", "d4", "d5", "Nc3", "Bb4", "exd5", "exd5", "Bd3", "Nc6", "Nge2", "Nge7", "O-O"],
      notes: {
        6: "Release the tension cleanly to avoid doubled c-pawns and play on open files.",
        10: "Keep c3 free for later support while developing kingside pieces smoothly.",
      },
    },
    {
      id: "vf-rubinstein-mainline",
      name: "vs Rubinstein dxe4",
      moves: ["e4", "e6", "d4", "d5", "Nc3", "dxe4", "Nxe4", "Nd7", "Nf3", "Ngf6", "Bg5", "Be7", "Nxf6+"],
      notes: {
        10: "Pin the knight and apply lasting pressure along the d8-h4 diagonal.",
        12: "Trade once to secure active piece placement and space advantage.",
      },
    },
    {
      id: "vf-exchange-monte-carlo",
      name: "Exchange Monte Carlo (c4)",
      moves: ["e4", "e6", "d4", "d5", "exd5", "exd5", "c4", "Nf6", "Nc3", "Bb4", "Bd3", "O-O", "Nge2"],
      notes: {
        6: "Inject dynamic imbalance into the Exchange French by challenging d5 at once.",
        12: "Avoid doubled c-pawn worries by supporting c3 with the e2 knight.",
      },
    },
    {
      id: "vf-exchange-quiet",
      name: "Exchange Classical Bg5",
      moves: ["e4", "e6", "d4", "d5", "exd5", "exd5", "Nf3", "Bd6", "Bd3", "Nf6", "O-O", "O-O", "Bg5"],
      notes: {
        12: "Establish an active pin to fight for central squares and queenside initiative.",
      },
    },
    {
      id: "vf-kia-setup",
      name: "King's Indian Attack vs French",
      moves: ["e4", "e6", "d3", "d5", "Nd2", "Nf6", "Ngf3", "Nc6", "g3", "dxe4", "dxe4", "Bc5", "Bg2"],
      notes: {
        4: "Adopt a flexible fianchetto setup that sidesteps Black's French theory completely.",
        12: "Fianchetto smoothly and prepare O-O followed by c3 and b4.",
      },
    },
  ],
};
