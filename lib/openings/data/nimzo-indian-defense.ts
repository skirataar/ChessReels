import type { Opening } from "../types";

export const opening: Opening = {
  slug: "nimzo-indian-defense",
  name: "Nimzo-Indian Defense",
  eco: "E20",
  side: "b",
  difficulty: "Club",
  isFree: false,
  description:
    "Master hypermodern restraint by pinning the c3 knight to clamp down on e4 before pushing center pawns.",
  lines: [
    {
      id: "rubinstein-nimzo",
      name: "Rubinstein Variation (e3)",
      moves: ["d4", "Nf6", "c4", "e6", "Nc3", "Bb4", "e3", "O-O", "Bd3", "d5", "Nf3", "c5"],
      notes: {
        5: "Pin the c3 knight immediately to fight for the crucial e4 square.",
        7: "Castle quickly and keep all central pawn breaks flexible.",
        9: "Challenge the center right on cue with ...d5.",
        11: "Attack d4 immediately to fight for full equality.",
      },
    },
    {
      id: "classical-nimzo",
      name: "Classical Variation (Qc2)",
      moves: ["d4", "Nf6", "c4", "e6", "Nc3", "Bb4", "Qc2", "O-O", "a3", "Bxc3+", "Qxc3", "b6"],
      notes: {
        9: "Give up the bishop pair cleanly while avoiding doubled pawns.",
        11: "Prepare ...Bb7 to control the weakened dark-square diagonal.",
      },
    },
    {
      id: "samisch-nimzo",
      name: "Samisch Variation (a3)",
      moves: ["d4", "Nf6", "c4", "e6", "Nc3", "Bb4", "a3", "Bxc3+", "bxc3", "c5", "e3", "Nc6"],
      notes: {
        7: "Inflict permanent doubled c-pawns right away.",
        9: "Blockade the doubled c4 pawn before White can ever trade it off.",
        11: "Target c4 systematically with ...Nc6, ...b6, and ...Ba6.",
      },
    },
    {
      id: "kasparov-nimzo",
      name: "Kasparov Variation (Nf3)",
      moves: ["d4", "Nf6", "c4", "e6", "Nc3", "Bb4", "Nf3", "c5", "g3", "cxd4", "Nxd4", "O-O"],
      notes: {
        7: "Challenge White's center before they build a big pawn front.",
        11: "Castle cleanly and prepare ...d5 to open the board.",
      },
    },
    {
      id: "huebner-nimzo",
      name: "Hubner Setup",
      moves: ["d4", "Nf6", "c4", "e6", "Nc3", "Bb4", "e3", "c5", "Bd3", "Nc6", "Nf3", "Bxc3+", "bxc3", "d6"],
      notes: {
        11: "Fix White's doubled pawns permanently once the knight arrives on c6.",
        13: "Keep the center closed to exploit the slowness of White's bishops.",
      },
    },
    {
      id: "leningrad-nimzo",
      name: "Leningrad Variation (Bg5)",
      moves: ["d4", "Nf6", "c4", "e6", "Nc3", "Bb4", "Bg5", "h6", "Bh4", "c5", "d5", "Bxc3+", "bxc3", "d6"],
      notes: {
        7: "Put the question to the bishop immediately.",
        9: "Counterattack d4 before White consolidates.",
        11: "Damage White's queenside while locking the position.",
      },
    },
    {
      id: "f3-nimzo",
      name: "Meeting 4.f3",
      moves: ["d4", "Nf6", "c4", "e6", "Nc3", "Bb4", "f3", "d5", "a3", "Bxc3+", "bxc3", "c5"],
      notes: {
        7: "Strike the center immediately before White plays e4.",
        11: "Attack d4 and exploit the slight weakening of White's king.",
      },
    },
    {
      id: "qb3-sideline",
      name: "Meeting 4.Qb3",
      moves: ["d4", "Nf6", "c4", "e6", "Nc3", "Bb4", "Qb3", "c5", "dxc5", "Nc6", "Nf3", "Ne4"],
      notes: {
        7: "Ignore the attack on b4 since ...c5 counterattacks d4 cleanly.",
        11: "Jump into e4 to ramp up immense tactical pressure on c3.",
      },
    },
    {
      id: "rubinstein-b6",
      name: "Rubinstein (...b6 Fianchetto)",
      moves: ["d4", "Nf6", "c4", "e6", "Nc3", "Bb4", "e3", "b6", "Bd3", "Bb7", "Nf3", "O-O"],
      notes: {
        7: "Contest e4 via the long diagonal straight from b7.",
        11: "Complete harmonious kingside safety before striking with ...c5 or ...d5.",
      },
    },
    {
      id: "classical-d5",
      name: "Classical (...d5) Counter",
      moves: ["d4", "Nf6", "c4", "e6", "Nc3", "Bb4", "Qc2", "d5", "cxd5", "exd5", "Bg5", "h6"],
      notes: {
        7: "Claim central space immediately against Qc2.",
        11: "Ask the bishop right away before deciding on ...c6 or ...g5.",
      },
    },
    {
      id: "classical-c5",
      name: "Classical (...c5) Break",
      moves: ["d4", "Nf6", "c4", "e6", "Nc3", "Bb4", "Qc2", "c5", "dxc5", "O-O", "a3", "Bxc5"],
      notes: {
        9: "Prioritize castling cleanly before recapturing on c5.",
        11: "Regain the pawn smoothly with active piece play.",
      },
    },
    {
      id: "samisch-b6",
      name: "Samisch (...b6, ...Ba6) Siege",
      moves: ["d4", "Nf6", "c4", "e6", "Nc3", "Bb4", "a3", "Bxc3+", "bxc3", "c5", "e3", "b6", "Bd3", "Nc6"],
      notes: {
        11: "Aim straight at c4 with ...Ba6 and ...Na5.",
      },
    },
    {
      id: "nimzo-romanishin",
      name: "Meeting Romanishin (4.g3)",
      moves: ["d4", "Nf6", "c4", "e6", "Nc3", "Bb4", "g3", "O-O", "Bg2", "d5", "Nf3", "dxc4"],
      notes: {
        11: "Challenge the fianchettoed bishop immediately by grabbing c4.",
      },
    },
    {
      id: "nimzo-kmoch-f3",
      name: "Kmoch (f3) vs ...c5",
      moves: ["d4", "Nf6", "c4", "e6", "Nc3", "Bb4", "f3", "c5", "d5", "b5", "e4", "O-O"],
      notes: {
        9: "Undermine White's d5 chain aggressively right on the queenside.",
      },
    },
    {
      id: "nimzo-parma-d5",
      name: "Rubinstein Parma (...d5, ...c5)",
      moves: ["d4", "Nf6", "c4", "e6", "Nc3", "Bb4", "e3", "O-O", "Nf3", "d5", "Bd3", "c5", "O-O", "dxc4", "Bxc4", "Nbd7"],
      notes: {
        15: "Prepare ...b6 and ...Bb7 to equalize cleanly.",
      },
    },
    {
      id: "nimzo-spielmann-qb3",
      name: "Spielmann (Qb3) vs ...Nc6",
      moves: ["d4", "Nf6", "c4", "e6", "Nc3", "Bb4", "Qb3", "c5", "dxc5", "Na6", "a3", "Bxc5"],
      notes: {
        9: "Prepare to recapture c5 cleanly while avoiding awkward pins.",
      },
    },
    {
      id: "nimzo-nimzo-ne2",
      name: "Meeting 4.e3 with Nge2",
      moves: ["d4", "Nf6", "c4", "e6", "Nc3", "Bb4", "e3", "O-O", "Nge2", "d5", "a3", "Be7"],
      notes: {
        11: "Drop back cleanly to preserve your dark-squared bishop.",
      },
    },
    {
      id: "nimzo-qxd4-avoid",
      name: "Solid ...d5 vs 4.Bg5",
      moves: ["d4", "Nf6", "c4", "e6", "Nc3", "Bb4", "Bg5", "h6", "Bh4", "c5", "d5", "d6", "e3", "e5"],
      notes: {
        13: "Lock the center so White's bishop pair lacks open diagonals.",
      },
    },
  ],
};
