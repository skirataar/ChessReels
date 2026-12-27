import type { Opening } from "../types";

export const opening: Opening = {
  slug: "french-defense",
  name: "French Defense",
  eco: "C00",
  side: "b",
  difficulty: "Intermediate",
  isFree: false,
  description:
    "A stubborn counterattacking fortress targeting White's d4 base with relentless pawn breaks.",
  lines: [
    {
      id: "advance-french",
      name: "Advance Variation",
      moves: ["e4", "e6", "d4", "d5", "e5", "c5", "c3", "Nc6", "Nf3", "Qb6"],
      notes: {
        1: "Prepare ...d5 with solid pawn reinforcement.",
        5: "Strike the base of White's pawn chain immediately.",
        7: "Add another piece attacking d4.",
        9: "Maximize triple pressure on d4 and peek at b2.",
      },
    },
    {
      id: "winawer-french",
      name: "Winawer Variation",
      moves: ["e4", "e6", "d4", "d5", "Nc3", "Bb4", "e5", "c5", "a3", "Bxc3+", "bxc3", "Ne7"],
      notes: {
        5: "Pin the c3 knight to undermine White's defense of e4.",
        9: "Shatter White's queenside pawn structure decisively.",
        11: "Prepare ...Qa5 and ...Nbc6 against White's weak c-pawns.",
      },
    },
    {
      id: "tarrasch-french",
      name: "Tarrasch Variation",
      moves: ["e4", "e6", "d4", "d5", "Nd2", "Nf6", "e5", "Nfd7", "Bd3", "c5", "c3", "Nc6"],
      notes: {
        5: "Challenge e4 immediately while sidestepping the c3 pin.",
        7: "Reroute to d7 to support the thematic ...c5 break.",
        9: "Hit d4 right on cue.",
      },
    },
    {
      id: "classical-french",
      name: "Classical Variation",
      moves: ["e4", "e6", "d4", "d5", "Nc3", "Nf6", "Bg5", "Be7", "e5", "Nfd7", "Bxe7", "Qxe7"],
      notes: {
        5: "Put direct pressure on e4 right away.",
        7: "Break the pin calmly before counterattacking.",
        11: "Prepare ...a6 and ...c5 to blow open White's center.",
      },
    },
    {
      id: "exchange-french",
      name: "Exchange Variation",
      moves: ["e4", "e6", "d4", "d5", "exd5", "exd5", "Nf3", "Bd6", "Bd3", "Ne7", "O-O", "O-O"],
      notes: {
        7: "Activate the dark-squared bishop toward White's kingside.",
        9: "Keep the bishop's path open and prepare ...Bf5.",
        11: "Reach a balanced position with smooth piece coordination.",
      },
    },
    {
      id: "rubinstein-french",
      name: "Rubinstein Simplification",
      moves: ["e4", "e6", "d4", "d5", "Nc3", "dxe4", "Nxe4", "Nd7", "Nf3", "Ngf6", "Nxf6+", "Nxf6"],
      notes: {
        5: "Trade pawns to keep the game clean and positional.",
        9: "Challenge the centralized e4 knight immediately.",
        11: "Develop comfortably with zero structural weaknesses.",
      },
    },
    {
      id: "steinitz-french",
      name: "Against Steinitz (e5)",
      moves: ["e4", "e6", "d4", "d5", "Nc3", "Nf6", "e5", "Nfd7", "f4", "c5", "Nf3", "Nc6", "Be3", "cxd4"],
      notes: {
        9: "Counter White's kingside expansion right away in the center.",
        13: "Force White's knight away from its ideal d4 control.",
      },
    },
    {
      id: "burn-french",
      name: "Burn Variation",
      moves: ["e4", "e6", "d4", "d5", "Nc3", "Nf6", "Bg5", "dxe4", "Nxe4", "Be7", "Bxf6", "gxf6"],
      notes: {
        7: "Open the center early to free the light-squared bishop.",
        11: "Seize the bishop pair and the half-open g-file for dynamic play.",
      },
    },
    {
      id: "kia-vs-french",
      name: "Against King's Indian Attack",
      moves: ["e4", "e6", "d3", "d5", "Nd2", "Nf6", "Ngf3", "c5", "g3", "Nc6", "Bg2", "Be7"],
      notes: {
        7: "Grab queenside space while White plays slowly on the kingside.",
        11: "Finish development solidly and castle early.",
      },
    },
    {
      id: "winawer-poisoned-pawn",
      name: "Winawer Poisoned Pawn",
      moves: ["e4", "e6", "d4", "d5", "Nc3", "Bb4", "e5", "c5", "a3", "Bxc3+", "bxc3", "Ne7", "Qg4", "O-O"],
      notes: {
        13: "Meet the aggressive queen sortie coolly by castling or playing ...Qc7.",
      },
    },
    {
      id: "tarrasch-guimard",
      name: "Tarrasch vs ...c5 Direct",
      moves: ["e4", "e6", "d4", "d5", "Nd2", "c5", "exd5", "exd5", "Ngf3", "Nf6", "Bb5+", "Bd7"],
      notes: {
        5: "Challenge d4 immediately without blocking the c-pawn.",
        11: "Block the check cleanly to trade off White's active light-squared bishop.",
      },
    },
    {
      id: "tarrasch-open-c5",
      name: "Tarrasch Open (...c5, Qxd5)",
      moves: ["e4", "e6", "d4", "d5", "Nd2", "c5", "exd5", "Qxd5", "Ngf3", "cxd4", "Bc4", "Qd6"],
      notes: {
        7: "Recapture actively with the queen to target d4.",
        11: "Retreat cleanly to d6 where the queen avoids further tempos.",
      },
    },
    {
      id: "advance-milner-barry",
      name: "Meeting Milner-Barry Gambit",
      moves: ["e4", "e6", "d4", "d5", "e5", "c5", "c3", "Nc6", "Nf3", "Qb6", "Bd3", "cxd4", "cxd4", "Bd7"],
      notes: {
        11: "Open the center to test White's grip on d4.",
        13: "Prepare ...Nxd4 tactics as soon as White slips.",
      },
    },
    {
      id: "advance-bd7-solid",
      name: "Advance with ...Bd7",
      moves: ["e4", "e6", "d4", "d5", "e5", "c5", "c3", "Nc6", "Nf3", "Bd7", "Be2", "Nge7"],
      notes: {
        9: "Avoid early ...Qb6 tactics and prepare ...Nf5 attacking d4.",
      },
    },
    {
      id: "mac-cutcheon-french",
      name: "MacCutcheon Variation",
      moves: ["e4", "e6", "d4", "d5", "Nc3", "Nf6", "Bg5", "Bb4", "e5", "h6", "Bd2", "Bxc3"],
      notes: {
        7: "Counter-pin c3 directly in a ferocious classical battle.",
        9: "Force White's bishop to reveal its intentions immediately.",
      },
    },
    {
      id: "exchange-c5-dynamic",
      name: "Dynamic Exchange (...c5)",
      moves: ["e4", "e6", "d4", "d5", "exd5", "exd5", "c4", "Nf6", "Nc3", "Bb4"],
      notes: {
        9: "Pin c3 aggressively to fight for the d5 square.",
      },
    },
    {
      id: "french-two-knights",
      name: "Against Two Knights (Nf3, Nc3)",
      moves: ["e4", "e6", "Nf3", "d5", "Nc3", "Nf6", "e5", "Nfd7", "d4", "c5"],
      notes: {
        9: "Strike d4 right away to convert into a comfortable Advance structure.",
      },
    },
    {
      id: "advance-nh6-plan",
      name: "Advance Knight Tour (...Nh6)",
      moves: ["e4", "e6", "d4", "d5", "e5", "c5", "c3", "Nc6", "Nf3", "Nh6", "Bxh6", "gxh6"],
      notes: {
        9: "Head toward f5 to clamp down on d4; doubled h-pawns open the g-file.",
      },
    },
  ],
};
