import type { Opening } from "../types";

export const opening: Opening = {
  slug: "ruy-lopez",
  name: "Ruy Lopez",
  eco: "C60",
  side: "w",
  difficulty: "Intermediate",
  isFree: false,
  description:
    "The Spanish Opening: apply lasting positional pressure on c6 and fight for classic central dominance.",
  lines: [
    {
      id: "morphy-mainline",
      name: "Morphy Defense Closed",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "a6", "Ba4", "Nf6", "O-O", "Be7", "Re1", "b5", "Bb3"],
      notes: {
        4: "Develop with indirect pressure against e5 by targeting its defender.",
        6: "Maintain the pin-like tension along the a4-e8 diagonal.",
        8: "Castle early and leave the e5 pawn tactically poisoned for now.",
        10: "Protect e4 and actually threaten Bxc6 followed by Nxe5.",
        12: "Retreat to the ideal diagonal aiming directly at f7.",
      },
    },
    {
      id: "berlin-defense",
      name: "Berlin Defense",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "Nf6", "O-O", "Nxe4", "d4", "Nd6", "Bxc6", "dxc6", "dxe5"],
      notes: {
        6: "Castle cleanly rather than defending e5 passively.",
        8: "Strike the center immediately to exploit Black's uncastled king.",
        10: "Trade the bishop to damage Black's pawn structure.",
        12: "Push back the knight and seize a crisp kingside pawn majority.",
      },
    },
    {
      id: "exchange-lopez",
      name: "Exchange Variation",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "a6", "Bxc6", "dxc6", "O-O", "f6", "d4", "exd4", "Nxd4"],
      notes: {
        6: "Give up the bishop pair to inflict permanent doubled c-pawns.",
        8: "Develop rapidly while leaving e5 tactically difficult to defend.",
        10: "Open central files immediately to maximize your healthier pawn structure.",
      },
    },
    {
      id: "marshall-anti",
      name: "Anti-Marshall Setup",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "a6", "Ba4", "Nf6", "O-O", "Be7", "Re1", "b5", "Bb3", "O-O", "a4"],
      notes: {
        14: "Challenge b5 immediately to prevent Black's ferocious Marshall Gambit.",
      },
    },
    {
      id: "open-spanish",
      name: "Open Spanish",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "a6", "Ba4", "Nf6", "O-O", "Nxe4", "d4", "b5", "Bb3", "d5"],
      notes: {
        10: "Rip open the center right away while Black's king is still on e8.",
        12: "Keep the bishop on its dangerous b3 diagonal toward f7.",
      },
    },
    {
      id: "steinitz-deferred",
      name: "Deferred Steinitz",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "a6", "Ba4", "d6", "c3", "Bd7", "d4", "Nf6", "O-O"],
      notes: {
        8: "Prepare d4 while giving your bishop an escape square on c2.",
        10: "Take firm control of the center while Black stays cramped.",
      },
    },
    {
      id: "schliemann-defense",
      name: "Meeting Schliemann Gambit",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "f5", "Nc3", "fxe4", "Nxe4", "d5", "Nxe5"],
      notes: {
        6: "Meet Black's aggressive ...f5 gambit calmly with solid development.",
        8: "Recapture actively and keep every piece pointed at Black's king.",
        10: "Exploit the pinned c6 knight with a decisive central tactic.",
      },
    },
    {
      id: "cozio-defense",
      name: "Against Cozio Defense",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "Nge7", "c3", "g6", "d4", "exd4", "cxd4", "Bg7", "d5"],
      notes: {
        6: "Build a broad central pawn front immediately against the passive knight.",
        8: "Strike d4 cleanly to capitalize on Black's slow development.",
        12: "Chase the knight away and seize commanding central space.",
      },
    },
    {
      id: "bird-variation",
      name: "Against Bird's Variation",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "Nd4", "Nxd4", "exd4", "O-O", "c6", "Bc4", "Nf6", "Re1"],
      notes: {
        6: "Simplify the doubled knights to create an unbalanced pawn target on d4.",
        8: "Castle early and prepare to pressure Black's center.",
        10: "Re-aim the bishop at f7 with active threats.",
        12: "Control the open e-file before Black gets castled.",
      },
    },
    {
      id: "classical-cordel",
      name: "Classical (...Bc5) Line",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "Bc5", "c3", "Nf6", "O-O", "O-O", "d4", "Bb6", "Bg5"],
      notes: {
        6: "Prepare d4 with tempo against Black's active bishop.",
        10: "Take full control of the center right after castling.",
        12: "Pin the f6 knight to turn up pressure on e5.",
      },
    },
    {
      id: "anti-berlin-d3",
      name: "Anti-Berlin (d3) Solid",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "Nf6", "d3", "Bc5", "c3", "O-O", "O-O", "d6", "Nbd2"],
      notes: {
        6: "Sidestep the Berlin Endgame completely and play a rich strategic battle.",
        12: "Prepare the classic Re1-f1-g3 kingside knight tour.",
      },
    },
    {
      id: "chigorin-lopez",
      name: "Mainline Chigorin Setup",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "a6", "Ba4", "Nf6", "O-O", "Be7", "Re1", "b5", "Bb3", "d6", "c3", "O-O"],
      notes: {
        14: "Prepare d4 to build the dream classical pawn center.",
      },
    },
    {
      id: "arkhangelsk-lopez",
      name: "Meeting Arkhangelsk (...b5, ...Bb7)",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "a6", "Ba4", "Nf6", "O-O", "b5", "Bb3", "Bb7", "d3", "Be7", "a4"],
      notes: {
        12: "Side-step tactical sacrifices on e4 with flexible central control.",
        14: "Challenge Black's extended queenside pawns right away.",
      },
    },
    {
      id: "smyslov-zaitsev",
      name: "Worrall Attack (Qe2)",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "a6", "Ba4", "Nf6", "O-O", "Be7", "Qe2", "b5", "Bb3", "O-O", "c3"],
      notes: {
        10: "Use the Worrall queen placement to defend e4 and prepare Rd1.",
        14: "Get ready for d4 right on schedule.",
      },
    },
    {
      id: "steinitz-old",
      name: "Old Steinitz Defense",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "d6", "d4", "Bd7", "Nc3", "Nf6", "O-O", "Be7", "Re1"],
      notes: {
        6: "Hit the center immediately against Black's cramped setup.",
        12: "Keep maximal pressure on e5 until Black concedes the center.",
      },
    },
    {
      id: "modern-steinitz-noahs-ark",
      name: "Avoiding Noah's Ark Trap",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "a6", "Ba4", "d6", "d4", "b5", "Bb3", "Nxd4", "Nxd4", "exd4", "Bd5"],
      notes: {
        14: "Skip Qxd4 and attack the a8 rook first to dodge the infamous Noah's Ark trap.",
      },
    },
    {
      id: "delayed-exchange",
      name: "Delayed Exchange Variation",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "a6", "Ba4", "Nf6", "O-O", "Be7", "Bxc6", "dxc6", "d3"],
      notes: {
        10: "Wait until Black commits ...Be7 before trading on c6.",
        12: "Guard e4 solidly while leaving Black with awkward doubled c-pawns.",
      },
    },
    {
      id: "fianchetto-smyslov",
      name: "Against Smyslov (...g6)",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "g6", "c3", "Bg7", "d4", "exd4", "cxd4", "Nge7", "d5"],
      notes: {
        8: "Claim the entire center while Black spends time fianchettoing.",
        12: "Push the knight backward and dominate central space.",
      },
    },
  ],
};
