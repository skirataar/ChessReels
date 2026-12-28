import type { Opening } from "../types";

export const opening: Opening = {
  slug: "vs-scotch-game",
  name: "vs Scotch Game",
  eco: "C45",
  side: "b",
  category: "counter",
  difficulty: "Intermediate",
  isFree: false,
  description:
    "Neutralize White's open-center Scotch Game and Scotch Gambit using the Classical Bc5, Schmidt Nf6, and crisp central counterstrikes.",
  lines: [
    {
      id: "vsg-classical-qf6",
      name: "Classical Bc5 vs Be3 (Qf6)",
      moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Nxd4", "Bc5", "Be3", "Qf6", "c3", "Nge7"],
      notes: {
        7: "Develop with tempo straight at the centralized d4 knight.",
        9: "Increase pressure on d4 and force White to spend a move with c3.",
        11: "Prepare ...d5 or ...O-O without walking into pins.",
      },
    },
    {
      id: "vsg-classical-nb3",
      name: "Classical Bc5 vs 5.Nb3",
      moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Nxd4", "Bc5", "Nb3", "Bb6", "Nc3", "Nf6", "Bg5", "h6"],
      notes: {
        9: "Keep the bishop active along the a7-g1 diagonal.",
        13: "Challenge the pin immediately to relieve all pressure.",
      },
    },
    {
      id: "vsg-classical-nxc6",
      name: "Classical Bc5 vs 5.Nxc6",
      moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Nxd4", "Bc5", "Nxc6", "Qf6", "Qd2", "dxc6"],
      notes: {
        9: "Ignore the knight briefly to create an instant mate threat on f2.",
        11: "Open the d-file cleanly for rapid development.",
      },
    },
    {
      id: "vsg-classical-ne5",
      name: "Classical Qf6 + Ne5 Maneuver",
      moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Nxd4", "Bc5", "Be3", "Qf6", "c3", "Nge7", "Bc4", "Ne5"],
      notes: {
        13: "Leap into e5 with tempo against the c4 bishop.",
      },
    },
    {
      id: "vsg-schmidt-qe7",
      name: "Schmidt Nf6 vs Nxc6",
      moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Nxd4", "Nf6", "Nxc6", "bxc6", "e5", "Qe7", "Qe2", "Nd5"],
      notes: {
        7: "Counter-attack e4 immediately to force White into early clarity.",
        11: "Pin the e5 pawn with tempo and clear d5 for the knight.",
      },
    },
    {
      id: "vsg-schmidt-nc3-bb4",
      name: "Schmidt vs 5.Nc3 (Bb4 + d5)",
      moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Nxd4", "Nf6", "Nc3", "Bb4", "Nxc6", "bxc6", "Bd3", "d5"],
      notes: {
        9: "Pin the c3 knight to tie White down on e4.",
        13: "Strike back in the center right away for easy equality.",
      },
    },
    {
      id: "vsg-mieses-nb6",
      name: "vs Mieses c4 (Nb6)",
      moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Nxd4", "Nf6", "Nxc6", "bxc6", "e5", "Qe7", "Qe2", "Nd5", "c4", "Nb6"],
      notes: {
        15: "Step back toward c4-target squares while preparing ...Ba6 and ...Qe6.",
      },
    },
    {
      id: "vsg-mieses-ba6",
      name: "vs Mieses c4 (Ba6 Pin)",
      moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Nxd4", "Nf6", "Nxc6", "bxc6", "e5", "Qe7", "Qe2", "Nd5", "c4", "Ba6"],
      notes: {
        15: "Pin the c4 pawn against White's queen to create sharp tactical counterplay.",
      },
    },
    {
      id: "vsg-steinitz-qh4",
      name: "Steinitz Qh4 Counter",
      moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Nxd4", "Qh4", "Nc3", "Bb4", "Be2", "Qxe4", "Nb5", "Bxc3+"],
      notes: {
        7: "Target e4 immediately and drag White into unfamiliar tactical terrain.",
        13: "Disrupt White's queenside before defending c7 calmly.",
      },
    },
    {
      id: "vsg-gambit-bc5-bb4",
      name: "vs Scotch Gambit (Bc5 + Bb4+)",
      moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Bc4", "Bc5", "c3", "Nf6", "cxd4", "Bb4+"],
      notes: {
        9: "Counter-attack e4 rather than letting White take over the center.",
        11: "Transpose safely into an equal Italian Giuoco Piano line.",
      },
    },
    {
      id: "vsg-gambit-nf6-d5",
      name: "vs Scotch Gambit (Nf6 + d5)",
      moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Bc4", "Nf6", "e5", "d5", "Bb5", "Ne4"],
      notes: {
        9: "Strike back immediately in the center instead of retreating the knight.",
        11: "Plant the knight on e4 with strong control over c3 and f2.",
      },
    },
    {
      id: "vsg-gambit-dubois-reti",
      name: "vs Scotch Gambit 5.O-O (Nxe4)",
      moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Bc4", "Nf6", "O-O", "Nxe4", "Re1", "d5", "Bxd5", "Qxd5"],
      notes: {
        11: "Anchor the centralized knight with ...d5.",
        13: "Stay ahead in central activity after the tactical sequence.",
      },
    },
    {
      id: "vsg-gambit-ng5-qe7",
      name: "vs 5.Ng5 (d5 + Qe7+)",
      moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Bc4", "Nf6", "Ng5", "d5", "exd5", "Qe7+"],
      notes: {
        11: "Insert check to prevent White from castling smoothly before recapturing on d5.",
      },
    },
    {
      id: "vsg-gambit-bb4-be7",
      name: "vs Scotch Gambit Bb4+",
      moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Bc4", "Bb4+", "c3", "dxc3", "bxc3", "Be7"],
      notes: {
        11: "Retreat cleanly after disrupting White's queenside pawns.",
      },
    },
    {
      id: "vsg-goring-accepted",
      name: "vs Goring Gambit (Bb4 + d6)",
      moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "c3", "dxc3", "Nxc3", "Bb4", "Bc4", "d6"],
      notes: {
        9: "Pin the c3 knight to slow down White's central push.",
        11: "Solidify e5 cleanly before playing ...Nf6 and ...O-O.",
      },
    },
    {
      id: "vsg-goring-declined-d5",
      name: "Declining Goring Gambit with d5",
      moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "c3", "d5", "exd5", "Qxd5", "cxd4", "Bg4"],
      notes: {
        7: "Counter-strike the center immediately to neutralize White's gambit.",
        11: "Pile pressure onto the isolated d4 pawn.",
      },
    },
    {
      id: "vsg-blumenfeld-kd8",
      name: "vs Blumenfeld 6.Nb5 (Kd8)",
      moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Nxd4", "Bc5", "Be3", "Qf6", "Nb5", "Bxe3", "fxe3", "Kd8"],
      notes: {
        13: "Defend c7 calmly while keeping White's pawns shattered and queen trapped out of play.",
      },
    },
    {
      id: "vsg-classical-c3-d5",
      name: "vs 5.c3 Quiet (d5 Counter)",
      moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Nxd4", "Bc5", "c3", "Nf6", "Nxc6", "bxc6", "Bd3", "d5"],
      notes: {
        13: "Equalize right away by challenging White's e4 pawn.",
      },
    },
  ],
};
