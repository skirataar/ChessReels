export interface OpeningLine {
  id: string;
  name: string;
  moves: string[];
  notes?: Record<number, string>;
}

export interface Opening {
  slug: string;
  name: string;
  eco: string;
  side: "w" | "b";
  difficulty: "Beginner" | "Intermediate" | "Club";
  description: string;
  isFree?: boolean;
  lines: OpeningLine[];
}

export const OPENINGS: Opening[] = [
  // ================= WHITE OPENINGS =================
  {
    slug: "italian-game",
    name: "Italian Game",
    eco: "C50",
    side: "w",
    difficulty: "Beginner",
    isFree: true,
    description:
      "A timeless king's pawn opening targeting f7 with rapid piece development and direct central control.",
    lines: [
      {
        id: "giuoco-piano",
        name: "Giuoco Piano",
        moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "c3", "Nf6", "d4", "exd4", "cxd4", "Bb4+", "Nc3", "Nxe4"],
        notes: {
          0: "Claim the center immediately and open lines for your queen and bishop.",
          4: "Develop actively and stare down the weak f7 square.",
          6: "Prepare the central pawn break d4 with tempo against the bishop on c5.",
          8: "Strike the center while Black's king is still uncastled.",
          10: "Recapture to build a classic dual pawn center on d4 and e4.",
          12: "Block the check with development, accepting a sharp tactical battle.",
        },
      },
      {
        id: "fried-liver",
        name: "Fried Liver Attack",
        moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Nf6", "Ng5", "d5", "exd5", "Nxd5", "Nxf7", "Kxf7", "Qf3+", "Ke6", "Nc3"],
        notes: {
          6: "Launch a double attack on f7 with the knight and bishop.",
          8: "Accept the pawn to open the e-file toward Black's king.",
          10: "The hallmark sacrifice! Drag Black's king into the center for a ferocious attack.",
          12: "Deliver check while attacking the pinned knight on d5.",
          14: "Pile another piece onto the pinned d5 knight. White has a crushing attack.",
        },
      },
      {
        id: "evans-gambit",
        name: "Evans Gambit",
        moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "b4", "Bxb4", "c3", "Ba5", "d4", "exd4", "O-O"],
        notes: {
          6: "Offer a wing pawn to deflect Black's bishop and gain massive central tempo.",
          8: "Chase the bishop again while preparing d4.",
          10: "Rip open the center immediately while Black is behind in development.",
          12: "Castle early and keep the e-file ready for a swift rook lift.",
        },
      },
      {
        id: "giuoco-pianissimo",
        name: "Giuoco Pianissimo",
        moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "d3", "Nf6", "O-O", "d6", "c3", "O-O", "Re1"],
        notes: {
          6: "Choose a calm, flexible structure that preserves your pieces for a middlegame maneuver.",
          8: "Secure your king first before starting central or kingside operations.",
          10: "Create a retreat square on c2 for the bishop and control d4.",
          12: "Overprotect e4 and prepare the classic Nbd2-f1-g3 plan.",
        },
      },
    ],
  },
  {
    slug: "london-system",
    name: "London System",
    eco: "D02",
    side: "w",
    difficulty: "Beginner",
    isFree: true,
    description:
      "A rock-solid universal system built around Bf4 and a resilient pawn pyramid on d4-e3-c3.",
    lines: [
      {
        id: "classical-d5",
        name: "Classical ...d5 Setup",
        moves: ["d4", "d5", "Bf4", "Nf6", "e3", "e6", "Nf3", "Bd6", "Bg3", "O-O", "Bd3", "c5", "c3"],
        notes: {
          0: "Stake a claim in the center and prepare a flexible system setup.",
          2: "Develop the dark-squared bishop outside the pawn chain before playing e3.",
          4: "Support d4 and open the diagonal for your light-squared bishop.",
          8: "Drop back to g3 so if Black trades, your h-file opens favorably for your rook.",
          10: "Aim the bishop directly at Black's kingside and control e4.",
          12: "Complete the London pyramid to absorb any tension against d4.",
        },
      },
      {
        id: "kings-indian-setup",
        name: "King's Indian Setup",
        moves: ["d4", "Nf6", "Bf4", "g6", "e3", "Bg7", "Nf3", "O-O", "h3", "d6", "Be2", "Nbd7", "O-O"],
        notes: {
          2: "Immediately fight for the e5 and c7 squares along the dark diagonal.",
          8: "Give the f4 bishop a safe haven on h2 against ...Nh5.",
          10: "Solidify the kingside and stay ready to challenge the center with c3 or c4.",
          12: "Finish development cleanly with balanced control over e4 and e5.",
        },
      },
      {
        id: "early-c5-challenge",
        name: "Early ...c5 Challenge",
        moves: ["d4", "d5", "Bf4", "c5", "e3", "Nc6", "c3", "Nf6", "Nd2", "Qb6", "Qb3", "c4", "Qc2"],
        notes: {
          4: "Ignore the queenside distraction and reinforce the d4 anchor.",
          6: "Build an unbreakable central triangle before committing the knights.",
          8: "Keep control over e4 and avoid stepping into a pin on the queenside.",
          10: "Meet ...Qb6 by offering a queen trade or steering the attack to b2 safely.",
          12: "Tuck the queen back to a strong diagonal eyeing e4 and h7.",
        },
      },
    ],
  },
  {
    slug: "queens-gambit",
    name: "Queen's Gambit",
    eco: "D06",
    side: "w",
    difficulty: "Intermediate",
    isFree: false,
    description:
      "The cornerstone of classical chess: offer the c-pawn to fight for full central dominance.",
    lines: [
      {
        id: "qgd-mainline",
        name: "Queen's Gambit Declined",
        moves: ["d4", "d5", "c4", "e6", "Nc3", "Nf6", "Bg5", "Be7", "e3", "O-O", "Nf3", "h6", "Bh4"],
        notes: {
          2: "Challenge Black's d5 pawn directly with a wing pawn.",
          4: "Increase pressure on d5 and prepare e4 ideas in the center.",
          6: "Pin the f6 knight to undermine the defense of d5.",
          8: "Reinforce d4 and clear the diagonal for the king's bishop.",
          12: "Keep the tension on the pin along the h4-d8 diagonal.",
        },
      },
      {
        id: "qga-mainline",
        name: "Queen's Gambit Accepted",
        moves: ["d4", "d5", "c4", "dxc4", "Nf3", "Nf6", "e3", "e6", "Bxc4", "c5", "O-O", "a6", "Qe2"],
        notes: {
          4: "Prevent ...e5 counterplay and stay flexible about recapturing on c4.",
          6: "Open the bishop's diagonal to win back the gambit pawn smoothly.",
          8: "Regain the pawn with active development toward f7.",
          10: "Get the king safe before opening central files.",
          12: "Support a future e4 push and line up with the d1 rook.",
        },
      },
      {
        id: "slav-defense",
        name: "Slav Defense",
        moves: ["d4", "d5", "c4", "c6", "Nf3", "Nf6", "Nc3", "dxc4", "a4", "Bf5", "e3", "e6", "Bxc4"],
        notes: {
          4: "Develop naturally without allowing early counterplay.",
          6: "Keep pressing d5 so Black cannot easily maintain a pawn center.",
          8: "Stop ...b5 right away so Black cannot cling to the extra pawn on c4.",
          10: "Prepare to recapture on c4 while blunting the f5 bishop.",
          12: "Restore material equality with harmonious piece placement.",
        },
      },
    ],
  },

  // ================= BLACK OPENINGS =================
  {
    slug: "caro-kann-defense",
    name: "Caro-Kann Defense",
    eco: "B10",
    side: "b",
    difficulty: "Beginner",
    isFree: true,
    description:
      "A resilient, ultra-reliable answer to 1.e4 that prepares ...d5 while keeping the light-squared bishop free.",
    lines: [
      {
        id: "advance-variation",
        name: "Advance Variation",
        moves: ["e4", "c6", "d4", "d5", "e5", "Bf5", "Nf3", "e6", "Be2", "c5", "Be3", "Nc6"],
        notes: {
          1: "Prepare ...d5 with pawn support while keeping the c8 bishop unblocked.",
          3: "Challenge White's central e4 pawn immediately.",
          5: "Slip your light-squared bishop outside the pawn chain before playing ...e6.",
          7: "Close the diagonal cleanly to lock in a sturdy light-square structure.",
          9: "Counterattack White's base on d4 right away.",
          11: "Add pressure to d4 and develop actively.",
        },
      },
      {
        id: "classical-variation",
        name: "Classical Variation",
        moves: ["e4", "c6", "d4", "d5", "Nc3", "dxe4", "Nxe4", "Bf5", "Ng3", "Bg6", "h4", "h6", "Nf3", "Nd7"],
        notes: {
          5: "Simplify the central tension immediately.",
          7: "Develop the bishop with tempo against the knight on e4.",
          9: "Tuck the bishop away safely where it still patrols the b1-h7 diagonal.",
          11: "Create an escape square on h7 before White traps the bishop with h5.",
          13: "Keep ...e5 and ...Ngf6 flexible without committing too early.",
        },
      },
      {
        id: "exchange-variation",
        name: "Exchange Variation",
        moves: ["e4", "c6", "d4", "d5", "exd5", "cxd5", "Bd3", "Nc6", "c3", "Nf6", "Bf4", "Bg4"],
        notes: {
          5: "Recapture symmetrically to open the c-file for your rook.",
          7: "Put immediate pressure on White's d4 pawn.",
          9: "Develop smoothly and prevent any annoying Ne5 jumps.",
          11: "Claim an active diagonal and challenge White's control of e2 and d1.",
        },
      },
    ],
  },
  {
    slug: "sicilian-defense",
    name: "Sicilian Defense",
    eco: "B20",
    side: "b",
    difficulty: "Club",
    isFree: false,
    description:
      "The fiercest fighting reply to 1.e4: create immediate asymmetry and seize counterplay along the c-file.",
    lines: [
      {
        id: "dragon-basics",
        name: "Dragon Basics",
        moves: ["e4", "c5", "Nf3", "d6", "d4", "cxd4", "Nxd4", "Nf6", "Nc3", "g6", "Be3", "Bg7", "f3", "O-O"],
        notes: {
          1: "Fight for d4 from the flank to create an imbalanced, dynamic game.",
          3: "Control e5 and clear the path for the c8 bishop.",
          5: "Trade your flank c-pawn for White's central d-pawn to earn the semi-open c-file.",
          7: "Develop with tempo attacking White's e4 pawn.",
          9: "Prepare to fianchetto the bishop onto the roaring h8-a1 diagonal.",
          11: "Complete the Dragon setup, radiating pressure across the entire board.",
          13: "Castle early and prepare queenside counterplay with ...Nc6 and ...Rc8.",
        },
      },
      {
        id: "najdorf-basics",
        name: "Najdorf Basics",
        moves: ["e4", "c5", "Nf3", "d6", "d4", "cxd4", "Nxd4", "Nf6", "Nc3", "a6", "Be3", "e5", "Nb3", "Be6"],
        notes: {
          9: "The legendary Najdorf move: stop Bb5/Nb5 jumps and prepare ...e5 or ...b5.",
          11: "Grab central space immediately with tempo against the knight on d4.",
          13: "Develop firmly, securing d5 and finishing queenside mobilization.",
        },
      },
      {
        id: "alapin-anti-sicilian",
        name: "Alapin Anti-Sicilian",
        moves: ["e4", "c5", "c3", "d5", "exd5", "Qxd5", "d4", "Nf6", "Nf3", "Bg4", "Be2", "e6"],
        notes: {
          3: "Meet the Alapin immediately in the center before White can build d4-e4.",
          5: "Recapture actively — the queen is safe because White's b1 knight cannot go to c3.",
          7: "Develop quickly and put pressure on White's d4 pawn.",
          9: "Pin the f3 knight to step up heat on the center.",
          11: "Prepare ...Nc6 and ...Be7 with easy, active development.",
        },
      },
      {
        id: "closed-sicilian",
        name: "Closed Sicilian",
        moves: ["e4", "c5", "Nc3", "Nc6", "g3", "g6", "Bg2", "Bg7", "d3", "d6", "f4", "e6", "Nf3", "Nge7"],
        notes: {
          3: "Control d5 immediately and mirror White's flexible setup.",
          5: "Match the fianchetto to contest the long dark-square diagonal.",
          9: "Keep the center flexible while preparing ...e6 and ...Nge7.",
          11: "Keep the bishop's diagonal open and prepare to contest f5.",
          13: "Develop the knight to e7 so ...f5 and ...d5 remain viable breaks.",
        },
      },
    ],
  },
  {
    slug: "kings-indian-defense",
    name: "King's Indian Defense",
    eco: "E60",
    side: "b",
    difficulty: "Intermediate",
    isFree: false,
    description:
      "Invite White to occupy the center early, then shatter it with a coiled fianchetto bishop and timely pawn breaks.",
    lines: [
      {
        id: "classical-variation",
        name: "Classical Variation",
        moves: ["d4", "Nf6", "c4", "g6", "Nc3", "Bg7", "e4", "d6", "Nf3", "O-O", "Be2", "e5", "O-O", "Nc6"],
        notes: {
          1: "Prevent an immediate e4 while keeping all pawn structures open.",
          3: "Prepare to fianchetto the bishop onto the powerful dark-square diagonal.",
          5: "Claim the long diagonal and keep castling ready right away.",
          7: "Stop White's e5 push and prepare your own central counterstrike.",
          9: "Tuck the king away safely before striking back.",
          11: "The classic KID blow! Challenge White's proud d4 pawn head-on.",
          13: "Pile pressure onto d4 to provoke either d5 or dxe5.",
        },
      },
      {
        id: "samisch-setup",
        name: "Sämisch Setup",
        moves: ["d4", "Nf6", "c4", "g6", "Nc3", "Bg7", "e4", "d6", "f3", "O-O", "Be3", "e5", "d5", "c6"],
        notes: {
          7: "Hold back e5 and set up your coiled spring behind the d6 pawn.",
          9: "Castle quickly before White launches a kingside pawn storm.",
          11: "Hit d4 right away to force White to clarify the central structure.",
          13: "Chip away at the base of White's locked chain while creating queenside space.",
        },
      },
      {
        id: "four-pawns-attack",
        name: "Four Pawns Attack",
        moves: ["d4", "Nf6", "c4", "g6", "Nc3", "Bg7", "e4", "d6", "f4", "O-O", "Nf3", "c5", "d5", "e6"],
        notes: {
          9: "Keep calm and castle first — White's overextended center needs time to defend.",
          11: "Immediately undermine the advanced center with the thematic ...c5 strike.",
          13: "Crack open White's center before they can consolidate all four pawns.",
        },
      },
    ],
  },
];

export function getOpeningBySlug(slug: string): Opening | undefined {
  return OPENINGS.find((o) => o.slug === slug);
}

export function getOpeningsBySide(side: "w" | "b"): Opening[] {
  return OPENINGS.filter((o) => o.side === side);
}

export function getTotalLinesCount(opening: Opening): number {
  return opening.lines.length;
}

export function isOpeningUnlocked(opening: Opening, isPro: boolean): boolean {
  return isPro || opening.isFree === true;
}
