import type { Opening } from "./types";

export const BLACK_OPENINGS: Opening[] = [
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
          5: "Slip your light-squared bishop outside the chain before playing ...e6.",
          7: "Lock in a sturdy light-square structure.",
          9: "Strike the base of White's pawn chain right away.",
          11: "Pile extra pressure onto d4 with active development.",
        },
      },
      {
        id: "classical-variation",
        name: "Classical Variation",
        moves: ["e4", "c6", "d4", "d5", "Nc3", "dxe4", "Nxe4", "Bf5", "Ng3", "Bg6", "h4", "h6", "Nf3", "Nd7"],
        notes: {
          5: "Simplify the central tension immediately.",
          7: "Develop the bishop with tempo against the e4 knight.",
          9: "Retreat safely where the bishop still controls the h7-b1 diagonal.",
          11: "Create an escape square on h7 before White traps the bishop.",
          13: "Prepare ...Ngf6 without walking into structural damage.",
        },
      },
      {
        id: "exchange-variation",
        name: "Exchange Variation",
        moves: ["e4", "c6", "d4", "d5", "exd5", "cxd5", "Bd3", "Nc6", "c3", "Nf6", "Bf4", "Bg4"],
        notes: {
          5: "Recapture symmetrically to open the c-file for your rook.",
          7: "Pressure White's d4 pawn immediately.",
          9: "Develop smoothly and prevent annoying knight jumps.",
          11: "Claim an active diagonal against White's queen and knight.",
        },
      },
      {
        id: "panov-botvinnik",
        name: "Panov-Botvinnik Attack",
        moves: ["e4", "c6", "d4", "d5", "exd5", "cxd5", "c4", "Nf6", "Nc3", "e6", "Nf3", "Bb4"],
        notes: {
          7: "Guard d5 immediately while accelerating kingside development.",
          9: "Build a flexible anchor supporting d5.",
          11: "Pin the c3 knight to weaken White's grip on d5.",
        },
      },
      {
        id: "tartakower-variation",
        name: "Tartakower Variation",
        moves: ["e4", "c6", "d4", "d5", "Nc3", "dxe4", "Nxe4", "Nf6", "Nxf6+", "exf6", "c3", "Bd6"],
        notes: {
          7: "Challenge the e4 knight immediately and keep your position active.",
          9: "Recapture toward the center to open the e-file and free both bishops.",
          11: "Point your bishop straight at White's kingside.",
        },
      },
      {
        id: "karpov-variation",
        name: "Karpov Variation",
        moves: ["e4", "c6", "d4", "d5", "Nc3", "dxe4", "Nxe4", "Nd7", "Ng5", "Ngf6", "Bd3", "e6"],
        notes: {
          7: "Prepare ...Ngf6 so you can recapture cleanly without doubled pawns.",
          9: "Develop the knight and watch for tactical sacrifices on f7.",
          11: "Blunt the d3 bishop and guard the weakened f7 square.",
        },
      },
      {
        id: "two-knights",
        name: "Two Knights Attack",
        moves: ["e4", "c6", "Nc3", "d5", "Nf3", "Bg4", "h3", "Bxf3", "Qxf3", "e6"],
        notes: {
          5: "Pin the f3 knight before closing the diagonal.",
          7: "Trade the bishop cleanly to avoid cramped play.",
          9: "Establish an unbreakable light-square center.",
        },
      },
      {
        id: "short-advance",
        name: "Short System vs Advance",
        moves: ["e4", "c6", "d4", "d5", "e5", "Bf5", "Nf3", "e6", "Be2", "Ne7", "O-O", "c5"],
        notes: {
          9: "Reroute the knight flexibly to d7 or f5.",
          11: "Challenge White's central wedge immediately.",
        },
      },
      {
        id: "fantasy-variation",
        name: "Meeting Fantasy Variation",
        moves: ["e4", "c6", "d4", "d5", "f3", "dxe4", "fxe4", "e5", "Nf3", "Bg4", "Bc4", "Nd7"],
        notes: {
          7: "Strike the weakened center immediately while White's king diagonal is open.",
          9: "Pin the f3 knight to pressure d4.",
          11: "Defend f7 firmly while completing queenside development.",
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
          1: "Prevent an immediate e4 while keeping pawn structures open.",
          3: "Prepare to fianchetto the bishop onto the long diagonal.",
          7: "Stop White's e5 push and prepare your central break.",
          9: "Tuck your king safely away before striking back.",
          11: "Challenge White's proud d4 pawn head-on.",
          13: "Force White to decide between d5 and dxe5.",
        },
      },
      {
        id: "samisch-setup",
        name: "Samisch Setup",
        moves: ["d4", "Nf6", "c4", "g6", "Nc3", "Bg7", "e4", "d6", "f3", "O-O", "Be3", "e5", "d5", "c6"],
        notes: {
          9: "Castle early before White starts a kingside pawn storm.",
          11: "Strike d4 to clarify the center right away.",
          13: "Undermine the base of White's locked chain.",
        },
      },
      {
        id: "four-pawns-attack",
        name: "Four Pawns Attack",
        moves: ["d4", "Nf6", "c4", "g6", "Nc3", "Bg7", "e4", "d6", "f4", "O-O", "Nf3", "c5", "d5", "e6"],
        notes: {
          9: "Castle calmly since White's center is overextended.",
          11: "Hit the broad pawn front immediately with ...c5.",
          13: "Crack open White's center before they consolidate.",
        },
      },
      {
        id: "fianchetto-kid",
        name: "Fianchetto Variation",
        moves: ["d4", "Nf6", "c4", "g6", "Nf3", "Bg7", "g3", "O-O", "Bg2", "d6", "O-O", "Nbd7", "Nc3", "e5"],
        notes: {
          11: "Prepare ...e5 smoothly under flexible knight protection.",
          13: "Claim equal central space against White's quiet setup.",
        },
      },
      {
        id: "averbakh-line",
        name: "Averbakh Variation",
        moves: ["d4", "Nf6", "c4", "g6", "Nc3", "Bg7", "e4", "d6", "Be2", "O-O", "Bg5", "c5", "d5", "e6"],
        notes: {
          11: "Sidestep the Bg5 pin by attacking White's d4 pawn from the flank.",
          13: "Open the e-file to create instant counterplay.",
        },
      },
      {
        id: "mar-del-plata",
        name: "Mar del Plata Plan",
        moves: ["d4", "Nf6", "c4", "g6", "Nc3", "Bg7", "e4", "d6", "Nf3", "O-O", "Be2", "e5", "O-O", "Nc6", "d5", "Ne7"],
        notes: {
          15: "Prepare the legendary ...Nd7 and ...f5 kingside attack.",
        },
      },
      {
        id: "exchange-kid",
        name: "Exchange Variation",
        moves: ["d4", "Nf6", "c4", "g6", "Nc3", "Bg7", "e4", "d6", "Nf3", "O-O", "Be2", "e5", "dxe5", "dxe5", "Qxd8", "Rxd8"],
        notes: {
          15: "Recapture with the rook to take immediate command of the open d-file.",
        },
      },
      {
        id: "london-anti-kid",
        name: "Meeting London vs KID",
        moves: ["d4", "Nf6", "Bf4", "g6", "e3", "Bg7", "Nf3", "O-O", "h3", "d6", "Be2", "c5"],
        notes: {
          11: "Challenge White's solid pyramid right away with ...c5 and ...Qb6 ideas.",
        },
      },
      {
        id: "petrosian-system",
        name: "Petrosian System",
        moves: ["d4", "Nf6", "c4", "g6", "Nc3", "Bg7", "e4", "d6", "Nf3", "O-O", "Be2", "e5", "d5", "a5"],
        notes: {
          13: "Clamp down on White's queenside b4 push and secure the c5 square.",
        },
      },
    ],
  },
  {
    slug: "french-defense",
    name: "French Defense",
    eco: "C00",
    side: "b",
    difficulty: "Intermediate",
    isFree: false,
    description:
      "A stubborn counterattacking fortress targeting White's d4 base with relentless pawn breaks.",
    lines: [
      {
        id: "advance-french",
        name: "Advance Variation",
        moves: ["e4", "e6", "d4", "d5", "e5", "c5", "c3", "Nc6", "Nf3", "Qb6"],
        notes: {
          1: "Prepare ...d5 with solid pawn reinforcement.",
          5: "Strike the base of White's pawn chain immediately.",
          7: "Add another piece attacking d4.",
          9: "Maximize triple pressure on d4 and peek at b2.",
        },
      },
      {
        id: "winawer-french",
        name: "Winawer Variation",
        moves: ["e4", "e6", "d4", "d5", "Nc3", "Bb4", "e5", "c5", "a3", "Bxc3+", "bxc3", "Ne7"],
        notes: {
          5: "Pin the c3 knight to undermine White's defense of e4.",
          9: "Shatter White's queenside pawn structure decisively.",
          11: "Prepare ...Qa5 and ...Nbc6 against White's weak c-pawns.",
        },
      },
      {
        id: "tarrasch-french",
        name: "Tarrasch Variation",
        moves: ["e4", "e6", "d4", "d5", "Nd2", "Nf6", "e5", "Nfd7", "Bd3", "c5", "c3", "Nc6"],
        notes: {
          5: "Challenge e4 immediately while sidestepping the c3 pin.",
          7: "Reroute to d7 to support the thematic ...c5 break.",
          9: "Hit d4 right on cue.",
        },
      },
      {
        id: "classical-french",
        name: "Classical Variation",
        moves: ["e4", "e6", "d4", "d5", "Nc3", "Nf6", "Bg5", "Be7", "e5", "Nfd7", "Bxe7", "Qxe7"],
        notes: {
          5: "Put direct pressure on e4 right away.",
          7: "Break the pin calmly before counterattacking.",
          11: "Prepare ...a6 and ...c5 to blow open White's center.",
        },
      },
      {
        id: "exchange-french",
        name: "Exchange Variation",
        moves: ["e4", "e6", "d4", "d5", "exd5", "exd5", "Nf3", "Bd6", "Bd3", "Ne7", "O-O", "O-O"],
        notes: {
          7: "Activate the dark-squared bishop toward White's kingside.",
          9: "Keep the bishop's path open and prepare ...Bf5.",
          11: "Reach a balanced position with smooth piece coordination.",
        },
      },
      {
        id: "rubinstein-french",
        name: "Rubinstein Simplification",
        moves: ["e4", "e6", "d4", "d5", "Nc3", "dxe4", "Nxe4", "Nd7", "Nf3", "Ngf6", "Nxf6+", "Nxf6"],
        notes: {
          5: "Trade pawns to keep the game clean and positional.",
          9: "Challenge the centralized e4 knight immediately.",
          11: "Develop comfortably with zero structural weaknesses.",
        },
      },
      {
        id: "steinitz-french",
        name: "Against Steinitz (e5)",
        moves: ["e4", "e6", "d4", "d5", "Nc3", "Nf6", "e5", "Nfd7", "f4", "c5", "Nf3", "Nc6", "Be3", "cxd4"],
        notes: {
          9: "Counter White's kingside expansion right away in the center.",
          13: "Force White's knight away from its ideal d4 control.",
        },
      },
      {
        id: "burn-french",
        name: "Burn Variation",
        moves: ["e4", "e6", "d4", "d5", "Nc3", "Nf6", "Bg5", "dxe4", "Nxe4", "Be7", "Bxf6", "gxf6"],
        notes: {
          7: "Open the center early to free the light-squared bishop.",
          11: "Seize the bishop pair and the half-open g-file for dynamic play.",
        },
      },
      {
        id: "kia-vs-french",
        name: "Against King's Indian Attack",
        moves: ["e4", "e6", "d3", "d5", "Nd2", "Nf6", "Ngf3", "c5", "g3", "Nc6", "Bg2", "Be7"],
        notes: {
          7: "Grab queenside space while White plays slowly on the kingside.",
          11: "Finish development solidly and castle early.",
        },
      },
    ],
  },
  {
    slug: "slav-defense",
    name: "Slav Defense",
    eco: "D10",
    side: "b",
    difficulty: "Intermediate",
    isFree: false,
    description:
      "A rock-solid answer to the Queen's Gambit that reinforces d5 while leaving the c8 bishop free.",
    lines: [
      {
        id: "slav-mainline-bf5",
        name: "Mainline (...Bf5)",
        moves: ["d4", "d5", "c4", "c6", "Nf3", "Nf6", "Nc3", "dxc4", "a4", "Bf5", "e3", "e6", "Bxc4", "Bb4"],
        notes: {
          3: "Reinforce d5 without blocking the c8 bishop.",
          7: "Capture on c4 to open the position for your light-squared bishop.",
          9: "Activate the bishop actively outside the pawn chain.",
          13: "Pin the c3 knight to control e4 and finish kingside development.",
        },
      },
      {
        id: "slav-exchange",
        name: "Exchange Slav",
        moves: ["d4", "d5", "c4", "c6", "cxd5", "cxd5", "Nc3", "Nf6", "Nf3", "Nc6", "Bf4", "Bf5"],
        notes: {
          5: "Recapture symmetrically to open the c-file cleanly.",
          11: "Mirror White's active bishop before closing the chain with ...e6.",
        },
      },
      {
        id: "slav-accepted-e6",
        name: "Quiet Slav (...e6)",
        moves: ["d4", "d5", "c4", "c6", "Nf3", "Nf6", "Nc3", "e6", "e3", "Nbd7", "Bd3", "dxc4", "Bxc4", "b5"],
        notes: {
          11: "Trigger the Meran capture sequence on c4.",
          13: "Gain instant queenside space with tempo against the bishop.",
        },
      },
      {
        id: "steiner-slav",
        name: "Meeting ...dxc4 with ...Bg4",
        moves: ["d4", "d5", "c4", "c6", "Nf3", "Nf6", "Nc3", "dxc4", "a4", "Bg4", "Ne5", "Bh5"],
        notes: {
          9: "Pin the f3 knight immediately if White avoids Bf4 lines.",
          11: "Preserve the bishop on the kingside eyeing d1.",
        },
      },
      {
        id: "schlechter-slav",
        name: "Schlechter Slav (...g6)",
        moves: ["d4", "d5", "c4", "c6", "Nf3", "Nf6", "Nc3", "g6", "e3", "Bg7", "Be2", "O-O"],
        notes: {
          7: "Combine Slav solidity with an active Grunfeld-style fianchetto.",
          11: "Secure your king smoothly before breaking with ...c5.",
        },
      },
      {
        id: "chebanenko-slav",
        name: "Chebanenko Slav (...a6)",
        moves: ["d4", "d5", "c4", "c6", "Nf3", "Nf6", "Nc3", "a6", "e3", "b5", "b3", "Bg4"],
        notes: {
          7: "Prepare queenside expansion with ...b5 while keeping all options open.",
          11: "Activate the light-squared bishop aggressively before playing ...e6.",
        },
      },
      {
        id: "alapin-slav",
        name: "Against Slow e3",
        moves: ["d4", "d5", "c4", "c6", "e3", "Nf6", "Nf3", "Bf5", "Nc3", "e6"],
        notes: {
          7: "Exploit White's slow setup by bringing your bishop straight out to f5.",
          9: "Complete a granite light-square structure.",
        },
      },
      {
        id: "czech-slav",
        name: "Czech Slav (...Na6)",
        moves: ["d4", "d5", "c4", "c6", "Nf3", "Nf6", "Nc3", "dxc4", "a4", "Bf5", "Nh4", "e6", "Nxf5", "exf5"],
        notes: {
          11: "Stay calm against Nh4; White's doubled pawns leave you gripping e4.",
        },
      },
    ],
  },
  {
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
    ],
  },
  {
    slug: "scandinavian-defense",
    name: "Scandinavian Defense",
    eco: "B01",
    side: "b",
    difficulty: "Beginner",
    isFree: false,
    description:
      "Immediately challenge 1.e4 with ...d5 to yank White out of main-line theory and simplify early.",
    lines: [
      {
        id: "qa5-mainline",
        name: "Mainline (...Qa5)",
        moves: ["e4", "d5", "exd5", "Qxd5", "Nc3", "Qa5", "d4", "Nf6", "Nf3", "c6", "Bc4", "Bf5"],
        notes: {
          1: "Challenge e4 straight away on move one.",
          5: "Retreat to a5 keeping a sneaky pin against the c3 knight.",
          9: "Give your queen a safe retreat path on c7.",
          11: "Slip the light-squared bishop out before closing with ...e6.",
        },
      },
      {
        id: "qd6-mainline",
        name: "Modern ...Qd6 Line",
        moves: ["e4", "d5", "exd5", "Qxd5", "Nc3", "Qd6", "d4", "Nf6", "Nf3", "a6", "g3", "Nc6"],
        notes: {
          5: "Tuck the queen on d6 to cover e5 and stay ready to support ...Bg4 or ...e5.",
          9: "Stop Nb5 harassment immediately.",
        },
      },
      {
        id: "modern-nf6",
        name: "Modern Variation (...Nf6)",
        moves: ["e4", "d5", "exd5", "Nf6", "d4", "Nxd5", "Nf3", "Bg4", "Be2", "e6", "O-O", "Be7"],
        notes: {
          3: "Delay moving the queen by recapturing smoothly with the knight.",
          7: "Develop actively and pin the f3 knight.",
          9: "Solidify the center with a balanced, Caro-Kann-like feel.",
        },
      },
      {
        id: "portuguese-gambit",
        name: "Portuguese Gambit",
        moves: ["e4", "d5", "exd5", "Nf6", "d4", "Bg4", "f3", "Bf5", "c4", "e6"],
        notes: {
          5: "Develop with tempo right away to provoke weaknesses.",
          9: "Sacrifice a pawn to blow open lines against White's uncastled king.",
        },
      },
      {
        id: "qd8-retreat",
        name: "Ultra-Solid ...Qd8",
        moves: ["e4", "d5", "exd5", "Qxd5", "Nc3", "Qd8", "d4", "Nf6", "Nf3", "Bg4", "h3", "Bxf3", "Qxf3", "c6"],
        notes: {
          5: "Choose absolute safety where the queen can never be chased again.",
          13: "Build an unbreakable fortress along the d5 and c6 squares.",
        },
      },
      {
        id: "advance-scandi",
        name: "Meeting 2.e5 Advance",
        moves: ["e4", "d5", "e5", "c5", "Nf3", "Nc6", "c3", "Bg4"],
        notes: {
          3: "Immediately transition into a favorable French where your c8 bishop is free.",
          7: "Pin the f3 knight to pile pressure on d4.",
        },
      },
      {
        id: "b4-leonhardt",
        name: "Meeting Leonhardt Gambit",
        moves: ["e4", "d5", "exd5", "Qxd5", "Nc3", "Qa5", "b4", "Qxb4", "Rb1", "Qd6"],
        notes: {
          7: "Accept the free wing pawn calmly.",
          9: "Step back safely to d6 before White traps your queen.",
        },
      },
      {
        id: "nf3-delayed",
        name: "Against 2.Nf3 Sideline",
        moves: ["e4", "d5", "Nf3", "dxe4", "Ng5", "Nf6", "Bc4", "e6"],
        notes: {
          3: "Grab the free e4 pawn immediately.",
          5: "Defend the pawn comfortably while developing.",
          7: "Shut down the f7 attack instantly.",
        },
      },
    ],
  },
  {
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
    ],
  },
];
