import type { Opening } from "../types";

export const opening: Opening = {
  slug: "pirc-defense",
  name: "Pirc Defense",
  eco: "B07",
  side: "b",
  difficulty: "Club",
  isFree: false,
  description:
    "A coiled counterpunch against 1.e4: lure White into overextending, then smash the center with ...e5 or ...c5.",
  lines: [
    {
      id: "classical-pirc",
      name: "Classical Variation",
      moves: ["e4", "d6", "d4", "Nf6", "Nc3", "g6", "Nf3", "Bg7", "Be2", "O-O", "O-O", "c6"],
      notes: {
        1: "Stay flexible and invite White to show their central plan.",
        5: "Prepare to fianchetto the bishop onto the commanding long diagonal.",
        9: "Get castled quickly before hitting the center.",
        11: "Prepare ...b5 expansion or the thematic ...e5 break.",
      },
    },
    {
      id: "austrian-attack",
      name: "Austrian Attack (f4)",
      moves: ["e4", "d6", "d4", "Nf6", "Nc3", "g6", "f4", "Bg7", "Nf3", "O-O", "Bd3", "Na6"],
      notes: {
        9: "Prioritize king safety against White's aggressive three-pawn center.",
        11: "Prepare the thematic ...c5 strike to dismantle d4 and e4.",
      },
    },
    {
      id: "150-attack",
      name: "Against 150 Attack (Be3)",
      moves: ["e4", "d6", "d4", "Nf6", "Nc3", "g6", "Be3", "c6", "Qd2", "b5", "f3", "Nbd7"],
      notes: {
        7: "Omit castling briefly and launch immediate queenside counterplay.",
        9: "Grab space with ...b5 to distract White from h6/Bh6.",
      },
    },
    {
      id: "byrne-variation",
      name: "Against Bg5",
      moves: ["e4", "d6", "d4", "Nf6", "Nc3", "g6", "Bg5", "Bg7", "Qd2", "h6", "Be3", "c6"],
      notes: {
        9: "Ask the bishop immediately and create luft on the kingside.",
        11: "Keep castling flexible while building ...b5 counterplay.",
      },
    },
    {
      id: "fianchetto-pirc",
      name: "Against g3 Setup",
      moves: ["e4", "d6", "d4", "Nf6", "Nc3", "g6", "g3", "Bg7", "Bg2", "O-O", "Nge2", "e5"],
      notes: {
        11: "Strike e5 cleanly before White finishes consolidating.",
      },
    },
    {
      id: "pirc-c5-strike",
      name: "Instant ...c5 Break",
      moves: ["e4", "d6", "d4", "Nf6", "Nc3", "g6", "Nf3", "Bg7", "Be2", "O-O", "O-O", "c5"],
      notes: {
        11: "Attack d4 straight away to prevent White from keeping a tranquil center.",
      },
    },
    {
      id: "austrian-c5-counter",
      name: "Austrian vs ...c5",
      moves: ["e4", "d6", "d4", "Nf6", "Nc3", "g6", "f4", "Bg7", "Nf3", "c5", "dxc5", "Qa5"],
      notes: {
        9: "Counterattack White's broad center before they play Bd3 and O-O.",
        11: "Target c5 and pin the c3 knight to stay dynamically active.",
      },
    },
    {
      id: "chinese-pirc",
      name: "Against Bc4 Attack",
      moves: ["e4", "d6", "d4", "Nf6", "Nc3", "g6", "Bc4", "Bg7", "Qe2", "O-O", "e5", "Ne8"],
      notes: {
        9: "Castle calmly since White's bishop aims into thin air.",
        11: "Tuck the knight back safely to attack d4 via ...Nc6 or ...c5.",
      },
    },
    {
      id: "austrian-e5-strike",
      name: "Austrian vs ...O-O & e5",
      moves: ["e4", "d6", "d4", "Nf6", "Nc3", "g6", "f4", "Bg7", "Nf3", "O-O", "e5", "Nfd7"],
      notes: {
        11: "Retreat toward d7 to undermine White's center with ...c5.",
      },
    },
    {
      id: "austrian-dragon-c5",
      name: "Austrian Dragon (...Na6, ...c5)",
      moves: ["e4", "d6", "d4", "Nf6", "Nc3", "g6", "f4", "Bg7", "Nf3", "O-O", "Be2", "c5", "dxc5", "Qa5"],
      notes: {
        11: "Smash d4 immediately once White chooses the quieter Be2.",
        13: "Regain the pawn actively while pinning the c3 knight.",
      },
    },
    {
      id: "classical-bg4-plan",
      name: "Classical (...Bg4 Counterplay)",
      moves: ["e4", "d6", "d4", "Nf6", "Nc3", "g6", "Nf3", "Bg7", "Be2", "O-O", "O-O", "Bg4"],
      notes: {
        11: "Pin the f3 knight immediately to increase pressure on d4.",
      },
    },
    {
      id: "pirc-czech-c6",
      name: "Czech Pirc (...c6, ...Nbd7)",
      moves: ["e4", "d6", "d4", "Nf6", "Nc3", "c6", "Nf3", "Bg4", "h3", "Bxf3", "Qxf3", "e5"],
      notes: {
        5: "Keep the center flexible and dodge early e5 tempos.",
        11: "Strike e5 actively after trading off the f3 knight.",
      },
    },
    {
      id: "pirc-150-qa5",
      name: "150 Attack vs ...a6 & ...b5",
      moves: ["e4", "d6", "d4", "Nf6", "Nc3", "g6", "Be3", "Bg7", "Qd2", "c6", "f3", "b5"],
      notes: {
        11: "Race down the queenside immediately before White lands Bh6.",
      },
    },
    {
      id: "pirc-argentine",
      name: "Against Argentine (Be3, Qd2, h4)",
      moves: ["e4", "d6", "d4", "Nf6", "Nc3", "g6", "Be3", "Bg7", "Qd2", "O-O", "O-O-O", "c6", "f3", "b5"],
      notes: {
        13: "Launch an all-out pawn storm against White's castled king.",
      },
    },
    {
      id: "pirc-be3-e5",
      name: "Meeting Be3 with ...e5",
      moves: ["e4", "d6", "d4", "Nf6", "Nc3", "g6", "Be3", "Bg7", "Qd2", "O-O", "Nf3", "e5"],
      notes: {
        11: "Challenge the center right away before White locks in f3 and Bh6.",
      },
    },
    {
      id: "pirc-f3-be3",
      name: "Against Quiet f3 Setup",
      moves: ["e4", "d6", "d4", "Nf6", "Nc3", "g6", "f3", "Bg7", "Be3", "O-O", "Qd2", "Nbd7"],
      notes: {
        11: "Prepare ...e5 or ...c5 flexibly before committing pawns.",
      },
    },
    {
      id: "pirc-bd3-setup",
      name: "Against 4.Bd3 Quiet Line",
      moves: ["e4", "d6", "d4", "Nf6", "Nc3", "g6", "Bd3", "Bg7", "Nf3", "O-O", "O-O", "Nc6"],
      notes: {
        11: "Step up central pressure with ...Bg4 and ...e5 threats.",
      },
    },
    {
      id: "pirc-h3-sideline",
      name: "Meeting Early 4.h3",
      moves: ["e4", "d6", "d4", "Nf6", "Nc3", "g6", "h3", "Bg7", "Nf3", "O-O", "Be3", "c6", "a4", "Nbd7"],
      notes: {
        13: "Stay resilient and prepare ...e5 to open the center cleanly.",
      },
    },
  ],
};
