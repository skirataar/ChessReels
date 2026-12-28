import type { Opening } from "../types";

export const opening: Opening = {
  slug: "vs-kings-indian",
  name: "vs King's Indian",
  eco: "E76",
  side: "w",
  category: "counter",
  difficulty: "Advanced",
  isFree: false,
  description:
    "Overpower Black's King's Indian Defense with the Four Pawns Attack, Samisch, Classical Mar del Plata, Fianchetto, and Makogonov setups.",
  lines: [
    {
      id: "vki-four-pawns-c5",
      name: "Four Pawns Attack vs c5",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "Bg7", "e4", "d6", "f4", "O-O", "Nf3", "c5", "d5", "e6", "Be2"],
      notes: {
        8: "Claim an imposing four-pawn front and threaten e5 if Black hesitates.",
        12: "Lock the center forward to secure lasting space on the kingside and center.",
        14: "Prepare quick castling before Black opens the e-file.",
      },
    },
    {
      id: "vki-four-pawns-na6",
      name: "Four Pawns vs Na6",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "Bg7", "e4", "d6", "f4", "O-O", "Nf3", "Na6", "Bd3", "e5"],
      notes: {
        10: "Develop naturally so e4 and d4 stay tightly guarded against ...e5.",
        12: "Point the bishop toward the kingside and brace for central contact.",
      },
    },
    {
      id: "vki-four-pawns-early-c5",
      name: "Four Pawns Immediate c5",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "Bg7", "e4", "d6", "f4", "c5", "d5", "O-O", "Nf3", "e6", "Bd3"],
      notes: {
        10: "Close the center immediately with space advantage rather than releasing tension.",
        14: "Develop actively and recapture with pawns or pieces after ...exd5.",
      },
    },
    {
      id: "vki-samisch-mainline",
      name: "Samisch Mainline vs e5",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "Bg7", "e4", "d6", "f3", "O-O", "Be3", "e5", "d5", "Nh5", "Qd2"],
      notes: {
        8: "Cement e4 permanently with f3 and shut down ...Ng4 ideas.",
        12: "Close the center and prepare queenside castling with a kingside h4-g4 attack.",
        14: "Connect the queen and bishop to support O-O-O and Bh6.",
      },
    },
    {
      id: "vki-samisch-panno",
      name: "Samisch Panno Setup",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "Bg7", "e4", "d6", "f3", "O-O", "Be3", "Nc6", "Nge2", "a6", "Qd2"],
      notes: {
        12: "Tuck the knight behind f3 so it stays clear of pins and supports Nc1-b3 or Ng3.",
        14: "Build toward O-O-O and a direct h4-h5 kingside assault.",
      },
    },
    {
      id: "vki-samisch-c5",
      name: "Samisch vs c5",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "Bg7", "e4", "d6", "f3", "O-O", "Be3", "c5", "Nge2", "Nc6", "d5"],
      notes: {
        12: "Hold central tension cleanly without rushing d5 until Black commits.",
        14: "Push forward with tempo against the c6 knight.",
      },
    },
    {
      id: "vki-samisch-gambit",
      name: "Samisch Gambit Accepted",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "Bg7", "e4", "d6", "f3", "O-O", "Be3", "c5", "dxc5", "dxc5", "Qxd8", "Rxd8"],
      notes: {
        12: "Open the d-file to strip away Black's dark-squared counterplay.",
        14: "Trade queens cleanly before scooping up c5 in a superior endgame.",
      },
    },
    {
      id: "vki-classical-mar-del-plata",
      name: "Classical Mar del Plata",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "Bg7", "e4", "d6", "Nf3", "O-O", "Be2", "e5", "O-O", "Nc6", "d5", "Ne7"],
      notes: {
        14: "Close the center to launch a fast queenside c5-b4 break via Ne1 or b4.",
      },
    },
    {
      id: "vki-classical-gligoric",
      name: "Classical Gligoric System",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "Bg7", "e4", "d6", "Nf3", "O-O", "Be2", "e5", "Be3", "Ng4", "Bg5"],
      notes: {
        12: "Keep central tension open and develop smoothly before deciding on d5.",
        14: "Pin the e7 square and provoke weaknesses on the kingside.",
      },
    },
    {
      id: "vki-petrosian-system",
      name: "Petrosian System (d5 + Bg5)",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "Bg7", "e4", "d6", "Nf3", "O-O", "Be2", "e5", "d5", "a5", "Bg5"],
      notes: {
        12: "Lock the center early before castling to deny Black typical Mar del Plata setups.",
        14: "Pin the knight immediately to slow down ...f5 and prepare Nd2.",
      },
    },
    {
      id: "vki-classical-exchange",
      name: "Classical Exchange Endgame",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "Bg7", "e4", "d6", "Nf3", "O-O", "Be2", "e5", "dxe5", "dxe5", "Qxd8", "Rxd8"],
      notes: {
        12: "Trade queens to fight for control over the d5 outpost in an open endgame.",
        14: "Simplify into a clean endgame where Bg5 and Nd5 give White lasting pressure.",
      },
    },
    {
      id: "vki-classical-nbd7",
      name: "Classical vs Nbd7 (Re1)",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "Bg7", "e4", "d6", "Nf3", "O-O", "Be2", "e5", "O-O", "Nbd7", "Re1", "c6"],
      notes: {
        14: "Overprotect e4 cleanly so Black cannot gain easy central counterplay.",
      },
    },
    {
      id: "vki-fianchetto-a6",
      name: "Fianchetto vs Nc6 + a6",
      moves: ["d4", "Nf6", "c4", "g6", "Nf3", "Bg7", "g3", "O-O", "Bg2", "d6", "O-O", "Nc6", "Nc3", "a6", "d5"],
      notes: {
        6: "Fianchetto the king's bishop to blunt Black's g7 dragon across the long diagonal.",
        14: "Push the c6 knight aside and gain queenside space cleanly.",
      },
    },
    {
      id: "vki-fianchetto-panno",
      name: "Fianchetto vs Panno e5",
      moves: ["d4", "Nf6", "c4", "g6", "Nf3", "Bg7", "g3", "O-O", "Bg2", "d6", "O-O", "Nc6", "Nc3", "e5", "d5", "Ne7"],
      notes: {
        14: "Gain central space and push Black's knight off c6 before expanding with e4.",
      },
    },
    {
      id: "vki-fianchetto-nbd7",
      name: "Fianchetto vs Nbd7 + e5",
      moves: ["d4", "Nf6", "c4", "g6", "Nf3", "Bg7", "g3", "O-O", "Bg2", "d6", "O-O", "Nbd7", "Nc3", "e5", "e4"],
      notes: {
        14: "Take your share of the center and lock down key light squares.",
      },
    },
    {
      id: "vki-makogonov-nf3",
      name: "Makogonov System (h3 + Nf3)",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "Bg7", "e4", "d6", "h3", "O-O", "Nf3", "e5", "d5", "Nh5", "g3"],
      notes: {
        8: "Prevent ...Bg4 pins and prepare a calm g4 or Be3 expansion.",
        14: "Guard f4 securely and maintain control of the kingside dark squares.",
      },
    },
    {
      id: "vki-makogonov-g4",
      name: "Makogonov Aggressive g4",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "Bg7", "e4", "d6", "h3", "O-O", "Be3", "e5", "d5", "Na6", "g4"],
      notes: {
        10: "Develop calmly while keeping the option of O-O-O open.",
        14: "Claim kingside territory immediately to freeze Black's ...f5 pawn break.",
      },
    },
    {
      id: "vki-averbakh",
      name: "Averbakh Variation (Be2 + Bg5)",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "Bg7", "e4", "d6", "Be2", "O-O", "Bg5", "c5", "d5", "e6", "Qd2"],
      notes: {
        10: "Delay Nf3 so ...Bg4 is impossible and threaten h4 or Qd2 immediately.",
        14: "Prepare Bh6 to strip away Black's prized fianchetto bishop.",
      },
    },
  ],
};
