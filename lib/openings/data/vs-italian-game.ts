import type { Opening } from "../types";

export const opening: Opening = {
  slug: "vs-italian-game",
  name: "vs Italian Game",
  eco: "C55",
  side: "b",
  category: "counter",
  difficulty: "Intermediate",
  isFree: false,
  description:
    "Take over the initiative against White's Italian Game with the Two Knights Defense, Traxler tactics, Polerio Na5, and solid Giuoco setups.",
  lines: [
    {
      id: "vig-two-knights-polerio",
      name: "Two Knights Polerio (Na5)",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Nf6", "Ng5", "d5", "exd5", "Na5", "Bb5+", "c6", "dxc6", "bxc6", "Be2", "h6"],
      notes: {
        7: "Block the f7 attack immediately by counter-striking the center.",
        9: "Sidestep the Fried Liver sacrifice and attack the c4 bishop with tempo.",
        15: "Kick the annoying g5 knight backward and enjoy rapid piece play.",
      },
    },
    {
      id: "vig-polerio-d3",
      name: "Polerio Counter vs 6.d3",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Nf6", "Ng5", "d5", "exd5", "Na5", "d3", "h6", "Nf3", "e4", "Qe2", "Nxc4"],
      notes: {
        13: "Rip the center open while White's king remains in the middle.",
        15: "Eliminate White's dangerous Italian bishop cleanly.",
      },
    },
    {
      id: "vig-ulvestad-b5",
      name: "Ulvestad Variation (b5)",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Nf6", "Ng5", "d5", "exd5", "b5", "Bf1", "Nxd5", "Bxb5", "Bb7"],
      notes: {
        9: "Deflect the c4 bishop sharply to seize open diagonals and tempo.",
        13: "Develop onto the long diagonal with roaring initiative.",
      },
    },
    {
      id: "vig-fritz-nd4",
      name: "Fritz Counterattack (Nd4)",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Nf6", "Ng5", "d5", "exd5", "Nd4", "c3", "b5", "Bf1", "Nxd5"],
      notes: {
        9: "Leap centrally with the knight to dodge Fried Liver theory.",
        11: "Counter-attack the bishop instead of retreating passively.",
      },
    },
    {
      id: "vig-traxler-bxf7",
      name: "Traxler Counterattack vs Bxf7+",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Nf6", "Ng5", "Bc5", "Bxf7+", "Ke7", "Bb3", "Rf8", "O-O", "d6"],
      notes: {
        7: "Launch the wild Traxler Counterattack, ignoring f7 to strike f2.",
        11: "Aim the rook straight down the f-file toward White's kingside.",
      },
    },
    {
      id: "vig-traxler-nxf7",
      name: "Traxler vs Nxf7 Sacrifice",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Nf6", "Ng5", "Bc5", "Nxf7", "Bxf2+", "Kf1", "Qe7", "Nxh8", "d5"],
      notes: {
        9: "Drag White's king into the open by sacrificing the bishop on f2.",
        13: "Blast open central diagonals against White's stranded king.",
      },
    },
    {
      id: "vig-anti-fried-d4",
      name: "Two Knights vs 4.d4 Strike",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Nf6", "d4", "exd4", "O-O", "Nxe4", "Re1", "d5", "Bxd5", "Qxd5"],
      notes: {
        9: "Accept the e4 pawn confidently knowing ...d5 breaks the pin.",
        11: "Shield the e4 knight cleanly and attack the c4 bishop at once.",
      },
    },
    {
      id: "vig-two-knights-4d3",
      name: "Solid 4.d3 Counter vs Bc5",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Nf6", "d3", "Bc5", "c3", "d6", "O-O", "a6", "Re1", "Ba7"],
      notes: {
        9: "Keep e5 firmly defended and open the path for ...Bg4 or ...Be6.",
        13: "Tuck the bishop away to safety on a7 before White plays d4.",
      },
    },
    {
      id: "vig-two-knights-be7",
      name: "Quiet Two Knights with Be7",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Nf6", "d3", "Be7", "O-O", "O-O", "Re1", "d6", "c3", "Na5", "Bb3", "Nxb3"],
      notes: {
        13: "Trade off White's prized Italian bishop before expanding with ...c5.",
      },
    },
    {
      id: "vig-giuoco-bb4-d5",
      name: "Giuoco Piano Central d5 Counter",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "c3", "Nf6", "d4", "exd4", "cxd4", "Bb4+", "Bd2", "Bxd2+", "Nbxd2", "d5"],
      notes: {
        11: "Insert check to gain tempo before White consolidates their center.",
        15: "Strike back immediately in the center to achieve full equality.",
      },
    },
    {
      id: "vig-giuoco-nc3-nxe4",
      name: "Giuoco Piano vs 7.Nc3 (Nxe4)",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "c3", "Nf6", "d4", "exd4", "cxd4", "Bb4+", "Nc3", "Nxe4"],
      notes: {
        13: "Take the e4 pawn boldly using the pin on the c3 knight.",
      },
    },
    {
      id: "vig-giuoco-pianissimo-a6",
      name: "Giuoco Pianissimo with a6 + Ba7",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "d3", "Nf6", "O-O", "d6", "c3", "a6", "Re1", "Ba7"],
      notes: {
        11: "Create a safe retreat on a7 so ...b4 or d4 never catches the bishop.",
      },
    },
    {
      id: "vig-pianissimo-h6-g5",
      name: "Giuoco Pianissimo Early Castling",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "O-O", "Nf6", "d3", "d6", "c3", "O-O", "Re1", "a6"],
      notes: {
        11: "Get your king safe quickly while keeping ...Na5 or ...Ba7 ready.",
      },
    },
    {
      id: "vig-evans-accepted-nge7",
      name: "Evans Gambit Accepted (Nge7)",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "b4", "Bxb4", "c3", "Ba5", "d4", "exd4", "O-O", "Nge7"],
      notes: {
        9: "Drop back to a5 cleanly to keep the pin along the e1-a5 diagonal.",
        13: "Guard f7 and stay ready to castle kingside swiftly.",
      },
    },
    {
      id: "vig-evans-lasker-be7",
      name: "Evans Gambit Lasker Defense (Be7)",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "b4", "Bxb4", "c3", "Be7", "d4", "Na5", "Nxe5", "Nxc4", "Nxc4", "d5"],
      notes: {
        15: "Give back the extra pawn safely to seize dark-square harmony and simplify.",
      },
    },
    {
      id: "vig-evans-declined-bb6",
      name: "Evans Gambit Declined (Bb6)",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "b4", "Bb6", "a4", "a6", "Nc3", "Nf6", "Nd5", "Nxd5", "exd5", "e4"],
      notes: {
        7: "Refuse the gambit pawn to leave White with overextended queenside pawns.",
        15: "Strike back with tempo against the f3 knight.",
      },
    },
    {
      id: "vig-greco-ne4-counter",
      name: "Countering the Greco Attack",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "c3", "Nf6", "d4", "exd4", "e5", "d5", "Bb5", "Ne4", "cxd4", "Bb6"],
      notes: {
        11: "Strike back at White's bishop instead of retreating the knight passively.",
        13: "Plant the knight on a commanding central square before dropping back.",
      },
    },
    {
      id: "vig-canal-bg5-refutation",
      name: "vs Early Bg5 Pin (h6 + Qxf6)",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "d3", "Nf6", "Nc3", "d6", "Bg5", "h6", "Bxf6", "Qxf6"],
      notes: {
        11: "Question the bishop immediately without fearing doubled pawns.",
        13: "Recapture cleanly with the queen and gain the bishop pair.",
      },
    },
  ],
};
