import type { Opening } from "../types";

export const opening: Opening = {
  slug: "sicilian-defense",
  name: "Sicilian Defense",
  eco: "B20",
  side: "b",
  difficulty: "Advanced",
  isFree: false,
  description:
    "The fiercest fighting reply to 1.e4 featuring dynamic Najdorf and Dragon structures along the c-file.",
  lines: [
    {
      id: "dragon-basics",
      name: "Dragon Basics",
      moves: ["e4", "c5", "Nf3", "d6", "d4", "cxd4", "Nxd4", "Nf6", "Nc3", "g6", "Be3", "Bg7", "f3", "O-O"],
      notes: {
        1: "Fight for d4 from the flank to create an imbalanced game.",
        3: "Control e5 and clear the path for the c8 bishop.",
        5: "Trade your c-pawn for White's d-pawn to open the c-file.",
        9: "Prepare to fianchetto onto the roaring long diagonal.",
        11: "Complete the Dragon bishop radiating pressure across the board.",
        13: "Castle early and prepare ...Nc6 and ...Rc8 counterplay.",
      },
    },
    {
      id: "najdorf-basics",
      name: "Najdorf Basics",
      moves: ["e4", "c5", "Nf3", "d6", "d4", "cxd4", "Nxd4", "Nf6", "Nc3", "a6", "Be3", "e5", "Nb3", "Be6"],
      notes: {
        9: "Stop Bb5/Nb5 jumps and prepare ...e5 or ...b5 expansion.",
        11: "Seize central space with tempo against the d4 knight.",
        13: "Solidify d5 and complete queenside mobilization.",
      },
    },
    {
      id: "najdorf-bg5",
      name: "Najdorf vs Bg5",
      moves: ["e4", "c5", "Nf3", "d6", "d4", "cxd4", "Nxd4", "Nf6", "Nc3", "a6", "Bg5", "e6", "f4", "Be7"],
      notes: {
        11: "Meet the sharp Bg5 attack solidly by shielding f7 and preparing ...Be7.",
        13: "Unpin the knight and prepare kingside safety.",
      },
    },
    {
      id: "najdorf-bc4",
      name: "Najdorf vs Sozin (Bc4)",
      moves: ["e4", "c5", "Nf3", "d6", "d4", "cxd4", "Nxd4", "Nf6", "Nc3", "a6", "Bc4", "e6", "Bb3", "b5"],
      notes: {
        11: "Blunt the c4 bishop's aim toward f7 immediately.",
        13: "Launch instant queenside expansion with ...b4 ideas.",
      },
    },
    {
      id: "dragon-yugoslav",
      name: "Dragon vs Yugoslav Attack",
      moves: ["e4", "c5", "Nf3", "d6", "d4", "cxd4", "Nxd4", "Nf6", "Nc3", "g6", "Be3", "Bg7", "f3", "O-O", "Qd2", "Nc6"],
      notes: {
        15: "Develop quickly to contest d4 and ready ...Rc8 counterplay.",
      },
    },
    {
      id: "accelerated-dragon",
      name: "Accelerated Dragon",
      moves: ["e4", "c5", "Nf3", "Nc6", "d4", "cxd4", "Nxd4", "g6", "Nc3", "Bg7", "Be3", "Nf6"],
      notes: {
        7: "Omit ...d6 so you can aim for ...d5 in one clean tempo.",
        9: "Claim the long diagonal right away.",
        11: "Develop actively and threaten ...O-O followed by ...d5.",
      },
    },
    {
      id: "alapin-anti-sicilian",
      name: "Alapin Anti-Sicilian",
      moves: ["e4", "c5", "c3", "d5", "exd5", "Qxd5", "d4", "Nf6", "Nf3", "Bg4", "Be2", "e6"],
      notes: {
        3: "Challenge White's center immediately before they play d4.",
        5: "Recapture actively since White cannot hit the queen with Nc3.",
        9: "Pin the f3 knight to pile pressure onto d4.",
      },
    },
    {
      id: "closed-sicilian",
      name: "Closed Sicilian",
      moves: ["e4", "c5", "Nc3", "Nc6", "g3", "g6", "Bg2", "Bg7", "d3", "d6", "f4", "e6", "Nf3", "Nge7"],
      notes: {
        3: "Guard d5 right away and mirror White's setup.",
        5: "Match the fianchetto to fight for the long diagonal.",
        13: "Develop via e7 to keep ...f5 and ...d5 flexible.",
      },
    },
    {
      id: "rossolimo-line",
      name: "Against Rossolimo (Bb5)",
      moves: ["e4", "c5", "Nf3", "Nc6", "Bb5", "g6", "O-O", "Bg7", "Re1", "Nf6"],
      notes: {
        5: "Keep the center flexible and prepare an active fianchetto.",
        9: "Develop smoothly and prepare to castle cleanly.",
      },
    },
    {
      id: "smith-morra",
      name: "Against Smith-Morra Gambit",
      moves: ["e4", "c5", "d4", "cxd4", "c3", "dxc3", "Nxc3", "Nc6", "Nf3", "d6", "Bc4", "e6"],
      notes: {
        5: "Accept the pawn cleanly while staying cautious of rapid attacks.",
        11: "Blunt the c4 bishop's diagonal straight away.",
      },
    },
    {
      id: "najdorf-english-attack",
      name: "Najdorf vs English Attack",
      moves: ["e4", "c5", "Nf3", "d6", "d4", "cxd4", "Nxd4", "Nf6", "Nc3", "a6", "Be3", "e5", "Nb3", "Be6", "f3", "Be7"],
      notes: {
        15: "Develop swiftly so you can castle and prepare ...d5 or ...b5.",
      },
    },
    {
      id: "najdorf-adams-attack",
      name: "Najdorf vs Adams (h3)",
      moves: ["e4", "c5", "Nf3", "d6", "d4", "cxd4", "Nxd4", "Nf6", "Nc3", "a6", "h3", "e5", "Nde2", "h5"],
      notes: {
        13: "Clamp down immediately on White's kingside g4 expansion.",
      },
    },
    {
      id: "najdorf-opocensky",
      name: "Najdorf vs Opocensky (Be2)",
      moves: ["e4", "c5", "Nf3", "d6", "d4", "cxd4", "Nxd4", "Nf6", "Nc3", "a6", "Be2", "e5", "Nb3", "Be7"],
      notes: {
        11: "Seize central space and kick the knight back right away.",
        13: "Prepare smooth castling followed by ...Be6 and ...Nbd7.",
      },
    },
    {
      id: "dragon-classical-be2",
      name: "Dragon vs Classical (Be2)",
      moves: ["e4", "c5", "Nf3", "d6", "d4", "cxd4", "Nxd4", "Nf6", "Nc3", "g6", "Be2", "Bg7", "O-O", "O-O"],
      notes: {
        13: "Castle quickly before preparing ...Nc6 and ...Bd7 counterplay.",
      },
    },
    {
      id: "dragon-maroczy",
      name: "Accelerated Dragon vs Maroczy",
      moves: ["e4", "c5", "Nf3", "Nc6", "d4", "cxd4", "Nxd4", "g6", "c4", "Bg7", "Be3", "Nf6", "Nc3", "O-O"],
      notes: {
        13: "Castle smoothly and stay ready for ...d6, ...Nxd4, and ...b6 breaks.",
      },
    },
    {
      id: "sveshnikov-basics",
      name: "Sveshnikov Counterattack",
      moves: ["e4", "c5", "Nf3", "Nc6", "d4", "cxd4", "Nxd4", "Nf6", "Nc3", "e5", "Ndb5", "d6"],
      notes: {
        9: "Kick the knight immediately and accept a dynamic fight over d5.",
        11: "Stop Nd6+ and prepare ...a6 to chase the intruder back.",
      },
    },
    {
      id: "moscow-variation",
      name: "Against Moscow (Bb5+)",
      moves: ["e4", "c5", "Nf3", "d6", "Bb5+", "Bd7", "Bxd7+", "Qxd7", "O-O", "Nc6"],
      notes: {
        5: "Challenge the bishop cleanly without weakening your pawn structure.",
        9: "Control d4 and prepare ...Nf6 with easy equality.",
      },
    },
    {
      id: "grand-prix-response",
      name: "Against Grand Prix Attack",
      moves: ["e4", "c5", "Nc3", "Nc6", "f4", "g6", "Nf3", "Bg7", "Bb5", "Nd4"],
      notes: {
        9: "Jump straight into d4 to neutralize the pin and hit the b5 bishop.",
      },
    },
    {
      id: "alapin-nf6-reply",
      name: "Alapin vs Nf6 Reply",
      moves: ["e4", "c5", "c3", "Nf6", "e5", "Nd5", "d4", "cxd4", "Nf3", "e6"],
      notes: {
        3: "Provoke e5 right away so you can undermine White's center later.",
        9: "Reinforce d5 and open lines for your dark-squared bishop.",
      },
    },
  ],
};
