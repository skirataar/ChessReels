import type { Opening } from "../types";

export const opening: Opening = {
  slug: "vs-kings-gambit",
  name: "vs King's Gambit",
  eco: "C34",
  side: "b",
  category: "counter",
  difficulty: "Advanced",
  isFree: false,
  description:
    "Defuse White's King's Gambit fire with the Fischer Defense d6, Falkbeer Countergambit d5, Classical Bc5, and Modern breaks.",
  lines: [
    {
      id: "vkg-fischer-mainline",
      name: "Fischer Defense Mainline (d6 + g5)",
      moves: ["e4", "e5", "f4", "exf4", "Nf3", "d6", "d4", "g5", "h4", "g4", "Ng1", "Nf6"],
      notes: {
        5: "Follow Bobby Fischer's blueprint: defend e5 and prepare ...g5 without falling into traps.",
        11: "Strike at e4 right away while White's knight sits back on g1.",
      },
    },
    {
      id: "vkg-fischer-bc4",
      name: "Fischer Defense vs Bc4 (h6 + Bg7)",
      moves: ["e4", "e5", "f4", "exf4", "Nf3", "d6", "Bc4", "h6", "d4", "g5", "O-O", "Bg7"],
      notes: {
        7: "Shut down Ng5 tactics cleanly before pushing ...g5.",
        11: "Fianchetto onto the long diagonal to target White's d4 pawn.",
      },
    },
    {
      id: "vkg-fischer-nh5",
      name: "Fischer Defense vs h4 (Nh5)",
      moves: ["e4", "e5", "f4", "exf4", "Nf3", "d6", "Bc4", "h6", "h4", "Nf6", "Nc3", "Nh5"],
      notes: {
        11: "Leap into the weakened g3 outpost immediately.",
      },
    },
    {
      id: "vkg-falkbeer-accepted",
      name: "Falkbeer Countergambit (e4 + Nf6)",
      moves: ["e4", "e5", "f4", "d5", "exd5", "e4", "d3", "Nf6", "dxe4", "Nxe4", "Nf3", "Bc5"],
      notes: {
        3: "Strike back in the center immediately rather than defending a gambit.",
        11: "Eye the weakened a7-g1 diagonal straight at White's king.",
      },
    },
    {
      id: "vkg-falkbeer-nc3",
      name: "Falkbeer vs 4.Nc3 (Qe2 + Bf5)",
      moves: ["e4", "e5", "f4", "d5", "exd5", "e4", "Nc3", "Nf6", "Qe2", "Bf5", "Qb5+", "Nbd7"],
      notes: {
        11: "Block check cleanly while protecting b7 and keeping your active pieces.",
      },
    },
    {
      id: "vkg-falkbeer-nimzowitsch",
      name: "Falkbeer Nimzowitsch (c6)",
      moves: ["e4", "e5", "f4", "d5", "exd5", "c6", "Qe2", "cxd5", "fxe5", "Nc6", "Nf3", "Bg4"],
      notes: {
        5: "Offer a pawn to open central files rapidly.",
        11: "Pin the f3 knight immediately against White's queen.",
      },
    },
    {
      id: "vkg-declined-classical",
      name: "Classical Declined Bc5 (Bg4)",
      moves: ["e4", "e5", "f4", "Bc5", "Nf3", "d6", "Nc3", "Nf6", "Bc4", "Nc6", "d3", "Bg4"],
      notes: {
        3: "Refuse the pawn cleanly and aim straight down White's weakened diagonal.",
        11: "Pin the knight and eye ...Nd4.",
      },
    },
    {
      id: "vkg-declined-qe7",
      name: "Classical Declined vs c3 (Qe7)",
      moves: ["e4", "e5", "f4", "Bc5", "Nf3", "d6", "c3", "Nf6", "fxe5", "dxe5", "Nxe5", "Qe7"],
      notes: {
        11: "Pin the e5 knight immediately and threaten ...Qxe4+.",
      },
    },
    {
      id: "vkg-declined-nc6",
      name: "Classical Declined Solid (Nc6)",
      moves: ["e4", "e5", "f4", "Bc5", "Nf3", "d6", "Bc4", "Nf6", "d3", "Nc6", "Nc3", "Bg4"],
      notes: {
        11: "Maintain strong pressure on d4 and White's kingside.",
      },
    },
    {
      id: "vkg-modern-exf4",
      name: "Modern d5 + exf4 (Nxd5)",
      moves: ["e4", "e5", "f4", "d5", "exd5", "exf4", "Nf3", "Nf6", "Bc4", "Nxd5", "O-O", "Be7"],
      notes: {
        5: "Recapture cleanly on f4 only after White commits their d-pawn to d5.",
        11: "Prepare smooth castling with full central harmony.",
      },
    },
    {
      id: "vkg-modern-qxd5",
      name: "Modern Qxd5 + Qe6 Trick",
      moves: ["e4", "e5", "f4", "d5", "exd5", "Qxd5", "Nc3", "Qe6", "Nf3", "exf4+", "Kf2", "Qb6+"],
      notes: {
        9: "Unleash a discovered check along the open e-file.",
        11: "Keep White's king off balance before playing ...Be6.",
      },
    },
    {
      id: "vkg-abbazia-mainline",
      name: "Abbazia Defense (Nf6 + d6)",
      moves: ["e4", "e5", "f4", "exf4", "Nf3", "Nf6", "e5", "Nh5", "d4", "d6", "Bc4", "dxe5"],
      notes: {
        5: "Develop swiftly and invite White to overextend with e5.",
        11: "Crack open White's center immediately.",
      },
    },
    {
      id: "vkg-abbazia-nc3-d5",
      name: "Abbazia vs 4.Nc3 (d5)",
      moves: ["e4", "e5", "f4", "exf4", "Nf3", "Nf6", "Nc3", "d5", "exd5", "Nxd5", "Nxd5", "Qxd5"],
      notes: {
        7: "Strike centrally to neutralize White's quick development.",
      },
    },
    {
      id: "vkg-kieseritzky-d6",
      name: "vs Kieseritzky (Nf6 + d6)",
      moves: ["e4", "e5", "f4", "exf4", "Nf3", "g5", "h4", "g4", "Ne5", "Nf6", "d4", "d6"],
      notes: {
        11: "Kick the annoying e5 knight immediately and open the c8 bishop.",
      },
    },
    {
      id: "vkg-kieseritzky-berlin",
      name: "Berlin Counter vs Bc4 (d5)",
      moves: ["e4", "e5", "f4", "exf4", "Nf3", "g5", "h4", "g4", "Ne5", "Nf6", "Bc4", "d5"],
      notes: {
        11: "Block the f7 diagonal immediately and seize the initiative.",
      },
    },
    {
      id: "vkg-cunningham-bh4",
      name: "Cunningham Defense (Be7 + Bh4+)",
      moves: ["e4", "e5", "f4", "exf4", "Nf3", "Be7", "Bc4", "Bh4+", "Kf1", "d6", "d4", "Bg4"],
      notes: {
        7: "Strip White's castling rights immediately with check.",
        11: "Pin the knight and target d4.",
      },
    },
    {
      id: "vkg-schallopp-defense",
      name: "Schallopp Defense (g5 + Rg8)",
      moves: ["e4", "e5", "f4", "exf4", "Nf3", "Nf6", "e5", "Nh5", "Be2", "g5", "O-O", "Rg8"],
      notes: {
        9: "Guard the f4 pawn firmly while launching a kingside counterattack.",
      },
    },
    {
      id: "vkg-bishops-gambit-d5",
      name: "vs Bishop's Gambit (c6 + d5)",
      moves: ["e4", "e5", "f4", "exf4", "Bc4", "Nf6", "Nc3", "c6", "d4", "d5", "exd5", "cxd5"],
      notes: {
        9: "Counter-punch right in the center to seize control of e4.",
      },
    },
  ],
};
