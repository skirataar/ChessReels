import type { Opening } from "../types";

export const opening: Opening = {
  slug: "kings-indian-defense",
  name: "King's Indian Defense",
  eco: "E60",
  side: "b",
  difficulty: "Intermediate",
  isFree: false,
  description:
    "Invite White to occupy the center early, then shatter it with a coiled fianchetto bishop and timely pawn breaks.",
  lines: [
    {
      id: "classical-variation",
      name: "Classical Variation",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "Bg7", "e4", "d6", "Nf3", "O-O", "Be2", "e5", "O-O", "Nc6"],
      notes: {
        1: "Prevent an immediate e4 while keeping pawn structures open.",
        3: "Prepare to fianchetto the bishop onto the long diagonal.",
        7: "Stop White's e5 push and prepare your central break.",
        9: "Tuck your king safely away before striking back.",
        11: "Challenge White's proud d4 pawn head-on.",
        13: "Force White to decide between d5 and dxe5.",
      },
    },
    {
      id: "samisch-setup",
      name: "Samisch Setup",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "Bg7", "e4", "d6", "f3", "O-O", "Be3", "e5", "d5", "c6"],
      notes: {
        9: "Castle early before White starts a kingside pawn storm.",
        11: "Strike d4 to clarify the center right away.",
        13: "Undermine the base of White's locked chain.",
      },
    },
    {
      id: "four-pawns-attack",
      name: "Four Pawns Attack",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "Bg7", "e4", "d6", "f4", "O-O", "Nf3", "c5", "d5", "e6"],
      notes: {
        9: "Castle calmly since White's center is overextended.",
        11: "Hit the broad pawn front immediately with ...c5.",
        13: "Crack open White's center before they consolidate.",
      },
    },
    {
      id: "fianchetto-kid",
      name: "Fianchetto Variation",
      moves: ["d4", "Nf6", "c4", "g6", "Nf3", "Bg7", "g3", "O-O", "Bg2", "d6", "O-O", "Nbd7", "Nc3", "e5"],
      notes: {
        11: "Prepare ...e5 smoothly under flexible knight protection.",
        13: "Claim equal central space against White's quiet setup.",
      },
    },
    {
      id: "averbakh-line",
      name: "Averbakh Variation",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "Bg7", "e4", "d6", "Be2", "O-O", "Bg5", "c5", "d5", "e6"],
      notes: {
        11: "Sidestep the Bg5 pin by attacking White's d4 pawn from the flank.",
        13: "Open the e-file to create instant counterplay.",
      },
    },
    {
      id: "mar-del-plata",
      name: "Mar del Plata Plan",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "Bg7", "e4", "d6", "Nf3", "O-O", "Be2", "e5", "O-O", "Nc6", "d5", "Ne7"],
      notes: {
        15: "Prepare the legendary ...Nd7 and ...f5 kingside attack.",
      },
    },
    {
      id: "exchange-kid",
      name: "Exchange Variation",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "Bg7", "e4", "d6", "Nf3", "O-O", "Be2", "e5", "dxe5", "dxe5", "Qxd8", "Rxd8"],
      notes: {
        15: "Recapture with the rook to take immediate command of the open d-file.",
      },
    },
    {
      id: "london-anti-kid",
      name: "Meeting London vs KID",
      moves: ["d4", "Nf6", "Bf4", "g6", "e3", "Bg7", "Nf3", "O-O", "h3", "d6", "Be2", "c5"],
      notes: {
        11: "Challenge White's solid pyramid right away with ...c5 and ...Qb6 ideas.",
      },
    },
    {
      id: "petrosian-system",
      name: "Petrosian System",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "Bg7", "e4", "d6", "Nf3", "O-O", "Be2", "e5", "d5", "a5"],
      notes: {
        13: "Clamp down on White's queenside b4 push and secure the c5 square.",
      },
    },
    {
      id: "gligoric-system",
      name: "Against Gligoric (Be3)",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "Bg7", "e4", "d6", "Nf3", "O-O", "Be2", "e5", "Be3", "Ng4"],
      notes: {
        13: "Chase White's bishop immediately to win the bishop pair or tempo.",
      },
    },
    {
      id: "makogonov-h3",
      name: "Against Makogonov (h3)",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "Bg7", "e4", "d6", "h3", "O-O", "Be3", "e5", "d5", "Nh5"],
      notes: {
        13: "Jump to h5 to prepare ...f5 or occupy f4 aggressively.",
      },
    },
    {
      id: "samisch-c5",
      name: "Samisch (...c5 Counter)",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "Bg7", "e4", "d6", "f3", "O-O", "Be3", "c5", "dxc5", "dxc5"],
      notes: {
        11: "Offer a bold pawn break straight at the Samisch center.",
      },
    },
    {
      id: "fianchetto-panno",
      name: "Fianchetto Panno (...Nc6)",
      moves: ["d4", "Nf6", "c4", "g6", "Nf3", "Bg7", "g3", "O-O", "Bg2", "d6", "O-O", "Nc6", "Nc3", "a6"],
      notes: {
        13: "Prepare ...Rb8 and ...b5 queenside counterplay.",
      },
    },
    {
      id: "classical-na6-plan",
      name: "Modern ...Na6 Line",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "Bg7", "e4", "d6", "Nf3", "O-O", "Be2", "e5", "O-O", "Na6"],
      notes: {
        13: "Avoid early ...Nc6 pins and plan ...Qe8-h5 or ...c6 and ...Nc7.",
      },
    },
    {
      id: "kid-nd7-e5",
      name: "Flexible ...Nbd7 Setup",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "Bg7", "e4", "d6", "Nf3", "O-O", "Be2", "e5", "O-O", "Nbd7"],
      notes: {
        13: "Support e5 cleanly and ready ...c6 or ...Re8 maneuvers.",
      },
    },
    {
      id: "kid-bayonet-response",
      name: "Against Bayonet Attack (b4)",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "Bg7", "e4", "d6", "Nf3", "O-O", "Be2", "e5", "O-O", "Nc6", "d5", "Ne7", "b4", "Nh5"],
      notes: {
        17: "Answer White's queenside rush immediately with ...f5 attacking ideas.",
      },
    },
    {
      id: "kid-trompowsky",
      name: "Against Trompowsky (Bg5)",
      moves: ["d4", "Nf6", "Bg5", "Ne4", "Bf4", "c5", "f3", "Qa5+", "c3", "Nf6"],
      notes: {
        3: "Hit the bishop immediately with tempo before White builds a center.",
        7: "Insert a sharp check to disrupt White's pawn structure.",
      },
    },
    {
      id: "kid-torre-reply",
      name: "Against Torre Attack",
      moves: ["d4", "Nf6", "Nf3", "g6", "Bg5", "Bg7", "Nbd2", "O-O", "e4", "d6"],
      notes: {
        9: "Stay solid and prepare ...c5 or ...h6 to challenge the bishop.",
      },
    },
  ],
};
