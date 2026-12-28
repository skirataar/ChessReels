import type { Opening } from "../types";

export const opening: Opening = {
  slug: "vs-sicilian",
  name: "vs Sicilian",
  eco: "B22",
  side: "w",
  category: "counter",
  difficulty: "Advanced",
  isFree: false,
  description:
    "Neutralize Black's sharpest 1...c5 weapons with the Alapin, Rossolimo, Moscow, Grand Prix, and Open Sicilian attacks.",
  lines: [
    {
      id: "vsic-alapin-nf6",
      name: "Alapin vs Nf6",
      moves: ["e4", "c5", "c3", "Nf6", "e5", "Nd5", "d4", "cxd4", "Nf3", "Nc6", "Bc4", "Nb6", "Bb3"],
      notes: {
        2: "Prepare a rock-solid d4 pawn center while sidestepping heavy Open Sicilian theory.",
        4: "Kick the knight immediately and seize central space with tempo.",
        10: "Develop actively with a second tempo on the d5 knight.",
      },
    },
    {
      id: "vsic-alapin-d5",
      name: "Alapin vs d5",
      moves: ["e4", "c5", "c3", "d5", "exd5", "Qxd5", "d4", "Nf6", "Nf3", "Bg4", "Be2", "e6", "O-O"],
      notes: {
        6: "Claim the center with tempo against Black's early queen sortie.",
        10: "Unpin the f3 knight quietly and prepare fast kingside castling.",
        12: "Tuck the king away before launching c4 or h3 to challenge Black's pieces.",
      },
    },
    {
      id: "vsic-alapin-e6",
      name: "Alapin vs e6",
      moves: ["e4", "c5", "c3", "e6", "d4", "d5", "e5", "Nc6", "Nf3", "Qb6", "a3", "c4", "Nbd2"],
      notes: {
        6: "Fix the center with a French-like pawn chain where c3 already supports d4.",
        10: "Prepare b4 expansion and shut down ...Bb4+ counterplay.",
        12: "Develop harmoniously and prepare to undermine Black's queenside lock with b3.",
      },
    },
    {
      id: "vsic-closed-mainline",
      name: "Closed Sicilian Mainline",
      moves: ["e4", "c5", "Nc3", "Nc6", "g3", "g6", "Bg2", "Bg7", "d3", "d6", "Be3", "Rb8", "Qd2"],
      notes: {
        4: "Choose a flexible fianchetto setup that keeps the center closed against flank counterplay.",
        10: "Connect the rooks soon and prepare Bh6 to trade Black's dark-squared bishop.",
        12: "Back up Bh6 ideas while keeping both castling wings open.",
      },
    },
    {
      id: "vsic-closed-e6",
      name: "Closed Sicilian vs e6",
      moves: ["e4", "c5", "Nc3", "Nc6", "f4", "g6", "Nf3", "Bg7", "Bb5", "Nd4", "O-O", "Nxb5", "Nxb5"],
      notes: {
        8: "Pin the c6 knight and threaten Bxc6 to damage Black's queenside structure.",
        10: "Castle rapidly and leave the c3 knight ready to challenge Black's setup.",
      },
    },
    {
      id: "vsic-grand-prix-nc6",
      name: "Grand Prix Attack vs Nc6",
      moves: ["e4", "c5", "Nc3", "Nc6", "f4", "g6", "Nf3", "Bg7", "Bc4", "e6", "f5", "exf5", "d3"],
      notes: {
        4: "Stake out kingside attacking space early with the Grand Prix f4 thrust.",
        8: "Point the light-squared bishop straight at f7.",
        10: "Crack open the f-file and dark squares before Black finishes castling.",
      },
    },
    {
      id: "vsic-grand-prix-d5",
      name: "Grand Prix vs d5 Counter",
      moves: ["e4", "c5", "f4", "d5", "exd5", "Nf6", "Bb5+", "Bd7", "Bxd7+", "Qxd7", "c4", "e6"],
      notes: {
        6: "Insert an accurate check to disrupt Black's smooth piece recapture.",
        10: "Grip the extra d5 pawn firmly while forcing Black to fight for compensation.",
      },
    },
    {
      id: "vsic-rossolimo-g6",
      name: "Rossolimo vs g6",
      moves: ["e4", "c5", "Nf3", "Nc6", "Bb5", "g6", "Bxc6", "bxc6", "O-O", "Bg7", "Re1", "Nh6", "c3"],
      notes: {
        4: "Side-step the Sveshnikov and Kalashnikov with an immediate bishop pin.",
        6: "Inflict doubled c-pawns while keeping your structure compact and healthy.",
        12: "Prepare a rock-solid d4 break right through the center.",
      },
    },
    {
      id: "vsic-rossolimo-e6",
      name: "Rossolimo vs e6",
      moves: ["e4", "c5", "Nf3", "Nc6", "Bb5", "e6", "O-O", "Nge7", "c3", "a6", "Ba4", "b5", "Bc2"],
      notes: {
        6: "Get your king safe immediately before deciding whether to trade on c6.",
        8: "Build support for d4 while keeping the b5 bishop flexible.",
        12: "Tuck the bishop onto the active b1-h7 diagonal aiming at Black's kingside.",
      },
    },
    {
      id: "vsic-rossolimo-d6",
      name: "Rossolimo vs Bd7",
      moves: ["e4", "c5", "Nf3", "Nc6", "Bb5", "d6", "O-O", "Bd7", "Re1", "Nf6", "c3", "a6", "Bf1"],
      notes: {
        6: "Castle swiftly before committing your central pawns.",
        10: "Prepare d4 while keeping the light-squared bishop protected.",
        12: "Preserve the bishop cleanly so it can fianchetto on g2 or recapture c4 later.",
      },
    },
    {
      id: "vsic-moscow-bd7",
      name: "Moscow Variation vs Bd7",
      moves: ["e4", "c5", "Nf3", "d6", "Bb5+", "Bd7", "Bxd7+", "Qxd7", "c4", "Nc6", "Nc3", "Nf6", "d4"],
      notes: {
        4: "Answer 2...d6 with check to trade off Black's light-squared bishop cleanly.",
        8: "Establish a Maroczy-style bind over d5 before Black develops smoothly.",
        12: "Expand centrally once the d5 square is securely under control.",
      },
    },
    {
      id: "vsic-moscow-nd7",
      name: "Moscow Variation vs Nd7",
      moves: ["e4", "c5", "Nf3", "d6", "Bb5+", "Nd7", "d4", "Ngf6", "O-O", "cxd4", "Qxd4", "a6", "Bxd7+"],
      notes: {
        6: "Blast open the center immediately since Black blocked their c8 bishop.",
        10: "Centralize the queen safely with clear development lead.",
      },
    },
    {
      id: "vsic-english-attack-najdorf",
      name: "English Attack vs Najdorf",
      moves: ["e4", "c5", "Nf3", "d6", "d4", "cxd4", "Nxd4", "Nf6", "Nc3", "a6", "Be3", "e5", "Nb3", "Be6", "f3"],
      notes: {
        10: "Launch the modern English Attack setup with Be3, f3, and Qd2.",
        12: "Step back cleanly to clear the path for f3, g4, and queenside castling.",
        14: "Shut down ...Ng4 tricks and prepare the g4 kingside pawn storm.",
      },
    },
    {
      id: "vsic-najdorf-bg5",
      name: "Sharp 6.Bg5 vs Najdorf",
      moves: ["e4", "c5", "Nf3", "d6", "d4", "cxd4", "Nxd4", "Nf6", "Nc3", "a6", "Bg5", "e6", "f4", "Be7", "Qf3"],
      notes: {
        10: "Put maximum pressure on f6 and challenge Black's Najdorf immediately.",
        12: "Claim kingside space and threaten e5 central breaks.",
        14: "Clear the first rank for O-O-O while lining up on the long diagonal.",
      },
    },
    {
      id: "vsic-yugoslav-dragon",
      name: "Yugoslav Attack vs Dragon",
      moves: ["e4", "c5", "Nf3", "d6", "d4", "cxd4", "Nxd4", "Nf6", "Nc3", "g6", "Be3", "Bg7", "f3", "O-O", "Qd2"],
      notes: {
        10: "Anchor the d4 knight and guard against ...Ng4 tactics.",
        12: "Prevent ...Ng4 and build the launchpad for a g4-h4 kingside pawn storm.",
        14: "Prepare Bh6 to eliminate the Dragon bishop and castle queenside.",
      },
    },
    {
      id: "vsic-rauzer-classical",
      name: "Richter-Rauzer vs Classical",
      moves: ["e4", "c5", "Nf3", "d6", "d4", "cxd4", "Nxd4", "Nf6", "Nc3", "Nc6", "Bg5", "e6", "Qd2", "a6", "O-O-O"],
      notes: {
        10: "Pin the f6 knight immediately and threaten to double Black's kingside pawns.",
        12: "Prepare O-O-O and put immediate pressure down the d-file.",
        14: "Bring your rook straight onto the half-open d-file facing d6.",
      },
    },
    {
      id: "vsic-maroczy-bind",
      name: "Maroczy Bind vs Accelerated Dragon",
      moves: ["e4", "c5", "Nf3", "Nc6", "d4", "cxd4", "Nxd4", "g6", "c4", "Bg7", "Be3", "Nf6", "Nc3", "O-O", "Be2"],
      notes: {
        8: "Lock down the d5 square permanently with the Maroczy Bind.",
        10: "Defend the centralized d4 knight cleanly with development.",
        14: "Complete minor piece development calmly before castling.",
      },
    },
    {
      id: "vsic-smith-morra",
      name: "Smith-Morra Gambit Accepted",
      moves: ["e4", "c5", "d4", "cxd4", "c3", "dxc3", "Nxc3", "Nc6", "Nf3", "d6", "Bc4", "e6", "O-O"],
      notes: {
        4: "Sacrifice a pawn for blazing open files and two-tempo development lead.",
        10: "Eye f7 immediately while preparing Qe2 and Rd1.",
        12: "Castle fast so the rook can swing into the open d-file with tempo.",
      },
    },
    {
      id: "vsic-taimanov-english",
      name: "English Setup vs Taimanov",
      moves: ["e4", "c5", "Nf3", "e6", "d4", "cxd4", "Nxd4", "Nc6", "Nc3", "Qc7", "Be3", "a6", "Qd2", "Nf6", "O-O-O"],
      notes: {
        10: "Develop flexibly without letting Black gain easy play against e4 or c4.",
        12: "Link the rooks and keep both f3 and f4 attacks in reserve.",
        14: "Castle queenside into a sharp race with immediate d-file control.",
      },
    },
  ],
};
