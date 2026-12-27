import type { Opening } from "../types";

export const opening: Opening = {
  slug: "catalan-opening",
  name: "Catalan Opening",
  eco: "E00",
  side: "w",
  difficulty: "Club",
  isFree: false,
  description:
    "A grandmaster favorite fusing the Queen's Gambit with a devastating kingside fianchetto bishop.",
  lines: [
    {
      id: "open-catalan",
      name: "Open Catalan",
      moves: ["d4", "Nf6", "c4", "e6", "g3", "d5", "Bg2", "dxc4", "Nf3", "Be7", "O-O", "O-O", "Qc2"],
      notes: {
        4: "Prepare the signature Catalan bishop on g2 to radiate pressure down the diagonal.",
        6: "Claim the long light-square diagonal before committing the knights.",
        8: "Develop smoothly and stay ready to win back the c4 pawn.",
        12: "Attack c4 cleanly while preventing ...c5 counterplay.",
      },
    },
    {
      id: "closed-catalan",
      name: "Closed Catalan",
      moves: ["d4", "Nf6", "c4", "e6", "g3", "d5", "Bg2", "Be7", "Nf3", "O-O", "O-O", "Nbd7", "Qc2", "c6"],
      notes: {
        10: "Prioritize king safety before clarifying the central tension.",
        12: "Support the e4 central break and maintain long-term pressure on the diagonal.",
      },
    },
    {
      id: "catalan-b5-hold",
      name: "Meeting ...a6 and ...b5",
      moves: ["d4", "Nf6", "c4", "e6", "g3", "d5", "Bg2", "dxc4", "Nf3", "a6", "O-O", "Nc6", "e3"],
      notes: {
        12: "Solidify d4 and prepare Qe2 to regain the c4 pawn smoothly.",
      },
    },
    {
      id: "catalan-c5",
      name: "Against ...c5 Break",
      moves: ["d4", "Nf6", "c4", "e6", "g3", "d5", "Bg2", "c5", "cxd5", "Nxd5", "Nf3", "Nc6", "O-O", "Be7", "e4"],
      notes: {
        8: "Open the diagonal for your g2 bishop immediately.",
        10: "Develop the knight to prepare castling and control d4.",
        14: "Kick the knight with tempo and seize a broad central pawn duo.",
      },
    },
    {
      id: "bb4-check",
      name: "Meeting ...Bb4+ Check",
      moves: ["d4", "Nf6", "c4", "e6", "g3", "Bb4+", "Bd2", "Be7", "Bg2", "d5", "Nf3", "O-O", "O-O"],
      notes: {
        6: "Challenge the checking bishop immediately to win a useful tempo.",
        8: "Complete the Catalan fianchetto with an improved bishop position.",
      },
    },
    {
      id: "early-c6",
      name: "Slav-Style Catalan",
      moves: ["d4", "d5", "c4", "c6", "g3", "Nf6", "Bg2", "Bf5", "Nf3", "e6", "Nc3"],
      notes: {
        6: "Apply immediate pressure down the h1-a8 diagonal against b7.",
        10: "Keep pressure flexible and prepare Qb3 to hit b7.",
      },
    },
    {
      id: "open-catalan-ne5",
      name: "Classical Recapture with Ne5",
      moves: ["d4", "Nf6", "c4", "e6", "g3", "d5", "Bg2", "dxc4", "Nf3", "Be7", "O-O", "O-O", "Ne5"],
      notes: {
        12: "Activate the knight immediately to clamp down on c4 and c6.",
      },
    },
    {
      id: "qa4-check-line",
      name: "Qa4+ Recapture Line",
      moves: ["d4", "Nf6", "c4", "e6", "g3", "d5", "Bg2", "dxc4", "Qa4+", "Nbd7", "Qxc4", "a6", "Qc2"],
      notes: {
        8: "Regain the c4 pawn swiftly with check.",
        10: "Restore material equality while keeping your bishop laser-focused.",
        12: "Tuck the queen back safely before ...b5 hits it with tempo.",
      },
    },
    {
      id: "catalan-b6-plan",
      name: "Against ...b6 Fianchetto",
      moves: ["d4", "Nf6", "c4", "e6", "g3", "d5", "Bg2", "Be7", "Nf3", "O-O", "O-O", "b6", "cxd5", "exd5", "Nc3"],
      notes: {
        12: "Open the c-file immediately to challenge Black's fianchettoed diagonal.",
      },
    },
    {
      id: "catalan-dxc4-nc6",
      name: "Open Catalan vs ...Nc6",
      moves: ["d4", "Nf6", "c4", "e6", "g3", "d5", "Bg2", "dxc4", "Nf3", "Nc6", "Qa4", "Bb4+", "Bd2"],
      notes: {
        10: "Pin the knight and attack c4 cleanly.",
        12: "Answer the check by fighting straight for the dark squares.",
      },
    },
    {
      id: "catalan-nd7-c5",
      name: "Closed Catalan with Nbd2",
      moves: ["d4", "Nf6", "c4", "e6", "g3", "d5", "Bg2", "Be7", "Nf3", "O-O", "O-O", "Nbd7", "Nbd2", "b6", "b3"],
      notes: {
        12: "Keep the c-file flexible while backing up c4 and preparing e4.",
        14: "Prepare Bb2 to double diagonal pressure against the queenside.",
      },
    },
    {
      id: "catalan-bd7-line",
      name: "Open Catalan vs ...Bd7",
      moves: ["d4", "Nf6", "c4", "e6", "g3", "d5", "Bg2", "dxc4", "Nf3", "Bd7", "O-O", "Bc6", "Nbd2"],
      notes: {
        12: "Attack the c4 pawn while preparing Nxc4 or e4.",
      },
    },
    {
      id: "catalan-bb4-nd2",
      name: "Meeting ...Bb4+ with Nd2",
      moves: ["d4", "Nf6", "c4", "e6", "g3", "Bb4+", "Nd2", "c5", "Nf3", "cxd4", "Nxd4", "Nc6", "Nc2"],
      notes: {
        6: "Keep the bishop pair intact by blocking with the knight.",
        12: "Hit the b4 bishop with tempo to claim the initiative.",
      },
    },
    {
      id: "catalan-c5-dxc5",
      name: "Catalan against ...c5 (dxc5)",
      moves: ["d4", "Nf6", "c4", "e6", "g3", "d5", "Bg2", "c5", "cxd5", "exd5", "Nf3", "Nc6", "O-O"],
      notes: {
        8: "Transition straight into an isolated queen's pawn target on d5.",
        12: "Castle early and prepare Nc3 and Bg5 against the weak d5 pawn.",
      },
    },
    {
      id: "catalan-na4-pressure",
      name: "Positional Na4 against ...c6",
      moves: ["d4", "Nf6", "c4", "e6", "g3", "d5", "Bg2", "c6", "Nf3", "Be7", "O-O", "O-O", "Nc3", "b6", "Ne5"],
      notes: {
        14: "Plant the knight on e5 straight behind the Catalan bishop.",
      },
    },
    {
      id: "catalan-dxc4-a6-a4",
      name: "Stopping ...b5 with a4",
      moves: ["d4", "Nf6", "c4", "e6", "g3", "d5", "Bg2", "dxc4", "Nf3", "a6", "O-O", "Nc6", "a4", "Rb8", "e3"],
      notes: {
        12: "Clamp down immediately on ...b5 before regaining c4.",
      },
    },
    {
      id: "catalan-dxc4-be7-a4",
      name: "Open Catalan with a4 Clamp",
      moves: ["d4", "Nf6", "c4", "e6", "g3", "d5", "Bg2", "dxc4", "Nf3", "Be7", "O-O", "O-O", "Na3", "Bxa3", "bxa3"],
      notes: {
        12: "Challenge c4 right away and accept the bishop pair if Black trades.",
      },
    },
    {
      id: "catalan-qgd-switch",
      name: "Catalan against ...dxc4 early",
      moves: ["d4", "Nf6", "c4", "e6", "g3", "d5", "Bg2", "dxc4", "Nf3", "c5", "O-O", "Nc6", "Qa4", "cxd4", "Nxd4"],
      notes: {
        12: "Pin the c6 knight cleanly down the e8-a4 diagonal.",
        14: "Exploit the pin on c6 while ripping open the center.",
      },
    },
  ],
};
