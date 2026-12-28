export interface OpeningGuideContent {
  corePlan: string[];
  whoShouldPlay: string;
  styleTag: string;
}

export const OPENING_GUIDES: Record<string, OpeningGuideContent> = {
  "italian-game": {
    styleTag: "Classical & Tactical",
    corePlan: [
      "The Italian Game is one of the oldest and most instructive openings in chess. After 1.e4 e5 2.Nf3 Nc6 3.Bc4, White immediately places the light-squared bishop on its most aggressive classical diagonal targeting Black's vulnerable f7 pawn. This rapid kingside development clears the way for early castling and lets White seize the center with either c3 and d4 (Giuoco Piano) or a slower, maneuvering d3 and Re1 structure (Giuoco Pianissimo).",
      "Against Black's Two Knights Defense (3...Nf6), White can strike immediately with 4.Ng5 or open central files with 4.d4. In sharp tactical lines like the Evans Gambit and Fried Liver Attack, White trades material for open lines, tempo, and lasting pressure against an uncastled king. In quieter lines, White plays for a durable pawn center, controls the d5 and f5 outposts, and transfers the queenside knight along the classic Nbd2-f1-g3 route.",
    ],
    whoShouldPlay:
      "Ideal for beginners building sound opening habits as well as club players who want a flexible weapon capable of both sharp sacrificial attacks and patient positional squeezes.",
  },
  "london-system": {
    styleTag: "Solid & Universal",
    corePlan: [
      "The London System builds a resilient, low-maintenance opening structure around 1.d4, Bf4, and a compact pawn pyramid on d4, e3, and c3. By developing the dark-squared bishop outside the pawn chain before locking it in with e3, White sidesteps the cramped bishops that trouble passive queen's pawn setups while maintaining dependable control over the central e5 square.",
      "White's typical plans remain consistent across almost every reply. After Nf3 and Bd3, White prepares to tuck the bishop back to g3 if challenged by ...Bd6 so that ...Bxg3 hxg3 opens the h-file for the rook. Once castled, the central knight often leaps to e5, backed up by Nd2 and f4 or by a dynamic switch to c4 when Black commits early to ...c5 or ...Bf5. Against aggressive replies like the King's Indian setup, White mixes in h3 to preserve the bishop and expands patiently in the center.",
    ],
    whoShouldPlay:
      "Suited to pragmatic players of any rating who value reliable pawn structures, clear middlegame plans, and minimal memorization against a wide variety of Black defenses.",
  },
  "queens-gambit": {
    styleTag: "Classical & Positional",
    corePlan: [
      "With 1.d4 d5 2.c4, the Queen's Gambit challenges Black's central anchor on the second move. Rather than a true pawn sacrifice, 2.c4 offers a wing pawn to deflect Black's central d5 pawn so White can establish a commanding pawn center with e4 or gain lasting queenside pressure. Because recapturing on c4 usually costs Black tempo or central presence, the opening forms the backbone of classical chess strategy.",
      "Different pawn structures arise depending on how Black answers. In the Queen's Gambit Declined (2...e6), White applies steady pressure down the c-file and pins the f6 knight with Bg5, or simplifies into the Exchange Variation to run the famous queenside minority attack. Against the Slav (2...c6), White fights to maintain central space and stop Black from defending c4 with ...b5. Against the Accepted (2...dxc4), White develops effortlessly with Nf3, e3, and Bxc4, eyeing future e4 central breaks.",
    ],
    whoShouldPlay:
      "Best for improving and intermediate players eager to master classical pawn structures, central tension, minority attacks, and long-term positional planning.",
  },
  "ruy-lopez": {
    styleTag: "Strategic & Enduring",
    corePlan: [
      "The Ruy Lopez (1.e4 e5 2.Nf3 Nc6 3.Bb5) puts immediate, indirect pressure on Black's e5 pawn by targeting its defender on c6. Rather than rushing into quick tactics, White builds lasting positional tension, keeps the option to retreat the bishop to a4 and b3, and prepares to dominate the center with c3 and d4 after castling early.",
      "In the Closed Morphy Defense, both sides maneuver patiently for central squares and queenside space. White often bolsters e4 with Re1, sends the b1 knight along the classic Nbd2-f1-g3 tour, and fights to crack open the center at the optimal moment. Against solid alternatives like the Berlin Defense, White can fight dynamically with d4 or steer into rich strategic waters with d3. Against the Exchange Variation, White trades the bishop pair cleanly to leave Black with doubled c-pawns and a lasting endgame edge.",
    ],
    whoShouldPlay:
      "Tailored for ambitious players who enjoy deep strategic maneuvering, nuanced move orders, and classical harmony that rewards positional understanding at every level.",
  },
  "vienna-gambit": {
    styleTag: "Aggressive & Tactical",
    corePlan: [
      "The Vienna Gambit (1.e4 e5 2.Nc3 Nf6 3.f4) pairs flexible development with an immediate flank strike against Black's center. By holding the g1 knight back on move two, White avoids blocking the f-pawn and keeps the threat of a souped-up King's Gambit ready at any moment. When Black answers naturally with 3...Nf6, pushing 4.f4 forces a critical decision before Black has time to castle.",
      "If Black accepts with 4...exf4, White plays 5.e5 to kick the f6 knight awkwardly backward, followed by Nf3 and d4 to claim the entire center with a rapid f-file initiative. Against the strongest reply 4...d5, White captures 5.fxe5 Nxe4 and fights for central space with Nf3, d4, or the sharp Qf3 variation. Throughout the middlegame, White keeps pieces aimed at the f7 square, exploits the half-open f-file, and punishes inaccurate king safety decisively.",
    ],
    whoShouldPlay:
      "Perfect for aggressive club players who love catching 1...e5 opponents off guard with open f-files, rapid attacks, and sharp concrete calculations.",
  },
  "scotch-game": {
    styleTag: "Direct & Dynamic",
    corePlan: [
      "The Scotch Game (1.e4 e5 2.Nf3 Nc6 3.d4) blows open the center immediately on move three. Instead of spending tempos maneuvering behind closed pawns like the Ruy Lopez, White forces an instant confrontation on d4 and clears central diagonals for both bishops and the queen. After 3...exd4 4.Nxd4, White commands active centralized pieces and denies Black a passive waiting game.",
      "Against 4...Bc5, White commonly defends the knight with 5.Be3 or steps back to b3, preparing rapid development, c3 support, and active kingside pressure. Against 4...Nf6, White leaps into the critical Mieses and Schmidt lines with 5.Nxc6 bxc6 6.e5, disrupting Black's queenside pawn structure while grabbing central space with tempo. Club players can also mix in the Scotch Gambit (4.Bc4) or Goring Gambit (4.c3) to accelerate piece activity even further.",
    ],
    whoShouldPlay:
      "Great for dynamic players who want straightforward, open positions with minimal slow maneuvering and immediate piece activity against 1...e5.",
  },
  "english-opening": {
    styleTag: "Hypermodern & Flexible",
    corePlan: [
      "The English Opening (1.c4) fights for the crucial d5 square from the flank while keeping White's central pawn structure completely flexible. By postponing d4 and e4, White can steer positions seamlessly into favorable Queen's Gambit setups, Reversed Sicilians, or pure fianchetto systems depending on how Black responds.",
      "In the popular Botvinnik and Reversed Sicilian systems against 1...e5, White pairs Nc3 with g3 and Bg2 to clamp down on d5 along the long light-square diagonal. When White adds e4 and Nge2, the d5 square becomes a permanent positional anchor while the f-pawn remains free to advance. Against the Symmetrical English (1...c5), White battles for control of the center with timely d4 breaks or queenside expansion behind Rb1 and b4. Every structure emphasizes long-term planning, piece harmony, and subtle transpositions.",
    ],
    whoShouldPlay:
      "Ideal for positional and strategic players who enjoy hypermodern control, rich transpositional flexibility, and outplaying opponents in quiet middlegame structures.",
  },
  "catalan-opening": {
    styleTag: "Positional & Precision",
    corePlan: [
      "The Catalan Opening fuses the central pressure of the Queen's Gambit with the piercing long diagonal of a kingside fianchetto bishop on g2. After 1.d4 Nf6 2.c4 e6 3.g3 d5 4.Bg2, White radiates persistent pressure across the queenside toward b7 and c6 while safeguarding the king with early castling.",
      "The opening splits into two classic battlegrounds. In the Open Catalan (4...dxc4), White gladly lets Black grab the pawn temporarily in exchange for effortless piece activity, often regaining it smoothly with Qc2, Qa4+, or Na3 while keeping Black's queenside tangled. In the Closed Catalan (4...Be7), White maintains steady pressure behind Nf3, O-O, and Qc2, probing for the right moment to break open the center with cxd5 or e4. Even when queens come off early, the g2 bishop grants White lasting endgame dominance.",
    ],
    whoShouldPlay:
      "Built for patient, technique-focused players who love squeezing small advantages, exerting long-diagonal pressure, and thriving in positional middlegames and endgames.",
  },
  "caro-kann-defense": {
    styleTag: "Solid & Counterattacking",
    corePlan: [
      "The Caro-Kann Defense (1.e4 c6) prepares an immediate 2...d5 challenge to White's center while leaving the light-squared bishop on c8 completely unobstructed. Unlike the French Defense, Black avoids locking in a bad bishop behind an early ...e6 pawn, trading a tiny bit of tempo early for a remarkably durable and healthy pawn structure.",
      "Against the Advance Variation (3.e5), Black develops ...Bf5 outside the pawn chain before playing ...e6, then undermines White's d4 base with the thematic ...c5 break. Against the Classical Variation (3.Nc3 dxe4 4.Nxe4), Black plays ...Bf5 with tempo and tucks the bishop away safely on g6, preparing ...h6 to give it an escape square. Even against aggressive tests like the Panov-Botvinnik Attack, Tal Variation, or Fantasy Variation, Black relies on compact structure, timely piece trades, and favorable endgame transitions.",
    ],
    whoShouldPlay:
      "Ideal for beginners and seasoned club players alike who want a trustworthy, resilient defense to 1.e4 that leads to clean pawn structures and strong endgames.",
  },
  "sicilian-defense": {
    styleTag: "Sharp & Ambitious",
    corePlan: [
      "The Sicilian Defense (1.e4 c5) is Black's most combative answer to 1.e4. By contesting the central d4 square from the flank rather than symmetrically mirroring White with ...e5, Black immediately creates an imbalanced pawn structure: after White plays d4 and Black captures ...cxd4, Black earns a central pawn majority and a valuable semi-open c-file for long-term counterplay.",
      "The Sicilian branches into legendary fighting territories. In the Najdorf (5...a6), Black guards b5 aggressively and prepares ...e5 or ...b5 expansion against White's kingside attacks. In the Dragon and Accelerated Dragon, Black fianchettoes the bishop to g7 to rake across the board while racing queenside counterplay down the c-file via ...Rc8 and ...Nc6. Against popular anti-Sicilians like the Alapin, Closed Sicilian, Rossolimo, and Smith-Morra Gambit, Black keeps flexible central counters with ...d5, ...g6, and active piece coordination.",
    ],
    whoShouldPlay:
      "Made for ambitious, fighting players who want winning chances with Black, relish tactical calculation, and thrive in dynamic asymmetric middlegames.",
  },
  "kings-indian-defense": {
    styleTag: "Dynamic & Aggressive",
    corePlan: [
      "The King's Indian Defense invites White to build a commanding classical pawn center with d4, c4, and e4 before launching a ferocious hypermodern counterattack. Black develops quickly with ...Nf6, ...g6, ...Bg7, and ...O-O, coiling a powerful fianchetto bishop behind a sturdy pawn shell before challenging White's center with ...e5 or ...c5.",
      "Once the center locks with d5 — as in the Classical Mar del Plata structure — the board splits into an electrifying race on opposite flanks. White pushes queenside pawns with c5 and b4 while Black maneuvers ...Ne8 or ...Nd7 and unleashes ...f5-f4-g5 against White's castled king. Against sharp anti-Indian setups like the Samisch, Four Pawns Attack, or Averbakh Variation, Black stays calm, castles early, and rips open the overextended center with timely ...c5 and ...e6 pawn breaks.",
    ],
    whoShouldPlay:
      "Tailored for fearless attacking players who love sharp kingside storms, coiled counterplay, and rich strategic imbalances against 1.d4.",
  },
  "french-defense": {
    styleTag: "Resilient & Counterpunching",
    corePlan: [
      "The French Defense (1.e4 e6) sets up a tough central barricade preparing 2...d5 to challenge White's e4 pawn immediately. Although the early ...e6 pawn temporarily restricts the c8 bishop, Black earns immense counterattacking strength by targeting the base of White's pawn chain on d4 with ...c5, ...Nc6, and ...Qb6.",
      "Each major reply brings distinct strategic themes. In the Advance Variation (3.e5), Black immediately pressures d4 and uses knight tours like ...Nge7-f5 to keep White tied down. In the Winawer (3.Nc3 Bb4), Black pins the knight to damage White's queenside pawn structure decisively. Against the Tarrasch (3.Nd2), Black meets e5 smoothly with ...c5 or ...Nf6-d7. When White simplifies with the Exchange Variation, Black develops effortlessly toward easy equality and balanced open files.",
    ],
    whoShouldPlay:
      "Great for stubborn, practical players who enjoy defensive resilience, clear pawn-break plans (...c5 and ...f6), and counterattacking overextended White centers.",
  },
  "slav-defense": {
    styleTag: "Granite & Solid",
    corePlan: [
      "The Slav Defense (1.d4 d5 2.c4 c6) reinforces the d5 pawn solidly without shutting the c8 bishop behind an early ...e6 pawn. This simple choice solves the biggest headache of the Queen's Gambit Declined while maintaining rock-solid central resistance against White's pressure down the c-file.",
      "In the mainline Slav, Black captures ...dxc4 at the right moment and rushes the light-squared bishop out to f5 before closing the pawn chain with ...e6. In the Semi-Slav and Meran structures, Black combines ...c6 and ...e6 to strike back on the queenside with ...b5 and ...a6, eyeing an explosive ...c5 break. Flexible sidelines such as the Chebanenko (...a6) and Schlechter (...g6) Slav keep White guessing, while the Exchange Slav offers effortless symmetry and reliable equality.",
    ],
    whoShouldPlay:
      "Suited to solid positional players looking for a dependable, club-tested defense to 1.d4 that keeps the light-squared bishop active and healthy.",
  },
  "nimzo-indian-defense": {
    styleTag: "Hypermodern & Positional",
    corePlan: [
      "The Nimzo-Indian Defense (1.d4 Nf6 2.c4 e6 3.Nc3 Bb4) is widely regarded as one of the most theoretically sound defenses in chess history. Instead of immediately contesting the center with pawns, Black pins White's c3 knight to fight directly for the critical e4 square and threaten permanent structural damage on c3.",
      "Depending on White's fourth move, Black pivots smoothly between plans. Against the Samisch (4.a3) or Hubner setups, Black trades on c3 to inflict doubled c-pawns, locks the center with ...c5 and ...d6, and besieges the weak c4 pawn with ...Nc6, ...b6, and ...Ba6. Against the Rubinstein (4.e3), Black castles swiftly and strikes the center with ...d5 and ...c5 or fianchettoes with ...b6. Against the Classical (4.Qc2), Black fights cleanly for dark-square control and speedy development.",
    ],
    whoShouldPlay:
      "Best for intermediate and advanced players who love hypermodern piece restraint, fighting for structural imbalances, and outplaying opponents positionally.",
  },
  "scandinavian-defense": {
    styleTag: "Direct & Practical",
    corePlan: [
      "The Scandinavian Defense (1.e4 d5) challenges White's opening pawn immediately on move one, pulling White straight out of main-line 1...e5 and Sicilian theory. After 2.exd5 Qxd5 3.Nc3, Black chooses a clear queen retreat — either the active 3...Qa5 pinning the c3 knight or the modern 3...Qd6 covering e5 and guarding against early central breaks.",
      "Once the queen reaches safety, Black follows a remarkably consistent blueprint resembling the Caro-Kann: develop the light-squared bishop out to f5 or g4 before closing the diagonal with ...e6, reinforce d5 with ...c6, and complete smooth kingside development. Players seeking sharper, faster counterplay can also opt for the Modern Variation (2...Nf6) and gambits like the Icelandic or Portuguese, turning open lines against White's uncastled king.",
    ],
    whoShouldPlay:
      "Ideal for practical club players and beginners who want an uncomplicated, forcing response to 1.e4 with low memorization and crystal-clear middlegame setups.",
  },
  "pirc-defense": {
    styleTag: "Flexible & Counterattacking",
    corePlan: [
      "The Pirc Defense (1.e4 d6 2.d4 Nf6 3.Nc3 g6) takes a bold hypermodern approach to 1.e4. Black allows White to construct an imposing classical pawn center first, then aims a fianchettoed bishop from g7 straight down the long diagonal while keeping central pawns flexible for a timely counterstrike with ...c5 or ...e5.",
      "White's most aggressive tests include the Austrian Attack (4.f4) and the 150 Attack (Be3 and Qd2), where White prepares either central steamrolling or a direct kingside attack with Bh6 and h4-h5. Black answers by castling prudently when safe, keeping an eye on immediate ...c5 and ...Qa5 counters that undermine d4, or launching rapid queenside expansion with ...c6, ...b5, and ...Nbd7. Against quieter setups like the Classical or fianchetto systems, Black transitions comfortably into rich dynamic middlegames.",
    ],
    whoShouldPlay:
      "Well suited for creative, flexible players who enjoy hypermodern provocation, asymmetric fighting positions, and punishing overextended centers.",
  },
  "vs-caro-kann": {
    styleTag: "Space & Central Clamp",
    corePlan: [
      "Facing the Caro-Kann Defense (1.e4 c6) as White demands practical ways to challenge Black's rock-solid c6-d5 pawn chain. In the Advance Short System (3.e5 Bf5 4.Nf3), White claims immediate space while developing smoothly with Be2, O-O, and Be3 to blunt Black's ...c5 counterplay. Players looking for immediate kingside fire can choose the sharp Tal Variation (4.h4) or Bayonet Attack (g4), forcing Black onto the defensive from move four.",
      "Beyond the Advance, White can alter the pawn structure dramatically with the Panov-Botvinnik Attack (3.exd5 cxd5 4.c4), inviting an open, piece-active battle around an isolated d5 pawn. Club players also score heavily with the aggressive Fantasy Variation (3.f3) or the flexible Two Knights Attack (2.Nf3 d5 3.Nc3), turning quiet Caro-Kann positions into tactical terrain.",
    ],
    whoShouldPlay:
      "Essential for 1.e4 players tired of hitting a brick wall against Caro-Kann specialists who want concrete plans across both closed and open pawn structures.",
  },
  "vs-sicilian": {
    styleTag: "Dynamic & Anti-Theory",
    corePlan: [
      "Because 1...c5 is Black's highest-scoring reply to 1.e4, White needs sharp, reliable counterplay whether avoiding or entering the Open Sicilian. Practical systems like the Alapin (2.c3) steer straight toward clean d4-e5 space and harmonious piece play, while the Rossolimo (3.Bb5 vs Nc6) and Moscow (3.Bb5+ vs d6) immediately challenge Black's pawn structure and king coordination.",
      "When Black allows Open Sicilian battles, White commands devastating opposite-side castling attacks with the English Attack against the Najdorf, the Yugoslav Attack against the Dragon, and the Richter-Rauzer against the Classical setup. Meanwhile, the Grand Prix Attack (f4) and Closed Sicilian give White direct kingside attacking patterns with far less theory.",
    ],
    whoShouldPlay:
      "Built for 1.e4 players at any level who want decisive, principled weapons against every major Sicilian move order.",
  },
  "vs-kings-indian": {
    styleTag: "Space & Central Control",
    corePlan: [
      "Against the King's Indian Defense (1.d4 Nf6 2.c4 g6 3.Nc3 Bg7), White is invited to build an imposing central footprint before Black strikes back with ...e5 or ...c5. Aggressive weapons like the Four Pawns Attack (5.f4) and Samisch Variation (5.f3) cement the center, deny Black's kingside knight active squares, and prepare either an explosive central break or a queenside-castled pawn storm.",
      "In classical setups, White locks the center with d5 and races on the queenside with Ne1-d3-c5 or the sharp Bayonet Attack (9.b4), while the Makogonov (h3) and Fianchetto systems choke Black's counterplay early. Mastering how to time d5, trade dark-squared bishops, and contain ...f5 breaks turns Black's favorite attacking defense into a target.",
    ],
    whoShouldPlay:
      "Ideal for 1.d4 players who want to seize lasting central space and dismantle Black's kingside counterattacks with precision.",
  },
  "vs-french": {
    styleTag: "Chains & Tactical Strikes",
    corePlan: [
      "Challenging the French Defense (1.e4 e6 2.d4 d5) revolves around attacking Black's cramped light-squared bishop and exploiting dark-square holes after Black trades off the e6-f8 diagonal. The Advance Variation (3.e5) locks in lasting central space, while the Milner-Barry Gambit and 6.a3 setups punish Black's queenside slowness. Meanwhile, the Tarrasch (3.Nd2) keeps c3 free to support d4 without allowing the Winawer pin.",
      "Against Black's sharpest lines in the Classical 3.Nc3, White meets 3...Bb4 with the razor-sharp Winawer Poisoned Pawn (7.Qg4) or positional dark-square control, and meets 3...Nf6 with the Burn, Steinitz, or Alekhine-Chatard gambits. Adding the Exchange Monte Carlo (4.c4) or King's Indian Attack completes a versatile anti-French toolkit.",
    ],
    whoShouldPlay:
      "Suited to 1.e4 players seeking both structured positional squeezes and fierce tactical counter-punches against French setups.",
  },
  "vs-slav": {
    styleTag: "Precision & Pressure",
    corePlan: [
      "The Slav Defense (1.d4 d5 2.c4 c6) fortifies d5 without blocking the c8 bishop, demanding accurate move orders from White. In the Classical Mainline (4...dxc4 5.a4), White halts ...b5 immediately and fights for central dominance with e3, Ne5, or the ambitious Slav Gambit (5.e4). Alternatively, the Slow Slav (4.e3) hunts down Black's light-squared bishop with Nh4 to claim the bishop pair.",
      "When Black reinforces with ...e6 into Semi-Slav territory, White chooses between solid positional setups like 5.e3 and the Meran Attack, or enters razor-sharp tactical waters via the Anti-Moscow and Botvinnik 5.Bg5 lines. Knowing the Exchange Slav with Bf4 gives White a dependable way to create queenside pressure cleanly.",
    ],
    whoShouldPlay:
      "Tailored for 1.d4 players looking to crack open Black's toughest queen's pawn defense without falling into passive symmetry.",
  },
  "vs-nimzo-indian": {
    styleTag: "Structural & Dynamic",
    corePlan: [
      "Because 1.d4 Nf6 2.c4 e6 3.Nc3 Bb4 pins the knight and fights directly for e4, White must decide right on move four how to reshape the game. The Rubinstein (4.e3) prioritizes rapid kingside development and dynamic central expansion with e4, whereas the Classical (4.Qc2) preserves a pristine queenside pawn structure at the cost of a queen tempo.",
      "Players who embrace doubled c-pawns for a massive center and two unopposed bishops thrive with the Samisch (4.a3) and 4.f3 systems, aiming to roll over Black with e4 and kingside attacks. Meanwhile, the Kasparov (4.Nf3), Leningrad (4.Bg5), and Romanishin (4.g3) variations test Black's flexibility across every pawn structure.",
    ],
    whoShouldPlay:
      "Designed for ambitious 1.d4 players who want clear strategic blueprints against one of Black's most respected master-level defenses.",
  },
  "vs-scandinavian": {
    styleTag: "Tempo & Open Files",
    corePlan: [
      "When Black plays 1.e4 d5 2.exd5, White immediately gains free development tempos against Black's exposed pieces. Against 2...Qxd5 3.Nc3, Black's queen must spend precious early moves retreating to a5, d6, or d8 while White builds a commanding pawn center with d4, Nf3, Bc4, and Bd2 discovery threats.",
      "Against the Modern 2...Nf6 setup, White answers calmly with 3.d4 or 3.c4, refusing to cling passively to the extra pawn when doing so costs development. Instead, White wins space with c4, refutes unsound gambits like the Icelandic and Portuguese with crisp piece coordination, and transitions smoothly into a superior middlegame.",
    ],
    whoShouldPlay:
      "Perfect for 1.e4 players who want to punish early queen sorties and turn unsound sidelines into effortless central advantages.",
  },
  "vs-pirc": {
    styleTag: "Attack & Space",
    corePlan: [
      "Allowing White an uncontested e4-d4 center in the Pirc and Modern Defenses invites relentless pressure if White knows the sharpest setups. The Austrian Attack (4.f4) grabs maximum space and threatens immediate e5 central breakthroughs or h4 flank storms, while the 150 Attack (Be3, Qd2, f3, O-O-O) lines up a direct battery to trade off Black's g7 defender and checkmate on the h-file.",
      "For players who prefer flexible positional dominance, the Classical (Be2, O-O) and Byrne System (4.Bg5) tie Black down without overextending, while a4 clamps down on ...b5 counterplay. Knowing how to coordinate against both ...c5 and ...e5 breaks ensures White keeps a clear initiative from move one.",
    ],
    whoShouldPlay:
      "Great for 1.e4 players who enjoy building imposing pawn centers and launching crisp, well-coordinated kingside attacks.",
  },
  "vs-london-system": {
    styleTag: "Counterstrike & Pressure",
    corePlan: [
      "Facing the London System (1.d4 d5 2.Bf4 or 2.Nf3) requires disrupting White's autopilot pyramid before White finishes connecting on e3, c3, and Bd3. Striking early with ...c5 followed by ...Qb6 targets the b2 pawn left undefended by White's early dark-squared bishop sortie, forcing White into awkward concessions.",
      "When Black prefers classical structure, meeting Bf4 with ...Bd6 challenges White's best piece immediately, while ...Nh5 hunts it down before White plays h3. Against Jobava setups (Nc3 + Bf4), pinning with ...Bb4 or breaking with ...c5 and ...Qb6 seizes instant queenside counterplay.",
    ],
    whoShouldPlay:
      "Built for Black players tired of passive London squeezes who want clear, forcing ways to equalize and play for a win.",
  },
  "vs-italian-game": {
    styleTag: "Active & Tactical",
    corePlan: [
      "Playing against the Italian Game (1.e4 e5 2.Nf3 Nc6 3.Bc4) gives Black rich tactical and positional counterplay depending on move three. Answering 3...Nf6 enters the Two Knights Defense, where 4.Ng5 is met sharply by 4...d5 5.exd5 Na5! (Polerio), sacrificing a pawn for huge dark-square control and open diagonals, or by the wild Traxler Counterattack (4...Bc5).",
      "Against quieter Italian setups like 3...Bc5 (Giuoco Piano and Giuoco Pianissimo), Black neutralizes c3 and d4 with ...Bb4+ followed by a timely ...d5 central break, tucks the bishop safely onto a7 via ...a6, and neutralizes the Evans Gambit cleanly with ...Ba5 or ...Be7.",
    ],
    whoShouldPlay:
      "Ideal for 1...e5 defenders who love seizing open files, countering early f7 attacks, and outplaying Italian setups dynamically.",
  },
  "vs-queens-gambit": {
    styleTag: "Classical & Dynamic",
    corePlan: [
      "Against the Queen's Gambit (1.d4 d5 2.c4), Black chooses between classical solidity and sharp imbalance. In the Queen's Gambit Declined (2...e6), Black neutralizes White's Bg5 pin with ...Be7, ...Nbd7, and ...c6, then frees the c8 bishop via Capablanca's freeing maneuver, Tartakower's ...b6, or Lasker's ...Ne4.",
      "Players who crave open diagonals can accept cleanly with 2...dxc4 (QGA) followed by ...c5 and ...a6-...b5, challenge the center dynamically with the Ragozin (...Bb4) or Tarrasch (...c5), or spring tactical chaos with the Albin Countergambit (2...e5).",
    ],
    whoShouldPlay:
      "Tailored for solid 1...d5 players who want mastery over both classical QGD structures and sharp counterattacking systems.",
  },
  "vs-ruy-lopez": {
    styleTag: "Resilient & Counterattacking",
    corePlan: [
      "Countering the Ruy Lopez (1.e4 e5 2.Nf3 Nc6 3.Bb5) demands clear structural choices. The Berlin Defense (3...Nf6) trades queens early after 4.O-O Nxe4 5.d4 Nd6 to enter an ultra-resilient endgame backed by the bishop pair, while answering 4.d3 actively with ...Bc5.",
      "In Morphy setups (3...a6 4.Ba4 Nf6), Black fights for central space with ...b5 and either unleashes the tactical Marshall Attack (8...d5), opens the center via the Open Spanish (5...Nxe4), or steers into immediate flank sharpness with the Schliemann Gambit (3...f5) and Arkhangelsk (...Bb7 + ...Bc5).",
    ],
    whoShouldPlay:
      "Essential for 1...e5 specialists seeking rock-solid endgame security alongside sharp counter-gambits against Spanish torture.",
  },
  "vs-vienna-gambit": {
    styleTag: "Central Refutation",
    corePlan: [
      "When White launches the Vienna Gambit (1.e4 e5 2.Nc3 Nf6 3.f4), Black's sharpest and most principled answer is not passive pawn grabbing, but an immediate central strike: 3...d5! Capturing 4.fxe5 allows 4...Nxe4, planting a dominant knight in the center while threatening ...Qh4+ or ...Bb4 pins.",
      "Against quieter Vienna lines like 3.Bc4, Black exploits the classic center-fork trick (3...Nxe4) into crisp piece coordination or steers into balanced Falkbeer 2...Nc6 setups. Knowing how to punish premature e5 advances with ...Qe7 keeps Black completely comfortable from move three.",
    ],
    whoShouldPlay:
      "Great for club players who face aggressive 2.Nc3 opponents regularly and want concrete, principled refutations.",
  },
  "vs-scotch-game": {
    styleTag: "Direct & Equalizing",
    corePlan: [
      "Because the Scotch Game (1.e4 e5 2.Nf3 Nc6 3.d4 exd4 4.Nxd4) opens the center early, Black must seize active piece targets right away. The Classical 4...Bc5 5.Be3 Qf6 puts instant battery pressure on d4, forcing White into c3 while Black catches up smoothly with ...Nge7 and ...Ne5.",
      "Alternatively, 4...Nf6 invites 5.Nxc6 bxc6 6.e5 Qe7 7.Qe2 Nd5, where Black counters White's space edge with ...Ba6 or ...Nb6 and fast queenside play. Against the Scotch Gambit (4.Bc4) and Goring Gambit (4.c3), sharp ...d5 and ...Bb4+ counterstrikes equalize immediately.",
    ],
    whoShouldPlay:
      "Suited to 1...e5 defenders who want clear, energetic answers that turn White's open-center ambitions against them.",
  },
  "vs-english-opening": {
    styleTag: "Flexible & Asymmetric",
    corePlan: [
      "Against the English Opening (1.c4), Black enjoys tremendous flexibility across completely different pawn structures. Answering 1...e5 sets up a Reversed Sicilian where Black attacks on the kingside with ...Nc6, ...f5, or launches a central ...d5 break against White's g3 fianchetto.",
      "For symmetrical battles, 1...c5 leads into reliable fianchetto systems or the ultra-resilient Hedgehog (...b6, ...e6, ...Bb7), while 1...Nf6 opens doors to Anglo-Indian setups featuring ...d5 counterstrikes, King's Indian fianchettos, or Grunfeld exchanges.",
    ],
    whoShouldPlay:
      "Perfect for versatile Black players who want structured plans against flank 1.c4 move orders without memorizing bloated theory.",
  },
  "vs-catalan-opening": {
    styleTag: "Diagonal & Positional",
    corePlan: [
      "Neutralizing the Catalan Opening (1.d4 Nf6 2.c4 e6 3.g3 d5 4.Bg2) centers on blunting White's powerful g2 bishop. In the Open Catalan (4...dxc4), Black either returns the pawn cleanly via ...Be7 and ...c5 for rapid development or clamps onto c4 with ...a6, ...b5, and ...Nd5 blockade tactics.",
      "In the Closed Catalan (4...Be7), Black builds an unbreakable dark-square wall with ...c6, ...Nbd7, or mirrors White's fianchetto directly with ...b6 and ...Bb7. Mixing in ...Bb4+ checks or early ...c5 breaks ensures White never enjoys a free ride down the long diagonal.",
    ],
    whoShouldPlay:
      "Ideal for 1...d5 and Nimzo/QGD players looking to disarm one of White's toughest modern positional weapons.",
  },
  "kings-gambit": {
    styleTag: "Romantic & Tactical",
    corePlan: [
      "The King's Gambit (1.e4 e5 2.f4) throws open the kingside immediately in pursuit of rapid central control and open f-file attacks. After 2...exf4 3.Nf3, White prevents ...Qh4+ checks and prepares to build a sweeping d4-e4 pawn center while targeting Black's exposed f7 pawn.",
      "Against stubborn 3...g5 defenses, White either undermines the pawn chain directly with 4.h4 and leaps into e5 (Kieseritzky) or launches wild piece sacrifices like the Muzio and Allgaier Gambits. Against the Falkbeer (2...d5) or Classical (2...Bc5), White stays flexible, develops swiftly, and converts open central lines into direct threats.",
    ],
    whoShouldPlay:
      "Built for fearless tactical players who thrive on open f-files, creative sacrifices, and relentless attacking pressure.",
  },
  "reti-opening": {
    styleTag: "Hypermodern & Flexible",
    corePlan: [
      "The Réti Opening (1.Nf3 d5 2.c4) attacks Black's center immediately from the flanks without committing White's central pawns early. If Black pushes forward with 2...d4, White undermines the advanced pawn chain with e3 or b4 (Reversed Blumenfeld), while 2...dxc4 lets White regain the pawn comfortably with e3 and Bxc4 or Na3.",
      "When Black defends passively with ...c6 or ...e6, White seamlessly pivots into double-fianchetto setups (b3 + g3) or King's Indian Attack structures, keeping every piece aimed harmoniously toward central control before launching decisive e4 or c5 breaks.",
    ],
    whoShouldPlay:
      "Ideal for positional and strategic players who enjoy flexible move orders, asymmetric structures, and hypermodern pressure.",
  },
  "vs-kings-gambit": {
    styleTag: "Principled Counterplay",
    corePlan: [
      "Defending against the King's Gambit (1.e4 e5 2.f4) rewards calm accuracy over reckless pawn-grabbing. Following Bobby Fischer's blueprint (2...exf4 3.Nf3 d6) safeguards e5 and prepares ...g5 cleanly without walking into Muzio or Kieseritzky traps.",
      "Players who prefer immediate counterattack can strike back at once with the Falkbeer Countergambit (2...d5) or the Modern 2...d5 3.exd5 exf4, leaving White's kingside overextended while Black develops effortlessly. Refusing the pawn calmly with 2...Bc5 is another rock-solid choice.",
    ],
    whoShouldPlay:
      "Essential for 1...e5 players who want reliable, concrete antidotes to extinguish White's romantic f4 gambit.",
  },
  "vs-reti-opening": {
    styleTag: "Solid & Anti-Flank",
    corePlan: [
      "Meeting the Réti Opening (1.Nf3) requires claiming central squares smoothly without overextending into White's flank traps. Against 1...d5 2.c4, Black can either seize space with 2...d4 and solidify with ...Nc6 and ...e5, or construct an ultra-solid Slav triangle with 2...c6 and ...Bf5.",
      "Alternatively, Black can capture on c4 and immediately return the pawn via ...c5 for effortless development, or mirror White into Reversed Sicilian and Hedgehog structures where Black controls key central diagonals.",
    ],
    whoShouldPlay:
      "Perfect for practical Black players looking to neutralize tricky 1.Nf3 move orders and achieve comfortable middlegames.",
  },
  "grunfeld-defense": {
    styleTag: "Dynamic & Counterattacking",
    corePlan: [
      "The Grünfeld Defense (1.d4 Nf6 2.c4 g6 3.Nc3 d5) invites White to build a massive pawn center only to attack its foundation immediately. After 4.cxd5 Nxd5 5.e4 Nxc3 6.bxc3 Bg7, Black aims the dark-squared bishop straight down the h8-a1 diagonal and strikes White's center with ...c5 and ...Nc6.",
      "Against quieter setups like the Russian System (Qb3), Fianchetto (g3), or 4.Bf4, Black times ...c5 breaks and queenside ...a6-...b5 counterplay with precision, turning open files and active minor pieces into potent middlegame and endgame pressure.",
    ],
    whoShouldPlay:
      "Tailored for ambitious, dynamic 1...d4 defenders who love asymmetrical structures, open diagonals, and active piece counterplay.",
  },
  "petroff-defense": {
    styleTag: "Symmetric & Sharp",
    corePlan: [
      "The Petroff Defense (1.e4 e5 2.Nf3 Nf6) bypasses White's Ruy Lopez and Italian setups cleanly on move two. In the Classical Mainline (3.Nxe5 d6 4.Nf3 Nxe4 5.d4 d5), Black anchors an unbreakable knight in the center, develops smoothly with ...Be7 or ...Bd6, and equalizes effortlessly.",
      "Against the Modern Attack (3.d4), Black meets 3...Nxe4 cleanly with ...d5 and ...Nd7, while aggressive club players can even mix in the venomous Stafford Gambit (3.Nxe5 Nc6) for rapid open-file attacks against unprepared opponents.",
    ],
    whoShouldPlay:
      "Ideal for disciplined 1...e5 defenders seeking rock-solid theoretical reliability mixed with sharp tactical surprises.",
  },
  "vs-grunfeld": {
    styleTag: "Central Clamp & Space",
    corePlan: [
      "Combating the Grünfeld Defense (1.d4 Nf6 2.c4 g6 3.Nc3 d5) centers on proving White's commanding center is an enduring asset rather than a target. In the Modern Exchange (4.cxd5 Nxd5 5.e4 Nxc3 6.bxc3 Bg7), White shores up d4 with Nf3 + Rb1, Be3 + Rc1, or Bc4 + Ne2, or charges down the kingside with h4-h5.",
      "Sidestepping Exchange theory is equally potent: the Russian System (4.Nf3 Bg7 5.Qb3) pressures d5 immediately, while the Fianchetto (g3 + Bg2), 4.Bf4, and Anti-Grünfeld 3.f3 systems restrict Black's counterplay before it begins.",
    ],
    whoShouldPlay:
      "Built for 1.d4 players who want commanding central pawn fronts and crisp plans against Black's hypermodern counterattacks.",
  },
  "vs-petroff": {
    styleTag: "Initiative & Refutation",
    corePlan: [
      "Cracking the notoriously solid Petroff Defense (1.e4 e5 2.Nf3 Nf6) requires concrete pressure before Black simplifies completely. The Modern Attack (3.d4) immediately opens the center for active bishop play against d5, while the Nimzowitsch 5.Nc3 setup castles queenside for an opposite-wing attack.",
      "In the Classical Mainline, timely c4 strikes undermine Black's d5 anchor, while knowing clean, calm setups like d3 + c3 or h3 completely refutes the Stafford Gambit (3.Nxe5 Nc6) and leaves White up a healthy pawn.",
    ],
    whoShouldPlay:
      "Great for 1.e4 players determined to keep a nagging initiative against Petroff stalwarts and crush dubious sidelines.",
  },
};
