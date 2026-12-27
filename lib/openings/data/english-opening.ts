import type { Opening } from "../types";

export const opening: Opening = {
  slug: "english-opening",
  name: "English Opening",
  eco: "A10",
  side: "w",
  difficulty: "Club",
  isFree: false,
  description:
    "A hypermodern flank opening controlling d5 immediately and keeping transpositional flexibility.",
  lines: [
    {
      id: "reversed-sicilian",
      name: "Reversed Sicilian (...e5)",
      moves: ["c4", "e5", "Nc3", "Nf6", "g3", "d5", "cxd5", "Nxd5", "Bg2", "Nb6", "Nf3", "Nc6", "O-O"],
      notes: {
        0: "Clamp down on the d5 square from the flank.",
        2: "Build a flexible fianchetto system targeting d5.",
        6: "Trade your flank c-pawn for Black's central d-pawn.",
        8: "Unleash the bishop along the long light-square diagonal.",
        12: "Castle early and prepare queenside expansion with b4 or d3.",
      },
    },
    {
      id: "symmetrical-english",
      name: "Symmetrical English (...c5)",
      moves: ["c4", "c5", "Nc3", "Nc6", "g3", "g6", "Bg2", "Bg7", "Nf3", "Nf6", "O-O", "O-O", "d4"],
      notes: {
        2: "Keep maximum tension over the central d5 square.",
        6: "Complete the kingside fianchetto to fight along the long diagonal.",
        12: "Break symmetry with a timely central d4 strike.",
      },
    },
    {
      id: "botvinnik-setup",
      name: "Botvinnik System",
      moves: ["c4", "e5", "Nc3", "Nc6", "g3", "g6", "Bg2", "Bg7", "e4", "d6", "Nge2", "f5", "d3"],
      notes: {
        8: "Lock down the d5 outpost in classic Botvinnik style.",
        10: "Keep the f-pawn unobstructed so you can challenge Black's kingside.",
        12: "Reinforce e4 solidly before expanding with f4 or Be3.",
      },
    },
    {
      id: "four-knights-english",
      name: "Four Knights System",
      moves: ["c4", "e5", "Nc3", "Nf6", "Nf3", "Nc6", "g3", "Bb4", "Bg2", "O-O", "O-O", "e4", "Ng5"],
      notes: {
        4: "Develop harmoniously while eyeing d4 and e5.",
        12: "Counter Black's ...e4 advance immediately by attacking the pawn.",
      },
    },
    {
      id: "anglo-indian",
      name: "Anglo-Indian Setup (...Nf6)",
      moves: ["c4", "Nf6", "Nc3", "e6", "e4", "d5", "e5", "d4", "exf6", "dxc3", "bxc3", "Qxf6", "d4"],
      notes: {
        4: "Grab central space immediately when Black omits ...e5 and ...c5.",
        6: "Enter a dynamic, tactical race for central dominance.",
        12: "Claim a strong pawn center supported by an active bishop pair.",
      },
    },
    {
      id: "kramnik-english",
      name: "Against ...e6 and ...d5",
      moves: ["c4", "e6", "Nc3", "d5", "d4", "Nf6", "Nf3", "Be7", "Bf4", "O-O", "e3"],
      notes: {
        4: "Transpose smoothly into a favorable Queen's Gambit structure.",
        8: "Develop the dark-squared bishop actively outside the pawn chain.",
      },
    },
    {
      id: "bremen-reversed",
      name: "Bremen Variation",
      moves: ["c4", "e5", "g3", "Nf6", "Bg2", "c6", "d4", "exd4", "Qxd4", "d5", "Nf3"],
      notes: {
        6: "Strike the center before Black can consolidate the ...c6 setup.",
        8: "Keep the queen centralized since Black's b8 knight cannot easily kick it.",
      },
    },
    {
      id: "ultra-symmetrical",
      name: "Symmetrical with d3",
      moves: ["c4", "c5", "g3", "g6", "Bg2", "Bg7", "Nc3", "Nc6", "e3", "e5", "Nge2", "Nge7", "O-O"],
      notes: {
        8: "Prepare Nge2 and d4 to challenge Black's center cleanly.",
        12: "Complete kingside safety before launching queenside play with Rb1 and b4.",
      },
    },
    {
      id: "kramnik-sicilian",
      name: "Kramnik-Sicilian (e3, Nf3)",
      moves: ["c4", "e5", "Nc3", "Nf6", "Nf3", "Nc6", "e3", "Bb4", "Qc2", "Bxc3", "Qxc3", "Qe7", "d4"],
      notes: {
        8: "Avoid doubled c-pawns by preparing Qxc3.",
        12: "Strike the center immediately after earning the bishop pair.",
      },
    },
    {
      id: "hedgehog-break",
      name: "Against Hedgehog Setup",
      moves: ["c4", "c5", "Nf3", "Nf6", "g3", "b6", "Bg2", "Bb7", "O-O", "e6", "Nc3", "Be7", "d4"],
      notes: {
        12: "Claim central space directly before Black finishes maneuvering.",
      },
    },
    {
      id: "english-closed-bb4",
      name: "Reversed Dragon vs ...Bb4",
      moves: ["c4", "e5", "Nc3", "Nf6", "g3", "Bb4", "Bg2", "O-O", "Nf3", "Re8", "O-O", "e4", "Nd4"],
      notes: {
        12: "Activate the knight centrally and keep flexible control over f5.",
      },
    },
    {
      id: "english-symmetrical-fianchetto",
      name: "Symmetrical Rubinstein",
      moves: ["c4", "c5", "Nf3", "Nc6", "d4", "cxd4", "Nxd4", "Nf6", "Nc3", "e6", "g3", "Qb6", "Nb3"],
      notes: {
        4: "Open the center early to fight for a Tarrasch or Maroczy structure.",
        12: "Evade trades cleanly and aim your knight toward queenside pressure.",
      },
    },
    {
      id: "english-dutch-anglo",
      name: "Against Anglo-Dutch (...f5)",
      moves: ["c4", "f5", "g3", "Nf6", "Bg2", "g6", "Nc3", "Bg7", "d3", "O-O", "Nf3", "d6", "O-O"],
      notes: {
        4: "Control d5 and e4 along the long diagonal to blunt Black's kingside thrust.",
        8: "Keep the center flexible before expanding with e4 or b4.",
      },
    },
    {
      id: "english-caro-setup",
      name: "Against ...c6 Solid",
      moves: ["c4", "c6", "Nf3", "d5", "b3", "Nf6", "Bb2", "Bf5", "g3", "e6", "Bg2"],
      notes: {
        4: "Use the Reti-style double fianchetto to pressure the center from both flanks.",
        10: "Complete flexible harmony before launching c5 or d4.",
      },
    },
    {
      id: "english-mikenas",
      name: "Mikenas-Carls (e4)",
      moves: ["c4", "Nf6", "Nc3", "e6", "e4", "c5", "e5", "Ng8", "Nf3", "Nc6", "d4"],
      notes: {
        6: "Chase the knight back immediately to win huge space.",
        10: "Open the center while Black lags severely in development.",
      },
    },
    {
      id: "english-king-indian",
      name: "Anglo-KID Setup",
      moves: ["c4", "Nf6", "Nc3", "g6", "e4", "d6", "d4", "Bg7", "Nf3", "O-O", "Be2", "e5", "O-O"],
      notes: {
        4: "Seize a classical central space advantage right away.",
        12: "Keep maximal central tension before deciding between d5 and dxe5.",
      },
    },
    {
      id: "english-grunfeld-style",
      name: "Against ...g6 and ...d5",
      moves: ["c4", "Nf6", "Nc3", "g6", "e4", "d6", "g3", "Bg7", "Bg2", "O-O", "Nge2", "c5", "O-O"],
      notes: {
        10: "Keep your f-pawn free and lock down d5 with classic flank control.",
      },
    },
    {
      id: "english-sym-b3",
      name: "Queenside Expansion (b4)",
      moves: ["c4", "c5", "Nc3", "Nc6", "g3", "g6", "Bg2", "Bg7", "a3", "d6", "Rb1", "a5", "d3"],
      notes: {
        8: "Prepare the thematic b4 queenside break behind the g2 bishop.",
        12: "Keep full flexibility across both flanks.",
      },
    },
  ],
};
