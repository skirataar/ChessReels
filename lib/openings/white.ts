import type { Opening } from "./types";

export const WHITE_OPENINGS: Opening[] = [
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
          6: "Prepare the central pawn break d4 with tempo against the c5 bishop.",
          8: "Strike the center while Black's king is still uncastled.",
          10: "Recapture to build a classic dual pawn center on d4 and e4.",
          12: "Block the check with development and accept a sharp tactical battle.",
        },
      },
      {
        id: "fried-liver",
        name: "Fried Liver Attack",
        moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Nf6", "Ng5", "d5", "exd5", "Nxd5", "Nxf7", "Kxf7", "Qf3+", "Ke6", "Nc3"],
        notes: {
          6: "Launch an immediate double attack against f7 with knight and bishop.",
          8: "Open the e-file toward Black's king before castling.",
          10: "Sacrifice the knight to drag Black's king into the open center.",
          12: "Deliver check while attacking the pinned knight on d5.",
          14: "Pile another attacker onto the pinned knight on d5.",
        },
      },
      {
        id: "evans-gambit",
        name: "Evans Gambit",
        moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "b4", "Bxb4", "c3", "Ba5", "d4", "exd4", "O-O"],
        notes: {
          6: "Deflect the c5 bishop to seize a massive lead in central tempo.",
          8: "Gain another tempo on the bishop while preparing d4.",
          10: "Rip open the center immediately while Black lags in development.",
          12: "Castle quickly so your rook joins the attack down the central files.",
        },
      },
      {
        id: "giuoco-pianissimo",
        name: "Giuoco Pianissimo",
        moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "d3", "Nf6", "O-O", "d6", "c3", "O-O", "Re1"],
        notes: {
          6: "Choose a flexible setup that avoids early tactical exchanges.",
          8: "Secure your king first before starting central play.",
          10: "Give the c4 bishop a safe retreat on c2 and contest d4.",
          12: "Overprotect e4 and prepare the classic Nbd2-f1-g3 maneuver.",
        },
      },
      {
        id: "polerio-defense",
        name: "Knight Attack vs ...Na5",
        moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Nf6", "Ng5", "d5", "exd5", "Na5", "Bb5+", "c6", "dxc6", "bxc6"],
        notes: {
          6: "Test Black's knowledge of the sharp Two Knights Defense immediately.",
          10: "Insert an intermediate check to disrupt Black's pawn structure.",
          12: "Open the queenside lines while staying ahead by a pawn.",
        },
      },
      {
        id: "traxler-response",
        name: "Against Traxler Counterattack",
        moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Nf6", "Ng5", "Bc5", "Bxf7+", "Ke7", "Bb3", "Rf8", "O-O"],
        notes: {
          8: "Capture with the bishop to deny Black's king the safe castling option.",
          10: "Tuck the bishop away to safety on b3 while keeping your extra pawn.",
          12: "Neutralize the f-file pin immediately by getting your king castled.",
        },
      },
      {
        id: "italian-four-knights",
        name: "Four Knights Transposition",
        moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Nf6", "d3", "Be7", "O-O", "O-O", "Re1", "d6", "a4"],
        notes: {
          6: "Side-step sharp tactical lines and transition into a maneuvering game.",
          10: "Reinforce e4 to keep your bishop free to maneuver via c4 or b3.",
          12: "Clamp down on ...Na5 and gain useful queenside space.",
        },
      },
      {
        id: "hungarian-defense",
        name: "Hungarian Defense",
        moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Be7", "d4", "d6", "d5", "Nb8", "Bd3", "Nf6", "c4"],
        notes: {
          6: "Exploit Black's passive bishop placement by striking the center early.",
          8: "Gain space with tempo and push the knight back to its starting square.",
          10: "Re-aim the bishop cleanly toward the kingside.",
          12: "Lock in a broad central pawn bind with lasting space advantage.",
        },
      },
      {
        id: "rousseau-gambit",
        name: "Crushing the Rousseau Gambit",
        moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "f5", "d4", "fxe4", "Nxe5", "d5", "Bb5", "Qd6", "c4"],
        notes: {
          6: "Counter Black's premature flank gambit by blasting open the center.",
          8: "Seize the central outpost and threaten Qh5+ against the exposed king.",
          10: "Pin the c6 knight to ramp up pressure along the e8-a4 diagonal.",
          12: "Undermine Black's center immediately while their king remains stuck.",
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
          2: "Develop the dark-squared bishop outside the chain before playing e3.",
          4: "Support d4 and open the diagonal for your light-squared bishop.",
          8: "Retreat to g3 so an exchange opens the h-file for your rook.",
          10: "Aim your bishop at the kingside while reinforcing e4.",
          12: "Complete the London pyramid to absorb pressure on d4.",
        },
      },
      {
        id: "kings-indian-setup",
        name: "King's Indian Setup",
        moves: ["d4", "Nf6", "Bf4", "g6", "e3", "Bg7", "Nf3", "O-O", "h3", "d6", "Be2", "Nbd7", "O-O"],
        notes: {
          2: "Immediately contest the e5 and c7 squares along the dark diagonal.",
          8: "Create an h2 retreat square for the bishop against ...Nh5.",
          10: "Keep development calm and flexible against Black's fianchetto.",
          12: "Castle early and prepare central expansion with c4 or e4.",
        },
      },
      {
        id: "early-c5-challenge",
        name: "Early ...c5 Challenge",
        moves: ["d4", "d5", "Bf4", "c5", "e3", "Nc6", "c3", "Nf6", "Nd2", "Qb6", "Qb3", "c4", "Qc2"],
        notes: {
          4: "Ignore the queenside tension and fortify your d4 pawn.",
          6: "Build an unbreakable central triangle before committing the knights.",
          8: "Support c4 and keep control of the key e4 outpost.",
          10: "Answer ...Qb6 by challenging Black's queen directly.",
          12: "Tuck the queen back safely while eyeing e4 and h7.",
        },
      },
      {
        id: "jobava-london",
        name: "Jobava London Attack",
        moves: ["d4", "d5", "Bf4", "Nf6", "Nc3", "e6", "Nb5", "Na6", "e3", "c6", "Nc3", "Nc7"],
        notes: {
          4: "Develop dynamically with Nc3 to threaten an early fork on c7.",
          6: "Provoke awkward defense of the c7 square before pulling back.",
          8: "Reinforce d4 and clear your kingside pieces for development.",
        },
      },
      {
        id: "anti-bf5",
        name: "Mirror ...Bf5 Line",
        moves: ["d4", "d5", "Bf4", "Bf5", "c4", "e6", "Nc3", "Nf6", "Qb3", "Nc6", "Nf3"],
        notes: {
          4: "Punish Black's early ...Bf5 by hitting the undefended b7 and d5 squares.",
          6: "Step up central pressure before Black consolidates the queenside.",
          8: "Target b7 directly while putting strain on d5.",
        },
      },
      {
        id: "dutch-response",
        name: "Against Dutch Defense",
        moves: ["d4", "f5", "Bf4", "Nf6", "e3", "e6", "Nf3", "Be7", "h3", "O-O", "Bd3", "b6", "O-O"],
        notes: {
          2: "Control the weakened e5 square right from move two.",
          4: "Lock down the central dark squares with a sturdy pawn chain.",
          10: "Aim the bishop down the b1-h7 diagonal against Black's castled king.",
        },
      },
      {
        id: "early-nh5-sideline",
        name: "Meeting ...Nh5",
        moves: ["d4", "Nf6", "Bf4", "d5", "e3", "c5", "c3", "Nc6", "Nd2", "Nh5", "Qxh5", "cxd4"],
        notes: {
          10: "Stay alert for premature ...Nh5 blunders and win the loose knight.",
        },
      },
      {
        id: "benoni-structure",
        name: "Against Benoni Setup",
        moves: ["d4", "Nf6", "Bf4", "c5", "d5", "d6", "Nc3", "g6", "e4", "Bg7", "Nf3", "O-O", "Be2"],
        notes: {
          4: "Grab space immediately by turning the position into a favorable Benoni.",
          8: "Claim the full pawn center while your bishop already sits actively on f4.",
          10: "Develop harmoniously to support the e5 push.",
        },
      },
      {
        id: "e4-break-plan",
        name: "Thematic Ne5 Setup",
        moves: ["d4", "d5", "Bf4", "Nf6", "e3", "c5", "c3", "Nc6", "Nd2", "e6", "Ngf3", "Bd6", "Bg3", "O-O"],
        notes: {
          8: "Prepare to jump into e5 with firm knight support from both d2 and f3.",
          12: "Preserve the bishop pair structure and keep the h-file ready.",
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
          4: "Increase pressure on d5 and prepare central expansion.",
          6: "Pin the f6 knight to undermine the defense of d5.",
          8: "Reinforce d4 and clear the diagonal for the king's bishop.",
          12: "Maintain the pin along the h4-d8 diagonal.",
        },
      },
      {
        id: "qga-mainline",
        name: "Queen's Gambit Accepted",
        moves: ["d4", "d5", "c4", "dxc4", "Nf3", "Nf6", "e3", "e6", "Bxc4", "c5", "O-O", "a6", "Qe2"],
        notes: {
          4: "Prevent ...e5 counterplay before calmly regaining the pawn.",
          6: "Open the bishop's diagonal to recapture on c4 with tempo.",
          8: "Restore material equality while aiming at f7.",
          12: "Support a central e4 break and align your queen with the d1 rook.",
        },
      },
      {
        id: "slav-defense",
        name: "Slav Defense Mainline",
        moves: ["d4", "d5", "c4", "c6", "Nf3", "Nf6", "Nc3", "dxc4", "a4", "Bf5", "e3", "e6", "Bxc4"],
        notes: {
          4: "Develop harmoniously while guarding the central squares.",
          8: "Stop ...b5 immediately so Black cannot hold the c4 pawn.",
          10: "Blunt the f5 bishop and prepare Bxc4.",
          12: "Win back the pawn with active pieces and central space.",
        },
      },
      {
        id: "exchange-variation",
        name: "Exchange Variation",
        moves: ["d4", "d5", "c4", "e6", "Nc3", "Nf6", "cxd5", "exd5", "Bg5", "c6", "e3", "Be7", "Bd3"],
        notes: {
          6: "Fix the pawn structure to launch the classic queenside minority attack.",
          8: "Pin the knight immediately to put pressure on d5.",
          12: "Place the bishop on its ideal diagonal eyeing h7.",
        },
      },
      {
        id: "albin-countergambit",
        name: "Meeting Albin Countergambit",
        moves: ["d4", "d5", "c4", "e5", "dxe5", "d4", "Nf3", "Nc6", "g3", "Be6", "Nbd2"],
        notes: {
          4: "Accept the pawn immediately to challenge Black's speculative gambit.",
          6: "Target the advanced d4 pawn while developing your kingside.",
          8: "Fianchetto the bishop to attack d4 along the long diagonal.",
        },
      },
      {
        id: "chigorin-defense",
        name: "Meeting Chigorin Defense",
        moves: ["d4", "d5", "c4", "Nc6", "Nf3", "Bg4", "cxd5", "Bxf3", "gxf3", "Qxd5", "e3"],
        notes: {
          6: "Clarify the center immediately before Black stabilizes the knight on c6.",
          8: "Accept doubled f-pawns to earn the bishop pair and open central lines.",
          10: "Defend d4 solidly while preparing Nc3 with tempo against the queen.",
        },
      },
      {
        id: "tarrasch-defense",
        name: "Against Tarrasch Defense",
        moves: ["d4", "d5", "c4", "e6", "Nc3", "c5", "cxd5", "exd5", "Nf3", "Nc6", "g3", "Nf6", "Bg2"],
        notes: {
          6: "Open the center to isolate Black's d5 pawn.",
          10: "Use the Rubinstein fianchetto to apply relentless pressure on d5.",
          12: "Complete the diagonal battery against Black's isolated pawn.",
        },
      },
      {
        id: "semi-slav-setup",
        name: "Against Semi-Slav",
        moves: ["d4", "d5", "c4", "c6", "Nf3", "Nf6", "Nc3", "e6", "e3", "Nbd7", "Bd3", "dxc4", "Bxc4"],
        notes: {
          8: "Keep the center compact and defend c4 against premature captures.",
          10: "Develop actively to stay ready for e4 central breaks.",
          12: "Recapture smoothly and prepare O-O followed by e4.",
        },
      },
      {
        id: "qgd-elephant-trap",
        name: "Avoiding the Elephant Trap",
        moves: ["d4", "d5", "c4", "e6", "Nc3", "Nf6", "Bg5", "Nbd7", "cxd5", "exd5", "e3", "c6", "Bd3"],
        notes: {
          8: "Trade on d5 early so Black cannot spring tactical traps on the d4 pawn.",
          10: "Consolidate solidly instead of grabbing the poisoned d5 pawn.",
          12: "Finish smooth classical development with a safe king.",
        },
      },
    ],
  },
  {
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
    ],
  },
  {
    slug: "vienna-gambit",
    name: "Vienna Gambit",
    eco: "C25",
    side: "w",
    difficulty: "Club",
    isFree: false,
    description:
      "A razor-sharp weapon combining Nc3 with an early f4 strike to overwhelm Black in the center.",
    lines: [
      {
        id: "mainline-falkbeer",
        name: "Mainline vs ...Nf6",
        moves: ["e4", "e5", "Nc3", "Nf6", "f4", "d5", "fxe5", "Nxe4", "Nf3", "Bc5", "d4", "Bb4", "Bd2"],
        notes: {
          2: "Defend e4 flexibly while keeping the f4 pawn break ready.",
          4: "Launch the Vienna Gambit to shatter Black's control of e5.",
          6: "Kick the knight immediately and open the f-file for your rook.",
          8: "Control d4 and prevent ...Qh4+ threats.",
          10: "Build a commanding center with tempo against the bishop.",
        },
      },
      {
        id: "declined-nc6",
        name: "Against ...Nc6",
        moves: ["e4", "e5", "Nc3", "Nc6", "f4", "exf4", "Nf3", "g5", "h4", "g4", "Ng5"],
        notes: {
          6: "Stop ...Qh4+ immediately before pushing into the center.",
          8: "Challenge Black's overextended kingside pawn chain right away.",
          10: "Jump into g5 to target f7 and disrupt Black's coordination.",
        },
      },
      {
        id: "accepted-trap",
        name: "Tactical Trap vs ...exf4",
        moves: ["e4", "e5", "Nc3", "Nf6", "f4", "exf4", "e5", "Ng8", "Nf3", "d6", "d4"],
        notes: {
          6: "Trap the knight with tempo, forcing an embarrassing retreat to g8.",
          8: "Prevent ...Qh4+ while accelerating your piece lead.",
          10: "Seize a dream central pawn duo and prepare Bxf4.",
        },
      },
      {
        id: "bc5-reply",
        name: "Meeting ...Bc5",
        moves: ["e4", "e5", "Nc3", "Bc5", "f4", "d6", "Nf3", "Nf6", "Bc4", "Nc6", "d3", "Bg4", "Na4"],
        notes: {
          4: "Challenge Black's e5 pawn immediately since the bishop is already committed.",
          8: "Develop actively and contest f7 alongside the open f-file.",
          12: "Hunt down the strong c5 bishop to secure the bishop pair.",
        },
      },
      {
        id: "d6-passive",
        name: "Against ...d6",
        moves: ["e4", "e5", "Nc3", "d6", "f4", "exf4", "Nf3", "g5", "d4", "g4", "Bxf4", "gxf3", "Qxf3"],
        notes: {
          4: "Seize initiative early against Black's passive setup.",
          10: "Develop into the attack and stay ready for a dynamic piece sacrifice.",
          12: "Activate your queen along the open f-file against f7.",
        },
      },
      {
        id: "d5-gambit-accepted",
        name: "Central Line with Qf3",
        moves: ["e4", "e5", "Nc3", "Nf6", "f4", "d5", "fxe5", "Nxe4", "Qf3", "f5", "d3", "Nxc3", "bxc3"],
        notes: {
          8: "Target the knight on e4 directly and threaten rapid central pressure.",
          10: "Force Black to clarify the tension around the knight.",
          12: "Recapture toward the center to reinforce your d4 pawn.",
        },
      },
      {
        id: "frankenstein-dracula",
        name: "Avoiding Frankenstein-Dracula",
        moves: ["e4", "e5", "Nc3", "Nf6", "Bc4", "Nxe4", "Qh5", "Nd6", "Bb3", "Nc6", "Nb5"],
        notes: {
          6: "Counter the center fork trick immediately with the double threat on e5 and f7.",
          8: "Pull back to b3 and keep pressure pinned on f7.",
          10: "Attack the awkward knight on d6 with sharp tactical threats.",
        },
      },
      {
        id: "quiet-vienna",
        name: "Quiet Copycat Sideline",
        moves: ["e4", "e5", "Nc3", "Nc6", "Bc4", "Nf6", "d3", "Bc5", "f4", "d6", "Nf3"],
        notes: {
          8: "Delay f4 until Black's pieces are committed, earning a smooth King's Gambit.",
          10: "Prevent ...Qh4+ and keep full control of the central squares.",
        },
      },
    ],
  },
  {
    slug: "scotch-game",
    name: "Scotch Game",
    eco: "C45",
    side: "w",
    difficulty: "Intermediate",
    isFree: false,
    description:
      "Blow open the center on move three to earn immediate piece activity and open tactical files.",
    lines: [
      {
        id: "classical-bc5",
        name: "Classical Variation (...Bc5)",
        moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Nxd4", "Bc5", "Be3", "Qf6", "c3", "Nge7", "Bc4"],
        notes: {
          4: "Blast open the center immediately on move three.",
          6: "Centralize the knight actively right away.",
          8: "Defend the knight while threatening Nxc6 to win a bishop.",
          10: "Add solid support to d4 and neutralize the attack from f6.",
          12: "Complete kingside development eyeing f7.",
        },
      },
      {
        id: "schmidt-variation",
        name: "Schmidt Variation (...Nf6)",
        moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Nxd4", "Nf6", "Nxc6", "bxc6", "e5", "Qe7", "Qe2"],
        notes: {
          8: "Inflict doubled c-pawns right away to damage Black's queenside.",
          10: "Chase the knight with tempo and seize a huge space edge.",
          12: "Break the e-file pin cleanly while keeping the e5 wedge.",
        },
      },
      {
        id: "mieses-variation",
        name: "Mieses Variation",
        moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Nxd4", "Nf6", "Nxc6", "bxc6", "e5", "Qe7", "Qe2", "Nd5", "c4"],
        notes: {
          14: "Drive the knight out of the center to expand freely on the queenside.",
        },
      },
      {
        id: "scotch-gambit",
        name: "Scotch Gambit",
        moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Bc4", "Bc5", "c3", "Nf6", "e5", "d5", "Bb5"],
        notes: {
          6: "Skip Nxd4 to prioritize blazing development aimed at f7.",
          8: "Offer a pawn for rapid central dominance.",
          10: "Strike the f6 knight immediately before Black can castle.",
          12: "Keep the tension high by pinning c6.",
        },
      },
      {
        id: "early-qh4",
        name: "Meeting ...Qh4",
        moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Nxd4", "Qh4", "Nc3", "Bb4", "Be2", "Qxe4", "Nb5"],
        notes: {
          8: "Defend e4 smoothly with development while setting tactical traps.",
          10: "Allow the pawn grab to unleash devastating threats on c7 and e7.",
          12: "Fork c7 while clearing the road for rapid checks.",
        },
      },
      {
        id: "malaniuk-variation",
        name: "Meeting ...Bb4+",
        moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Nxd4", "Bb4+", "c3", "Be7", "Nf5", "Bf6", "Ne3"],
        notes: {
          8: "Block the check while preparing a strong central pawn duo.",
          10: "Jump into f5 to harass Black's bishop and g7 pawn.",
          12: "Reroute smoothly toward d5 with strong positional control.",
        },
      },
      {
        id: "goring-gambit",
        name: "Goring Gambit Sideline",
        moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "c3", "dxc3", "Nxc3", "Bb4", "Bc4"],
        notes: {
          6: "Sacrifice a pawn for sweeping diagonals and faster piece coordination.",
          8: "Recapture with development and open the board.",
          10: "Target f7 aggressively before Black castles.",
        },
      },
      {
        id: "d6-passive-scotch",
        name: "Against ...d6",
        moves: ["e4", "e5", "Nf3", "Nc6", "d4", "d6", "dxe5", "dxe5", "Qxd8+", "Nxd8", "Nxe5"],
        notes: {
          6: "Punish Black's move-order error by opening the d-file immediately.",
          8: "Force a queen trade that leaves Black's e5 pawn hanging.",
          10: "Snatch the free central pawn cleanly.",
        },
      },
    ],
  },
  {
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
    ],
  },
  {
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
    ],
  },
];
