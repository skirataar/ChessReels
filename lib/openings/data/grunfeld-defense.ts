import type { Opening } from "../types";

export const opening: Opening = {
  slug: "grunfeld-defense",
  name: "Grünfeld Defense",
  eco: "D80",
  side: "b",
  category: "repertoire",
  difficulty: "Advanced",
  isFree: false,
  description:
    "Allow White a big pawn center only to shred it with your fianchettoed g7 bishop, ...c5 breaks, and relentless diagonal pressure.",
  lines: [
    {
      id: "gd-classical-exchange",
      name: "Classical Exchange (Ne2 + Nc6)",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "d5", "cxd5", "Nxd5", "e4", "Nxc3", "bxc3", "Bg7", "Bc4", "c5", "Ne2", "Nc6"],
      notes: {
        5: "Challenge White's center immediately with ...d5.",
        13: "Strike White's d4-c3 center before White settles comfortably.",
        15: "Increase diagonal and central pressure onto d4 right away.",
      },
    },
    {
      id: "gd-modern-exchange-qa5",
      name: "Modern Exchange (Be3 + Qa5)",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "d5", "cxd5", "Nxd5", "e4", "Nxc3", "bxc3", "Bg7", "Be3", "c5", "Rc1", "Qa5"],
      notes: {
        15: "Pin the a2 pawn and ramp up pressure against c3 and d4.",
      },
    },
    {
      id: "gd-modern-exchange-rb1",
      name: "Modern Exchange vs Rb1",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "d5", "cxd5", "Nxd5", "e4", "Nxc3", "bxc3", "Bg7", "Nf3", "c5", "Rb1", "O-O"],
      notes: {
        15: "Castle first before deciding between ...Nc6, ...b6, or ...cxd4.",
      },
    },
    {
      id: "gd-exchange-bg4",
      name: "Exchange Pin with Bg4",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "d5", "cxd5", "Nxd5", "e4", "Nxc3", "bxc3", "Bg7", "Bc4", "c5", "Nf3", "Nc6"],
      notes: {
        15: "Aim every piece toward d4 while ...Bg4 stands ready.",
      },
    },
    {
      id: "gd-exchange-qa4-c5",
      name: "Exchange vs 7.Qa4+ (Nd7 + c5)",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "d5", "cxd5", "Nxd5", "e4", "Nxc3", "bxc3", "Bg7", "Qa4+", "Nd7", "Nf3", "O-O"],
      notes: {
        13: "Block check cleanly so ...c5 remains ready with tempo.",
      },
    },
    {
      id: "gd-russian-bg4",
      name: "Russian System vs Qb3 (Bg4)",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "d5", "Nf3", "Bg7", "Qb3", "dxc4", "Qxc4", "O-O", "e4", "Bg4"],
      notes: {
        9: "Give up the central tension cleanly to target White's queen and d4 pawn.",
        13: "Activate your light-squared bishop immediately with pressure on f3 and d4.",
      },
    },
    {
      id: "gd-russian-prins",
      name: "Russian System Prins (a6 + b5)",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "d5", "Nf3", "Bg7", "Qb3", "dxc4", "Qxc4", "O-O", "e4", "a6"],
      notes: {
        13: "Prepare ...b5 with tempo against White's queen and ...Bb7 fianchetto.",
      },
    },
    {
      id: "gd-russian-hungarian",
      name: "Russian Hungarian (Na6 + c5)",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "d5", "Nf3", "Bg7", "Qb3", "dxc4", "Qxc4", "O-O", "e4", "Na6"],
      notes: {
        13: "Clear the c-pawn so ...c5 hits White's center cleanly.",
      },
    },
    {
      id: "gd-russian-smyslov",
      name: "Russian Smyslov (Bg4 + Nfd7)",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "d5", "Nf3", "Bg7", "Qb3", "dxc4", "Qxc4", "O-O", "e4", "Bg4", "Be3", "Nfd7"],
      notes: {
        15: "Unblock the g7 bishop and prepare ...Nb6 plus ...Nc6.",
      },
    },
    {
      id: "gd-fianchetto-nb6",
      name: "vs Fianchetto (cxd5 + Nb6)",
      moves: ["d4", "Nf6", "c4", "g6", "Nf3", "Bg7", "g3", "d5", "Bg2", "O-O", "cxd5", "Nxd5", "O-O", "Nb6"],
      notes: {
        13: "Step back flexibly to make room for ...Nc6 and ...e5.",
      },
    },
    {
      id: "gd-fianchetto-e4-oo",
      name: "vs Fianchetto Immediate e4",
      moves: ["d4", "Nf6", "c4", "g6", "g3", "Bg7", "Bg2", "d5", "cxd5", "Nxd5", "e4", "Nb6", "Ne2", "O-O"],
      notes: {
        11: "Retreat smoothly to target d4 with ...Nc6 and ...Bg4.",
      },
    },
    {
      id: "gd-fianchetto-c3-gambit",
      name: "vs Fianchetto (dxc4 + c3)",
      moves: ["d4", "Nf6", "c4", "g6", "g3", "Bg7", "Bg2", "d5", "Nf3", "O-O", "O-O", "dxc4", "Na3", "c3"],
      notes: {
        13: "Crack White's queenside pawn structure immediately.",
      },
    },
    {
      id: "gd-vs-bf4-qa5",
      name: "vs 4.Bf4 (c5 + Qa5)",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "d5", "Bf4", "Bg7", "e3", "O-O", "Rc1", "c5", "dxc5", "Qa5"],
      notes: {
        13: "Pin the c3 knight and unleash ...Ne4 tricks.",
      },
    },
    {
      id: "gd-vs-bf4-be6",
      name: "vs 4.Bf4 (c5 + Be6)",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "d5", "Bf4", "Bg7", "Nf3", "O-O", "e3", "c5", "dxc5", "Be6"],
      notes: {
        13: "Challenge White's central pawns with active piece play.",
      },
    },
    {
      id: "gd-vs-e3-solid",
      name: "vs 4.e3 Solid (Nb6)",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "d5", "e3", "Bg7", "Nf3", "O-O", "cxd5", "Nxd5", "Bc4", "Nb6"],
      notes: {
        13: "Gain tempo against the c4 bishop and prepare ...c5.",
      },
    },
    {
      id: "gd-vs-bg5-ne4",
      name: "vs 4.Bg5 (Ne4 + Be6)",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "d5", "Bg5", "Ne4", "Bh4", "Nxc3", "bxc3", "dxc4", "e3", "Be6"],
      notes: {
        7: "Challenge the annoying pin straight away with a centralized knight.",
        13: "Cling to the extra pawn comfortably while guarding c4.",
      },
    },
    {
      id: "gd-stockholm-c5",
      name: "Stockholm Line vs Bg5 (c5)",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "d5", "Bg5", "Ne4", "Nxe4", "dxe4", "Qd2", "Bg7", "O-O-O", "c5"],
      notes: {
        13: "Strike immediately toward White's queenside-castled king.",
      },
    },
    {
      id: "gd-vs-anti-f3",
      name: "vs Anti-Grunfeld 3.f3 (c5)",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "d5", "f3", "c5", "cxd5", "Nxd5", "dxc5", "Nxc3", "Qxd8+", "Kxd8"],
      notes: {
        7: "Challenge the center immediately while White's kingside lags behind.",
      },
    },
  ],
};
