/**
 * Interactive teaching demos for the Learn lessons.
 *
 * Each demo is a position plus a SAN move sequence (replayed with chess.js):
 * the TeachingBoard component steps/auto-plays through it, draws an arrow for
 * the next move, and shows the caption for the current step. Every demo line
 * is machine-verified by `npm run verify` (legal FEN/moves, mate claims true).
 */

export interface DemoArrow {
  from: string;
  to: string;
  /** rgba/hex; defaults to the pin-style red. */
  color?: string;
}

export interface LessonDemo {
  id: string;
  lesson: string;
  /** Insert after the lesson section whose heading contains this substring. */
  afterHeading: string;
  title: string;
  startFen: string;
  moves: string[];
  /** captions[0] = initial position; captions[i+1] = after moves[i]. */
  captions: string[];
  arrowsByStep?: Record<number, DemoArrow[]>;
  highlightsByStep?: Record<number, string[]>;
}

export const START_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
const START = START_FEN;

/** Build a full captions array (intro + one per ply); un-noted plies just show the move. */
function caps(moves: string[], intro: string, notes: Record<number, string> = {}): string[] {
  return [intro, ...moves.map((m, i) => notes[i + 1] ?? m)];
}

export const DEMOS: LessonDemo[] = [
  // ---------------- Fundamentals (02) ----------------
  {
    id: "demo-fund-pieces",
    lesson: "fundamentals",
    afterHeading: "How the pieces move",
    title: "Pieces in action: develop and castle",
    startFen: START,
    moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "O-O"],
    captions: [
      "Start position. Every piece begins boxed in except pawns and knights — press Play and watch each piece type move.",
      "Pawn: one square forward (two from its starting square). Pawns capture diagonally, unlike how they move.",
      "Black replies in the centre with ...e5.",
      "Knight: jumps in an L — two squares one way, one perpendicular — over the pawn. The green arrow shows the next move.",
      "Black develops the knight toward the centre.",
      "Bishop: slides any distance diagonally. The e-pawn move opened the f1 bishop's diagonal.",
      "Bishop mirrors along the c5 diagonal.",
      "Castling O-O: the king moves two squares toward the rook and the rook jumps to the square beside the king.",
    ],
  },
  {
    id: "demo-fund-enpassant",
    lesson: "fundamentals",
    afterHeading: "En passant",
    title: "En passant: the pawn that vanishes sideways",
    startFen: "rnbqkbnr/1pp1pppp/p7/3pP3/8/8/PPPP1PPP/RNBQKBNR w KQkq d6 0 3",
    moves: ["exd6"],
    captions: [
      "Black just played ...d7-d5, a two-square advance landing beside your e5 pawn. Your en passant square is d6.",
      "exd6 e.p.: your pawn moves diagonally to the empty d6 square and the pawn beside it is removed. Legal only immediately after the two-square advance.",
    ],
    highlightsByStep: { 0: ["d6"] },
  },
  {
    id: "demo-fund-promotion",
    lesson: "fundamentals",
    afterHeading: "Promotion",
    title: "Promotion: the pawn becomes a new piece",
    startFen: "k7/4P3/8/8/8/8/8/4K3 w - - 0 1",
    moves: ["e8=Q"],
    captions: [
      "A pawn reaching the last rank must promote. Here the e7 pawn is one step away.",
      "e8=Q — the pawn becomes a queen (the strongest choice here). Underpromoting to a knight is occasionally better: it can give check or avoid stalemate.",
    ],
  },
  {
    id: "demo-fund-mate",
    lesson: "fundamentals",
    afterHeading: "Check, checkmate, stalemate",
    title: "Checkmate: check with no way out",
    startFen: "6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1",
    moves: ["Rd8#"],
    captions: [
      "The black king is trapped behind its own pawns on f7, g7 and h7 — it has no luft (escape square).",
      "Rd8# — checkmate: check, and no legal move, block, or capture exists. Contrast stalemate: no legal move but NOT in check is a draw (try the stalemate MCQ in Problems).",
    ],
  },

  // ---------------- Checkmate Patterns (03) ----------------
  {
    id: "demo-mates-ladder",
    lesson: "checkmate-patterns",
    afterHeading: "Basic mates with minimal material",
    title: "Ladder mate: shrink the king's box",
    startFen: "7k/8/8/8/8/8/R7/1R4K1 w - - 0 1",
    moves: ["Ra7", "Kg8", "Rb8#"],
    captions: [
      "King + 2 rooks vs king: each rook cuts off one rank, shrinking the black king's box.",
      "Ra7 — the a7 rook seals the 7th rank. The king must step to g8.",
      "Kg8 — forced upward, squeezed into the corner.",
      "Rb8# — the second rook mates on the back rank. The rooks alternate like a lawnmower/ladder.",
    ],
  },
  {
    id: "demo-mates-backrank",
    lesson: "checkmate-patterns",
    afterHeading: "Named mating patterns",
    title: "Back-rank mate",
    startFen: "6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1",
    moves: ["Rd8#"],
    captions: [
      "Back-rank mate: the king sits on its first rank (8th for Black) behind its own pawns — no luft, no escape.",
      "Rd8#: the rook checks along the rank. Nothing can capture it or block the file.",
    ],
  },
  {
    id: "demo-mates-smothered",
    lesson: "checkmate-patterns",
    afterHeading: "Named mating patterns",
    title: "Smothered mate",
    startFen: "6rk/6pp/8/4N3/8/8/8/K7 w - - 0 1",
    moves: ["Nf7#"],
    captions: [
      "Smothered mate: the king is surrounded by its own rook on g8 and pawns on g7/h7.",
      "Nf7#: a knight check cannot be blocked or captured — and the king's own pieces take every flight square.",
    ],
  },
  {
    id: "demo-mates-arabian",
    lesson: "checkmate-patterns",
    afterHeading: "Named mating patterns",
    title: "Arabian mate",
    startFen: "7k/R7/5N2/8/8/8/8/K7 w - - 0 1",
    moves: ["Rh7#"],
    captions: [
      "Arabian mate: rook + knight cooperate against a cornered king. The knight on f6 covers g8.",
      "Rh7#: the rook mates on h7, protected by the knight, and covers g7 itself.",
    ],
  },

  // ---------------- Tactics (04) ----------------
  {
    id: "demo-tac-fork",
    lesson: "tactics",
    afterHeading: "1.2 Forks",
    title: "Royal fork: knight attacks king and rook",
    startFen: "r3k3/8/8/3N4/8/8/PPP5/4K3 w - - 0 1",
    moves: ["Nc7+"],
    captions: [
      "A fork is one piece attacking two or more enemy pieces at once. Here the knight can hit both the king on e8 and the rook on a8.",
      "Nc7+ — royal fork. Black must answer the check, and White simply takes the rook next move.",
    ],
  },
  {
    id: "demo-tac-pin",
    lesson: "tactics",
    afterHeading: "1.3 Pins",
    title: "Pin: attack the piece that cannot move",
    startFen: "4k3/p7/2n5/1B1P4/8/8/P7/6K1 w - - 0 1",
    moves: ["dxc6"],
    captions: [
      "Absolute pin: the bishop on b5 lines up through the knight on c6 to the king on e8 (red arrow). The knight legally cannot move.",
      "dxc6 — attack the pinned piece with something cheaper (a pawn). The knight is won because it is frozen in place.",
    ],
    arrowsByStep: { 0: [{ from: "b5", to: "e8", color: "rgba(220,38,38,0.9)" }] },
  },
  {
    id: "demo-tac-skewer",
    lesson: "tactics",
    afterHeading: "1.4 Skewers",
    title: "Skewer: king first, queen behind",
    startFen: "3q4/8/8/3k4/8/8/8/R3K3 w - - 0 1",
    moves: ["Rd1+"],
    captions: [
      "A skewer is a pin in reverse: the valuable piece (king, d5) stands IN FRONT of the lesser one (queen, d8) on the same file.",
      "Rd1+: check the king along the d-file (red arrow shows the rook's line through the king to the queen). The king must step aside, then Rxd8 wins the queen.",
    ],
    arrowsByStep: { 1: [{ from: "d1", to: "d8", color: "rgba(220,38,38,0.9)" }] },
  },
  {
    id: "demo-tac-discovered",
    lesson: "tactics",
    afterHeading: "1.5 Discovered attacks",
    title: "Discovered attack: uncover the rook AND capture",
    startFen: "4k3/3q4/8/4N3/8/8/8/4R1K1 w - - 0 1",
    moves: ["Nxd7+"],
    captions: [
      "Discovered attack: the rook on e1 is loaded behind the knight on e5, aimed at the e-file (red arrow). Moving the knight uncovers it.",
      "Nxd7+: the knight captures the queen AND uncovers check from the rook. Black must answer the check, so the queen is lost.",
    ],
    arrowsByStep: { 0: [{ from: "e1", to: "e5", color: "rgba(220,38,38,0.9)" }] },
  },

  // ---------------- Openings (05) ----------------
  {
    id: "demo-open-italian",
    lesson: "openings",
    afterHeading: "Italian Game",
    title: "Italian Game: development and the d4 break",
    startFen: START,
    moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "c3", "Nf6", "d4", "exd4", "cxd4", "Bb4+"],
    captions: [
      "Italian Game (Giuoco Piano) from the catalogue: fast development, pressure on f7, then the central d4 break. Press Play.",
      "1.e4 — fight for the centre.",
      "1...e5 — Black mirrors in the centre.",
      "2.Nf3 — develop, attacking e5.",
      "2...Nc6 — develop and defend e5.",
      "3.Bc4 — bishop eyes f7, the classic weak point.",
      "3...Bc5 — Black plays the same idea (hence 'quiet game').",
      "4.c3 — slow build-up: support the coming d4 break.",
      "4...Nf6 — develop with tempo against e4.",
      "5.d4 — the central pawn break the setup aims for.",
      "5...exd4 — Black captures in the centre.",
      "6.cxd4 — White recaptures, opening the c-file and claiming the centre.",
      "6...Bb4+ — check along the diagonal. The line continues in the lesson catalogue.",
    ],
  },
  {
    id: "demo-open-scholars",
    lesson: "openings",
    afterHeading: "Scholar's Mate",
    title: "Scholar's mate threat: two attackers on f7",
    startFen: START,
    moves: ["e4", "e5", "Qh5", "Nc6", "Bc4", "Nf6"],
    captions: [
      "Scholar's mate idea: queen + bishop both aim at f7 — the square no pawn defends before castling. Press Play to the threat.",
      "1.e4",
      "1...e5",
      "2.Qh5 — queen attacks f7 (and e5). Early queen moves can be chased, but the threat is real.",
      "2...Nc6 — develops, but does NOT defend f7.",
      "3.Bc4 — now TWO attackers on f7 (red arrows).",
      "3...Nf6 — still no defender of f7! White threatens 4.Qxf7#. Correct defences are 3...g6 or 3...Qe7 — see the traps section.",
    ],
    arrowsByStep: {
      6: [
        { from: "c4", to: "f7", color: "rgba(220,38,38,0.9)" },
        { from: "h5", to: "f7", color: "rgba(220,38,38,0.9)" },
      ],
    },
  },
  {
    id: "demo-open-legals",
    lesson: "openings",
    afterHeading: "Legal's Mate",
    title: "Legal's mate trap, move by move",
    startFen: START,
    moves: ["e4", "e5", "Nf3", "d6", "Bc4", "Bg4", "Nc3", "g6", "Nxe5", "Bxd1", "Bxf7+", "Ke7", "Nd5#"],
    captions: [
      "Legal's mate: Black builds a pin (Bg4 against Nf3/Qd1) and wins the queen — but walks into mate. Press Play.",
      "1.e4 — centre pawn.",
      "1...e5 — Black mirrors in the centre.",
      "2.Nf3 — attacks the e5 pawn.",
      "2...d6 — Philidor-style defence of e5.",
      "3.Bc4 — eyes f7, the classic pressure point.",
      "3...Bg4 — the pin: bishop g4 lines through Nf3 to the queen on d1.",
      "4.Nc3 — White just develops... or is something trapped?",
      "4...g6 — Black defends e5 a second time and ignores the pin's danger.",
      "5.Nxe5! — the knight leaves f3, unmasking the bishop's line to the queen... supposedly. Take the queen!",
      "5...Bxd1 — Black grabs the queen. Greedy — and losing.",
      "6.Bxf7+! — bishop sacrifice drags the king out into the open.",
      "6...Ke7 — the king is dragged out into the open, exactly as the trap intends.",
      "7.Nd5# — smothered mate, delivered by the OTHER knight. The lesson: a pin can be a trap if tactics follow.",
    ],
  },

  // ---------------- Middlegame (06) ----------------
  {
    id: "demo-mid-outpost",
    lesson: "middlegame",
    afterHeading: "Piece play",
    title: "Outpost knight on d5",
    startFen: "r2q1rk1/8/8/3N4/2P1P3/8/8/R3K2R w - - 0 1",
    moves: [],
    captions: [
      "Outpost: a knight on d5, on a square no black pawn can attack (there is no pawn on c6/e6 to chase it) and supported by the c4/e4 pawns (red arrows). Preventing such outposts is a core strategic theme.",
    ],
    highlightsByStep: { 0: ["d5"] },
    arrowsByStep: {
      0: [
        { from: "c4", to: "d5", color: "rgba(220,38,38,0.9)" },
        { from: "e4", to: "d5", color: "rgba(220,38,38,0.9)" },
      ],
    },
  },
  {
    id: "demo-mid-chain",
    lesson: "middlegame",
    afterHeading: "Pawn structure",
    title: "Pawn chain: attack the base",
    startFen: "rnbqkbnr/ppp2ppp/4p3/3pP3/8/8/PPPP1PPP/RNBQKBNR w KQkq - 0 3",
    moves: ["c4", "c5"],
    captions: [
      "French Advance pawn chain: White e5+d4 vs Black e6+d5. You attack the BASE of the chain (the rear pawn that supports the front one), never the tip.",
      "c4 — White challenges the black chain from the side, ready to open the position.",
      "c5 — Black hits the base of White's chain: the pawn on c5 attacks d4, the pawn holding up e5.",
    ],
  },
  {
    id: "demo-mid-rook7th",
    lesson: "middlegame",
    afterHeading: "King safety and attack",
    title: "Rook invasion: back rank, then the 7th",
    startFen: "6k1/pp5p/8/8/8/8/3R1PPP/3R2K1 w - - 0 1",
    moves: ["Rd8+", "Kf7", "R1d7+"],
    captions: [
      "Rooks belong on open files — and the 7th rank (from the defender's side) attacks pawns and confines the king. Watch the rook invade.",
      "Rd8+ — check along the back rank. f8/h8 are covered by the rook, so the king flees to f7.",
      "Kf7 — forced out of the corner.",
      "Rd1-d7+ — the second rook lands on the 7th rank: check, and it attacks the a7/b7 pawns along the rank.",
    ],
  },

  // ---------------- Endgames (07) ----------------
  {
    id: "demo-end-krk",
    lesson: "endgames",
    afterHeading: "General principles",
    title: "K+R vs K: shrink the box, then mate",
    startFen: "7k/8/6K1/8/8/8/8/R7 w - - 0 1",
    moves: ["Ra7", "Kg8", "Ra8#"],
    captions: [
      "King + rook mate technique: cut the enemy king off, shrink its box to a single rank, and bring your own king close to cover the escapes. (Maximum mate distance is 16 moves, per the tablebase.)",
      "Ra7! — the rook seals the 7th rank: g7 and h7 are covered by rook and king alike, so the black king has only g8.",
      "Kg8 — forced into the one-rank box along the back rank.",
      "Ra8# — check along the 8th rank; your king on g6 covers g7/h7. Mate delivered on the edge, as always.",
    ],
  },
  {
    id: "demo-end-square",
    lesson: "endgames",
    afterHeading: "Rule of the square",
    title: "Rule of the square: too far means too late",
    startFen: "8/4P3/8/8/8/2k5/8/4K3 w - - 0 1",
    moves: ["e8=Q"],
    captions: [
      "Rule of the square: imagine the square whose one side is the pawn's path to promotion (here the highlighted top squares d8-e8-f8 show the promotion zone). The black king on c3 is far outside that square — it cannot arrive in time.",
      "e8=Q — the pawn promotes. Lesson: if the defending king CAN step into the square, it stops the pawn; if not, the pawn queens.",
    ],
    highlightsByStep: { 0: ["d8", "e8", "f8"] },
  },
  {
    id: "demo-end-wrongbishop",
    lesson: "endgames",
    afterHeading: "Minor-piece endings",
    title: "Wrong-coloured bishop: the corner that saves Black",
    startFen: "8/8/PK6/8/8/4B3/8/7k w - - 0 1",
    moves: [],
    captions: [
      "Wrong-coloured bishop: the dark-squared bishop on e3 can NEVER control a8 — White's (light) promotion square, highlighted. If the defending king reaches the a8 corner, White cannot promote and the game is drawn. With a light-squared bishop instead, this same pawn wins.",
    ],
    highlightsByStep: { 0: ["a8"] },
    arrowsByStep: { 0: [{ from: "e3", to: "c5", color: "rgba(220,38,38,0.9)" }] },
  },
  // ---------------- Fundamentals: visual gaps (section 1 board, section 2 movement, section 3 castling, section 4 check, section 7 notation) ----------------
  {
    id: "demo-fund-coords",
    lesson: "fundamentals",
    afterHeading: "The board",
    title: "The board: files, ranks and the queen's colour",
    startFen: START,
    moves: [],
    captions: [
      "Files run a–h left to right (from White's side), ranks 1–8 bottom to top. Highlighted: a1 is a dark square, h1 is light ('white on right'), White's queen starts on d1 — her own colour — and Black's on d8.",
    ],
    highlightsByStep: { 0: ["d1", "d8"] },
    arrowsByStep: { 0: [{ from: "a1", to: "h1", color: "rgba(5,150,105,0.7)" }] },
  },
  {
    id: "demo-fund-knight",
    lesson: "fundamentals",
    afterHeading: "How the pieces move",
    title: "The knight's L: eight squares from d4",
    startFen: "4k3/8/8/8/3N4/8/8/4K3 w - - 0 1",
    moves: [],
    captions: [
      "A knight on d4 attacks exactly the highlighted squares: two in one direction, one perpendicular (the 'L'). It is the only piece that jumps over others — every other piece's path here could be blocked, a knight's cannot.",
    ],
    highlightsByStep: { 0: ["b3", "b5", "c2", "c6", "e2", "e6", "f3", "f5"] },
  },
  {
    id: "demo-fund-sliders",
    lesson: "fundamentals",
    afterHeading: "How the pieces move",
    title: "Sliders stop at the first blocker",
    startFen: "4k3/8/8/4p3/3B4/8/8/4K3 w - - 0 1",
    moves: [],
    captions: [
      "The bishop on d4 slides along diagonals — but the black pawn on e5 (red arrow) blocks the whole north-east diagonal beyond it: sliders stop at the first piece in the way. The other three diagonals (green) are open toward a7, a1 and g1.",
    ],
    highlightsByStep: { 0: ["e5"] },
    arrowsByStep: {
      0: [
        { from: "d4", to: "a7", color: "rgba(5,150,105,0.85)" },
        { from: "d4", to: "a1", color: "rgba(5,150,105,0.85)" },
        { from: "d4", to: "g1", color: "rgba(5,150,105,0.85)" },
        { from: "d4", to: "e5", color: "rgba(220,38,38,0.9)" },
      ],
    },
  },
  {
    id: "demo-fund-pawncap",
    lesson: "fundamentals",
    afterHeading: "How the pieces move",
    title: "Pawns move straight, capture diagonally",
    startFen: "4k3/8/8/3p1p2/4P3/8/8/4K3 w - - 0 1",
    moves: [],
    captions: [
      "The white pawn on e4 moves FORWARD to e5 (green) — but a pawn straight ahead cannot capture: the black pawns on d5/f5 are safe from the front. It captures only diagonally forward, to d5 or f5 (red). Pawns never move backward.",
    ],
    highlightsByStep: { 0: ["d5", "f5"] },
    arrowsByStep: {
      0: [
        { from: "e4", to: "e5", color: "rgba(5,150,105,0.9)" },
        { from: "e4", to: "d5", color: "rgba(220,38,38,0.9)" },
        { from: "e4", to: "f5", color: "rgba(220,38,38,0.9)" },
      ],
    },
  },
  {
    id: "demo-fund-castleillegal",
    lesson: "fundamentals",
    afterHeading: "Castling",
    title: "Why castling can be illegal: through check",
    startFen: "4kr2/8/8/8/8/8/8/4K2R w K - 0 1",
    moves: [],
    captions: [
      "O-O looks legal: king and rook unmoved, squares empty, king NOT in check. But the black rook on f8 covers f1 (highlighted) — the square the king must pass through. Castling through check is illegal, so O-O is off the table here.",
    ],
    highlightsByStep: { 0: ["f1"] },
    arrowsByStep: { 0: [{ from: "f8", to: "f1", color: "rgba(220,38,38,0.9)" }] },
  },
  {
    id: "demo-fund-checkescape",
    lesson: "fundamentals",
    afterHeading: "Check, checkmate, stalemate",
    title: "Out of check: move, block, or capture",
    startFen: "4r1k1/8/8/8/8/3B4/8/4K3 w - - 0 1",
    moves: ["Be2"],
    captions: [
      "The white king is in check from the rook on e8. There are exactly three ways out of check — the two green arrows show move-the-king options; the demo then plays the block.",
      "Be2 — BLOCK: interpose the bishop on the e-file between rook and king. (Capturing the attacker wasn't possible here; when it is, that works too. Against a knight/pawn check, blocking is impossible.)",
    ],
    arrowsByStep: {
      0: [
        { from: "e1", to: "d1", color: "rgba(5,150,105,0.85)" },
        { from: "d3", to: "e2", color: "rgba(5,150,105,0.85)" },
      ],
    },
  },
  {
    id: "demo-fund-fen",
    lesson: "fundamentals",
    afterHeading: "Notation",
    title: "Reading a FEN",
    startFen: "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
    moves: [],
    captions: [
      "This FEN ('r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3') describes the board above: piece placement rank 8 → 1 (digits = empty squares), White to move, both sides retain castling rights (KQkq), no en-passant square, halfmove clock 2, fullmove 3. Every puzzle on this site starts from a FEN like this.",
    ],
  },
  // ---------------- Checkmate Patterns: basic mate + remaining named patterns (section 1–section 3) ----------------
  {
    id: "demo-mates-kq",
    lesson: "checkmate-patterns",
    afterHeading: "Basic mates with minimal material",
    title: "King + queen mate: close the box with your king",
    startFen: "7k/8/6K1/8/8/8/8/3Q4 w - - 0 1",
    moves: ["Qd8#"],
    captions: [
      "K+Q vs K technique: use the queen to shrink the enemy king's box, bring YOUR king close, and always check for stalemate before the final move. Here Kg6 already covers g7/h7.",
      "Qd8# — mate in at most 10 moves (tablebase), here in one: the queen checks along the 8th rank, your king covers every escape square.",
    ],
  },
  {
    id: "demo-mates-anastasia",
    lesson: "checkmate-patterns",
    afterHeading: "Named mating patterns",
    title: "Anastasia's mate",
    startFen: "8/4N1pk/8/8/8/8/K7/R7 w - - 0 1",
    moves: ["Rh1#"],
    captions: [
      "Anastasia's mate: a knight covers the king's escape squares (Ne7 covers g8/g6) while a rook/queen checks along the file — and Black's own pawn on g7 blocks the king.",
      "Rh1# — rook check on the h-file is mate: g8 and g6 are covered by the knight, g7 is occupied by his own pawn.",
    ],
  },
  {
    id: "demo-mates-boden",
    lesson: "checkmate-patterns",
    afterHeading: "Named mating patterns",
    title: "Double-bishop mate",
    startFen: "7k/7p/4BP2/4B3/8/8/8/6K1 w - - 0 1",
    moves: ["f7#"],
    captions: [
      "Two bishops cross-fire: Be5 aims along the e5–h8 diagonal, Be6 covers g8. The black king on h8 is hemmed in by its own pawn on h7.",
      "f7# — the pawn steps forward, uncovering Be5's diagonal check (a discovered mate). g7 is now covered by the bishop, g8 by the second bishop, h7 by his own pawn — two bishops, two diagonals, no luft.",
    ],
  },
  {
    id: "demo-mates-hook",
    lesson: "checkmate-patterns",
    afterHeading: "Named mating patterns",
    title: "Hook mate",
    startFen: "7k/4N2p/6P1/8/8/8/8/K6R w - - 0 1",
    moves: ["Rxh7#"],
    captions: [
      "Hook mate ingredients: the knight on e7 covers g8, the pawn on g6 protects h7 — the square the rook is about to occupy.",
      "Rxh7# — rook captures the pawn on h7, protected by the g6 pawn; the knight covers g8, so the cornered king has nothing.",
    ],
  },
  {
    id: "demo-mates-epaulette",
    lesson: "checkmate-patterns",
    afterHeading: "Named mating patterns",
    title: "Epaulette mate",
    startFen: "3rkr2/8/Q7/8/1B6/8/8/K7 w - - 0 1",
    moves: ["Qe6#"],
    captions: [
      "Epaulette mate: the king on e8 is flanked on both sides by its OWN rooks (d8 and f8) — epaulettes on its shoulders. The queen checks from directly in front (Bb4 also covers the e-file area).",
      "Qe6# — the king cannot capture the queen (too far, and Bb4 guards the diagonal), cannot flee (his own rooks block d8/f8; d7/f7/e7 are covered by the queen), and nothing can block the e-file.",
    ],
  },
  {
    id: "demo-mates-opera",
    lesson: "checkmate-patterns",
    afterHeading: "Named mating patterns",
    title: "Opera mate pattern: rook deflects, queen mates",
    startFen: "r5k1/5ppp/8/B7/7Q/8/8/3R2K1 w - - 0 1",
    moves: ["Rd8+", "Rxd8", "Qxd8#"],
    captions: [
      "Opera mate (from Morphy's famous game): a rook sacrifice on the back rank deflects the defender, and the queen finishes. Ba5 guards d8.",
      "Rd8+! — rook sacrifice on d8, check along the back rank.",
      "Rxd8 — the a8 rook is decoyed onto d8 (the king has no flight: f7/g7/h7 are his own pawns).",
      "Qxd8# — queen recaptures with mate, protected by the bishop on a5.",
    ],
  },
  {
    id: "demo-mates-greekgift",
    lesson: "checkmate-patterns",
    afterHeading: "Mating attack ideas",
    title: "Greek gift sacrifice: Bxh7+",
    startFen: "5rk1/5ppp/8/8/8/B2B1N2/8/3QK3 w - - 0 1",
    moves: ["Bxh7+", "Kxh7", "Ng5+", "Kg8", "Qd3", "Rd8", "Qh7#"],
    captions: [
      "Greek gift ingredients : bishop ready to capture h7, knight ready for g5, queen able to reach the h7/d3 area — and crucially NO black defender (like a knight on f6) covering h7. Press Play.",
      "Bxh7+! — the classic bishop sacrifice on h7.",
      "Kxh7 — king captures the bishop. Taking is natural... and fatal.",
      "Ng5 — knight covers h7 (and f7) for the coming queen mate.",
      "Kg8 — king retreats; h7 is covered by the knight, so he cannot stay.",
      "Qd3 — queen joins the attack on h7 along the diagonal. Threat: Qxh7#.",
      "Rd8 — Black tries to improve defence (e.g. rook to the back rank) — too slow.",
      "Qh7# — queen mates on h7, protected by the knight on g5. The Greek gift works only when its conditions hold — always count attackers/defenders around the king first.",
    ],
  },
  // ---------------- Tactics: every remaining motif (section 1.1, section 2, section 4) ----------------
  {
    id: "demo-tac-hanging",
    lesson: "tactics",
    afterHeading: "1.1 Hanging pieces",
    title: "Hanging piece: take the undefended queen",
    startFen: "4k3/8/8/3q4/8/8/8/3RK3 w - - 0 1",
    moves: ["Rxd5"],
    captions: [
      "Hanging pieces: count attackers vs defenders. The queen on d5 is attacked by Rd1 and defended by nobody.",
      "Rxd5 — free queen. The habit to build: before every move ask 'what is hanging — theirs and mine?'",
    ],
  },
  {
    id: "demo-tac-deflection",
    lesson: "tactics",
    afterHeading: "2.2 Deflection",
    title: "Deflection: queen sacrifice pulls the guard away",
    startFen: "r5k1/5ppp/8/8/8/8/3Q1PPP/3R2K1 w - - 0 1",
    moves: ["Qd8+", "Rxd8", "Rxd8#"],
    captions: [
      "Deflection: force a defender to LEAVE its post. The rook on a8 is the only guard of the back rank's d8 square — so White attacks d8 with a sacrifice.",
      "Qd8+! — queen sacrifice on d8. The rook must capture (king has no flight: f7/g7/h7 are his own pawns).",
      "Rxd8 — rook recaptures, deflected to d8 and now pinned to the back rank's defence alone.",
      "Rxd8# — second rook recaptures with mate: nothing else guards d8, and the king is boxed in by his own pawns.",
    ],
  },
  {
    id: "demo-tac-decoy",
    lesson: "tactics",
    afterHeading: "2.3 Decoy",
    title: "Decoy: queen sacrifice lures the rook to smother its own king",
    startFen: "5rk1/6pp/8/6N1/4Q3/8/8/6K1 w - - 0 1",
    moves: ["Qd5+", "Kh8", "Nf7+", "Kg8", "Nh6+", "Kh8", "Qg8+", "Rxg8", "Nf7#"],
    captions: [
      "Decoy/attraction (Philidor's legacy): lure a defender onto a square where it becomes a liability. First the checks drive the king into the corner — then the decoy sacrifice.",
      "Qd5+! — queen check drives the king toward h8.",
      "Kh8 — king in the corner. The knight checks begin.",
      "Nf7+! — knight check. Alone it only shuffles the king (next move).",
      "Kg8 — king escapes back to g8. A decoy is needed to finish him.",
      "Nh6+! — knight checks again from h6.",
      "Kh8 — forced back to h8 (f8 is his own rook, f7 covered by Qd5).",
      "Qg8+!! — THE DECOY: queen offers herself on g8, luring the rook onto the king's escape square.",
      "Rxg8 — rook captures the queen and lands on g8 — now smothering its own king.",
      "Nf7# — smothered mate (Philidor's legacy). The decoy didn't win material; it placed the defender where it does the mating side's job.",
    ],
  },
  {
    id: "demo-tac-overload",
    lesson: "tactics",
    afterHeading: "2.4 Overloading",
    title: "Overloaded defender: one rook, two jobs",
    startFen: "3rr1k1/5ppp/8/8/8/8/3Q1PPP/3R2K1 w - - 0 1",
    moves: ["Qxd8", "Rxd8", "Rxd8#"],
    captions: [
      "Overloading: the rook on e8 must guard BOTH d8 and the back rank. Give it two jobs at once and it fails one of them.",
      "Qxd8! — queen captures the rook on d8, forcing the e8 rook to choose.",
      "Rxd8 — it recaptures on d8... abandoning the back rank.",
      "Rxd8# — mate. (If Black declines 1...Rxd8, White simply wins a rook with Qxe8+.)",
    ],
  },
  {
    id: "demo-tac-interference",
    lesson: "tactics",
    afterHeading: "2.5 Interference",
    title: "Interference: cut the bishop's diagonal",
    startFen: "3q3k/8/1b6/8/2N5/8/4PPPP/4K3 w - - 0 1",
    moves: ["Ne3"],
    captions: [
      "Interference: Bb6 aims along the diagonal b6–c5–d4–e3–f2 at the f2 pawn (red arrow). Two black pieces cooperate through that line.",
      "Ne3! — the knight interposes on e3, physically cutting the bishop's diagonal. Break the connection and the f2 pawn is defended by the king alone.",
    ],
    arrowsByStep: { 0: [{ from: "b6", to: "f2", color: "rgba(220,38,38,0.9)" }] },
  },
  {
    id: "demo-tac-xray",
    lesson: "tactics",
    afterHeading: "2.6 X-ray",
    title: "X-ray: the rook sees through its own queen",
    startFen: "4r2k/8/5p2/4Q3/8/8/8/4R1K1 w - - 0 1",
    moves: [],
    captions: [
      "X-ray: Re1 'sees through' the white queen on e5 (red arrow) — it defends e5 (the square pawn f6 attacks) AND eyes the rook on e8 behind the queen. If the queen moves or is exchanged, the rook's line opens instantly. A rook behind a queen is a classic x-ray battery.",
    ],
    highlightsByStep: { 0: ["e5"] },
    arrowsByStep: { 0: [{ from: "e1", to: "e8", color: "rgba(220,38,38,0.9)" }] },
  },
  {
    id: "demo-tac-clearance",
    lesson: "tactics",
    afterHeading: "2.7 Clearance",
    title: "Clearance: vacate the g-file for the queen",
    startFen: "7k/6Rp/8/4B3/8/8/8/6QK w - - 0 1",
    moves: ["Rxh7+", "Kxh7", "Qg7#"],
    captions: [
      "Clearance: move/sacrifice a piece to vacate a square or LINE another piece needs. Here White's own rook on g7 blocks the queen's g-file — and h7 is the escape hatch.",
      "Rxh7+! — rook captures on h7 and vacates the g-file entirely.",
      "Kxh7 — king recaptures (Kg8 is covered by Qg1's file).",
      "Qg7# — now the g-file is clear: queen mates on g7, guarded by Be5. The rook's whole job was to disappear.",
    ],
  },
  {
    id: "demo-tac-zwischenzug",
    lesson: "tactics",
    afterHeading: "2.8 Zwischenzug",
    title: "Zwischenzug: check first, recapture later (Legal's game)",
    startFen: "rn1qkbnr/ppp2p1p/3p2p1/4N3/2B1P3/2N5/PPPP1PPP/R1BbK2R w KQkq - 0 6",
    moves: ["Bxf7+", "Ke7", "Nd5#"],
    captions: [
      "White's queen was just taken (Bxd1). The 'expected' move is to recapture with Bxd1 — instead, White inserts a stronger forcing move first: a zwischenzug (in-between move).",
      "Bxf7+! — in-between bishop sacrifice with check, dragging the king to e7. Recapturing the bishop can wait — the mate comes first.",
      "Ke7 — king forced into the open (the trap line).",
      "Nd5# — mate. Lesson: when a capture is 'obligatory', always ask whether a check or bigger threat can be inserted BEFORE it.",
    ],
  },
  {
    id: "demo-tac-trapped",
    lesson: "tactics",
    afterHeading: "2.9 Trapped piece",
    title: "Trapped knight: every escape square covered",
    startFen: "2b1k3/1p1p4/2p5/N2p4/p7/8/8/4K3 b - - 0 1",
    moves: ["b6"],
    captions: [
      "Trapped piece: the knight on a5 is attacked by ...b6 next — and look at its escapes: b7 is covered by the bishop on c8, c6 is occupied by a pawn defended by the d7 pawn, c4 by the d5 pawn, b3 by the a4 pawn. The knight has nowhere safe to go.",
      "b6 — the pawn advances and attacks the knight. It will be captured whichever way it runs: it was trapped before it was attacked.",
    ],
    highlightsByStep: { 0: ["a5", "b3", "b7", "c4", "c6"] },
  },
  {
    id: "demo-tac-desperado",
    lesson: "tactics",
    afterHeading: "2.10 Desperado",
    title: "Desperado: if it's lost anyway, take something with you",
    startFen: "4k3/1p6/pp6/1p6/1p6/1p6/1p6/R3K3 w - - 0 1",
    moves: ["Rxa6", "bxa6"],
    captions: [
      "Desperado: the rook on a1 is trapped by the b-pawns (b2 attacks a1/b3 attacks a2, b4 covers a3... its escape squares shrink fast) and about to be lost for nothing. If a piece is doomed, it should capture as much as possible first.",
      "Rxa6! — desperado rook captures the far pawn on a6 before dying.",
      "bxa6 — pawn recaptures (defended by b7). White lost the rook but won a pawn in exchange — far better than losing it for free.",
    ],
    highlightsByStep: { 0: ["a1", "a6"] },
  },
  {
    id: "demo-tac-quiet",
    lesson: "tactics",
    afterHeading: "2.11 Quiet",
    title: "Quiet move: the rook lift Ra3–h3",
    startFen: "6k1/p4ppp/8/7Q/8/8/2B2PPP/R5K1 w - - 0 1",
    moves: ["Ra3", "a6", "Rh3"],
    captions: [
      "Quiet move: a non-forcing move (no check, no capture) that creates an unstoppable threat — here a rook lift toward the kingside attack on h7.",
      "Ra3! — quiet rook lift begins: rook heads for h3 to join the attack on the h7 pawn.",
      "a6 — Black makes a waiting move on the queenside (no check to answer — that's the point).",
      "Rh3 — rook arrives on the h-file behind Qh5, both batteries aimed at h7 (Bc2 also eyes h7). The quiet moves set the whole threat up.",
    ],
  },
  {
    id: "demo-tac-underpromo",
    lesson: "tactics",
    afterHeading: "4.1 Promotion tactics",
    title: "Underpromotion: promote to a knight, with check",
    startFen: "7r/5kP1/8/8/8/8/8/K7 w - - 0 1",
    moves: ["gxh8=N+"],
    captions: [
      "Promotion tactics: the g7 pawn can capture the rook and promote. Promotion piece choice matters — underpromoting is not just a curiosity.",
      "gxh8=N+! — capture the rook AND underpromote to a knight, giving check (a knight on h8 attacks f7, where the black king stands). Sometimes the knight is the only promotion that gives check or avoids stalemate — always compare all four choices.",
    ],
  },
  {
    id: "demo-tac-perpetual",
    lesson: "tactics",
    afterHeading: "4.2 Perpetual check",
    title: "Perpetual check: checking forever is a draw",
    startFen: "4k3/8/8/8/8/8/8/Q5K1 w - - 0 1",
    moves: ["Qa8+", "Ke7", "Qe4+", "Kd8", "Qa8+"],
    captions: [
      "Perpetual check: the losing side repeats checks the king cannot escape — the game is drawn by repetition. Watch the queen shuttle between a8 and e4.",
      "Qa8+! — check along the back rank.",
      "Ke7 — king steps toward the queen's second checking square.",
      "Qe4+! — diagonal check down the e-file.",
      "Kd8 — king returns to d8, the only shelter from both checks.",
      "Qa8+ — the cycle repeats… Qa8+/Qe4+ forever: perpetual check, drawn game. (The position is already 3-fold repeated after this move.)",
    ],
  },
  {
    id: "demo-tac-stalemate",
    lesson: "tactics",
    afterHeading: "4.3 Stalemate tricks",
    title: "Stalemate: no move, no check, saved draw",
    startFen: "7k/5Q2/6K1/8/8/8/8/8 b - - 0 1",
    moves: [],
    captions: [
      "Stalemate tricks save lost games: here Black (to move) is NOT in check — but g8, g7 and h7 are all covered by Qf7 and Kg6, and his own... the king simply has no legal move. Not checkmate — a DRAW. Losing sides aim for exactly this picture (often by sacrificing their last piece so stalemate follows).",
    ],
    highlightsByStep: { 0: ["h8", "g8", "g7", "h7"] },
  },
  {
    id: "demo-tac-zugzwang",
    lesson: "tactics",
    afterHeading: "4.5 Zugzwang",
    title: "Zugzwang skeleton: blocked pawns, frozen kings",
    startFen: "8/2k5/2p5/2KP4/8/8/8/8 w - - 0 1",
    moves: [],
    captions: [
      "Zugzwang skeleton: the pawns on c5/c6 are blocked — no pawn moves exist for either side. Only the kings can move, and every king move gives ground or loses the opposition. Whoever is forced to move first is worse off: that is zugzwang — any move makes your position worse.",
    ],
    highlightsByStep: { 0: ["c5", "c6"] },
    arrowsByStep: {
      0: [
        { from: "d5", to: "c5", color: "rgba(220,38,38,0.6)" },
        { from: "c7", to: "c6", color: "rgba(220,38,38,0.6)" },
      ],
    },
  },
  // ---------------- Openings: the classic traps of section 5 ----------------
  {
    id: "demo-open-fools",
    lesson: "openings",
    afterHeading: "Fool's Mate",
    title: "Fool's mate: the shortest possible game",
    startFen: START,
    moves: ["f3", "e5", "g4", "Qh4#"],
    captions: caps(["f3", "e5", "g4", "Qh4#"], "Fool's mate — mate in 2, the shortest possible game. Watch the f- and g-pawn moves open the h4-e1 diagonal.", {
      1: "1.f3 — weakens e1's diagonal defenders... and wastes a tempo.",
      3: "2.g4 — opens the h4-e1 diagonal completely.",
      4: "2...Qh4# — checkmate. Lesson : never open the king's diagonal with f- and g-pawn moves.",
    }),
  },
  {
    id: "demo-open-blackburne",
    lesson: "openings",
    afterHeading: "Blackburne",
    title: "Blackburne Shilling Gambit trap",
    startFen: START,
    moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Nd4", "Nxe5", "Qg5", "Nxf7", "Qxg2", "Rf1", "Qxe4+", "Be2", "Nf3#"],
    captions: caps(["e4", "e5", "Nf3", "Nc6", "Bc4", "Nd4", "Nxe5", "Qg5", "Nxf7", "Qxg2", "Rf1", "Qxe4+", "Be2", "Nf3#"], "Blackburne Shilling Gambit: the greedy pawn grab walks into a forced mate. Press Play.", {
      6: "3...Nd4?! — knight attacks f3, eyeing a smothered-style mate pattern.",
      9: "5.Nxf7? — greedy! (5.Bxf7+ was safe.)",
      10: "5...Qxg2 — queen grabs the g2 pawn, eyeing the corner.",
      12: "6...Qxe4+ — check with the queen, driving the king's cover away.",
      14: "7...Nf3# — the knight mates in the corner. Traps punish greed: always check what the natural move allows.",
    }),
  },
  {
    id: "demo-open-petrovtrap",
    lesson: "openings",
    afterHeading: "Petrov trap",
    title: "Petrov trap: Nc6+ wins the queen",
    startFen: START,
    moves: ["e4", "e5", "Nf3", "Nf6", "Nxe5", "Nxe4", "Qe2", "Nf6", "Nc6+"],
    captions: caps(["e4", "e5", "Nf3", "Nf6", "Nxe5", "Nxe4", "Qe2", "Nf6", "Nc6+"], "Petrov trap: Black grabs the e4 pawn with a discovered-check fork waiting. Press Play.", {
      6: "3...Nxe4? — greedy; the pawn was poisoned.",
      7: "4.Qe2! — attacks the knight AND loads the e-file behind it.",
      8: "4...Nf6?? — knight retreats, but now...",
      9: "5.Nc6+! — discovered check from Qe2, and the knight attacks the queen on d8. Black must answer check — the queen falls.",
    }),
  },
  {
    id: "demo-open-lasker",
    lesson: "openings",
    afterHeading: "Lasker Trap",
    title: "Lasker trap: underpromotion wins a piece",
    startFen: START,
    moves: ["d4", "d5", "c4", "e5", "dxe5", "d4", "e3", "Bb4+", "Bd2", "dxe3", "Bxb4", "exf2+", "Ke2", "fxg1=N+"],
    captions: caps(["d4", "d5", "c4", "e5", "dxe5", "d4", "e3", "Bb4+", "Bd2", "dxe3", "Bxb4", "exf2+", "Ke2", "fxg1=N+"], "Lasker trap (Albin Counter-Gambit): the pawn marches to g1 — and underpromotes to a KNIGHT with check. Press Play.", {
      10: "5...dxe3 — the passed pawn pushes on (6.Bxb4 exf2+ is coming).",
      12: "6...exf2+ — pawn reaches f2 with check.",
      14: "7...fxg1=N+! — underpromotion to a knight WITH check wins the rook and leaves Black clearly better (about +5). Knight-promotion forks/checks are a classic endgame weapon.",
    }),
  },
  {
    id: "demo-open-noah",
    lesson: "openings",
    afterHeading: "Noah's Ark Trap",
    title: "Noah's Ark trap: the bishop that never came home",
    startFen: START,
    moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "a6", "Ba4", "d6", "d4", "b5", "Bb3", "Nxd4", "Nxd4", "exd4", "Qxd4", "c5", "Qd5", "Be6", "Qc6+", "Bd7", "Qd5", "c4"],
    captions: caps(["e4", "e5", "Nf3", "Nc6", "Bb5", "a6", "Ba4", "d6", "d4", "b5", "Bb3", "Nxd4", "Nxd4", "exd4", "Qxd4", "c5", "Qd5", "Be6", "Qc6+", "Bd7", "Qd5", "c4"], "Noah's Ark trap: slowly, with pawn moves, Black builds a cage around the bishop on b3. Press Play and watch the net close.", {
      11: "6.Bb3 — bishop retreats to b3. It looks safe... it isn't.",
      16: "9...c5 — the cage is being built: pawns a6, b5, c5 now squeeze the bishop's diagonals.",
      19: "10.Qc6+ — White tries to win a tempo with check, but it only loses time.",
      22: "11...c4! — the trap closes : the bishop on b3 is trapped by its own pawn cage and will be lost.",
    }),
  },
  {
    id: "demo-open-elephant",
    lesson: "openings",
    afterHeading: "Elephant Trap",
    title: "Elephant trap: the poisoned pawn on d5",
    startFen: START,
    moves: ["d4", "d5", "c4", "e6", "Nc3", "Nf6", "Bg5", "Nbd7", "cxd5", "exd5", "Nxd5", "Nxd5", "Bxd8", "Bb4+", "Qd2", "Bxd2+", "Kxd2", "Kxd8"],
    captions: caps(["d4", "d5", "c4", "e6", "Nc3", "Nf6", "Bg5", "Nbd7", "cxd5", "exd5", "Nxd5", "Nxd5", "Bxd8", "Bb4+", "Qd2", "Bxd2+", "Kxd2", "Kxd8"], "Elephant trap (QGD): one greedy pawn grab loses a piece. Press Play.", {
      11: "6.Nxd5? — greedy: knight takes the d5 pawn. It looks free...",
      12: "6...Nxd5 — knight recaptures (the d7 knight was defending from afar).",
      14: "7...Bb4+! — check, and the Bg5 bishop must capture on d8 to stop mate threats...",
      18: "8...Kxd8 — Black ends a piece up for a pawn. Lesson: White's greedy 6.Nxd5? loses a piece — count defenders before grabbing.",
    }),
  },

  // ---------------- Middlegame: remaining must-visual concepts (section 2–section 5) ----------------
  {
    id: "demo-mid-badbishop",
    lesson: "middlegame",
    afterHeading: "Piece play",
    title: "Good bishop vs bad bishop",
    startFen: "4k3/8/8/4P3/2BP1P2/2B5/8/4K3 w - - 0 1",
    moves: [],
    captions: [
      "Good vs bad bishop: the dark-squared bishop on c3 is BAD — White's own pawns on d4/e5/f4 all stand on dark squares and block every diagonal (red arrow into the d4 pawn). The light-squared bishop on c4 is FREE (green arrows). Rule: put your pawns on the opposite colour to your bishop.",
    ],
    highlightsByStep: { 0: ["d4", "e5", "f4"] },
    arrowsByStep: {
      0: [
        { from: "c3", to: "d4", color: "rgba(220,38,38,0.9)" },
        { from: "c4", to: "f7", color: "rgba(5,150,105,0.9)" },
        { from: "c4", to: "a6", color: "rgba(5,150,105,0.9)" },
      ],
    },
  },
  {
    id: "demo-mid-iqp",
    lesson: "middlegame",
    afterHeading: "Pawn structure",
    title: "Isolated queen pawn (IQP) and its blockade",
    startFen: "3qk3/8/8/3p4/3P4/8/8/3R1K2 w - - 0 1",
    moves: [],
    captions: [
      "Isolated queen pawn: the d4 pawn has no friendly pawns on c3/e3 beside it — it can only be defended by pieces (Rd1 supports it). Black's pawn on d5 blockades it (highlighted). The plan: the IQP side plays actively (piece play, kingside attack); the opponent blockades d5, trades pieces, and plays for the endgame.",
    ],
    highlightsByStep: { 0: ["d5", "d4"] },
    arrowsByStep: { 0: [{ from: "d1", to: "d4", color: "rgba(5,150,105,0.9)" }] },
  },
  {
    id: "demo-mid-minority",
    lesson: "middlegame",
    afterHeading: "Pawn structure",
    title: "Carlsbad: the minority attack b4–b5",
    startFen: "rnbqkbnr/pp2pppp/2p1p3/3p4/3P4/4P3/PPP2PPP/RNBQKBNR w KQkq - 0 5",
    moves: ["b4", "a6", "b5", "cxb5"],
    captions: [
      "Carlsbad structure (from the Queen's Gambit Exchange): White's queenside minority (a/b pawns) attacks Black's majority pawn on c6. The plan: minority attack — b2-b4-b5 creates a weakness on c6.",
      "b4! — the minority pawn pair advances.",
      "a6 — Black tries to stop b5 (pawn a6 also attacks b5).",
      "b5! — pawn reaches b5, attacking c6. Black cannot ignore the weakness forming.",
      "cxb5 — pawn captures, opening the c-file and leaving dark-square holes behind — the point of the minority attack (White now plays on the c-file / weak squares).",
    ],
  },
  {
    id: "demo-mid-doubled",
    lesson: "middlegame",
    afterHeading: "Piece play",
    title: "Doubled rooks on an open file",
    startFen: "4k3/p7/8/8/8/8/8/R3K2R w K - 0 1",
    moves: ["Ra2", "Kd8", "Rh3", "Ke7", "Rha3"],
    captions: [
      "Rooks belong on open files — and doubled rooks (same file, one behind the other) attack with combined force. The a-file has no pawns: perfect rook highway. Press Play to stack them.",
      "Ra2 — first rook steps onto the open a-file.",
      "Kd8 — Black shuffles the king, waiting.",
      "Rh3 — the second rook lifts to the third rank, heading across to the a-file.",
      "Ke7 — another waiting king move.",
      "Rha3! — doubled rooks: both rooks now battery the a-file against the a7 pawn (next: Ra6). Doubled rooks on an open/semi-open file is one of the most reliable plans when you have no tactic.",
    ],
  },

  // ---------------- Endgames: opposition, outside pawn, rook behind pawn (section 2–section 3) ----------------
  {
    id: "demo-end-opposition",
    lesson: "endgames",
    afterHeading: "3.2 Opposition",
    title: "Opposition: the square between the kings",
    startFen: "8/8/4k3/8/4K3/4P3/8/8 w - - 0 1",
    moves: [],
    captions: [
      "Direct opposition: the kings face each other with exactly ONE square between them (e5, highlighted). The side NOT to move holds the opposition — here Black holds it, so White must move first and give ground. Holding the opposition lets you force the enemy king back and reach key squares (next section) — in pawn endings, this tempo is often the whole game.",
    ],
    highlightsByStep: { 0: ["e5"] },
  },
  {
    id: "demo-end-outside",
    lesson: "endgames",
    afterHeading: "3.4 Other pawn-ending themes",
    title: "Outside passed pawn: decoy the king away",
    startFen: "8/8/3k4/8/P3P3/8/8/4K3 w - - 0 1",
    moves: ["a5", "Kc5", "e5", "Kb4", "e6", "Kxa5", "e7", "Kb5", "e8=Q"],
    captions: caps(["a5", "Kc4", "e5", "Kb4", "e6", "Kxa5", "e7", "Kb5", "e8=Q"], "Outside passed pawn: create a passed pawn far from the action to decoy the enemy king away from the real passed pawn. Press Play.", {
      1: "a5! — the outside passed pawn advances, dragging the black king toward the queenside.",
      6: "Kxa5 — king captures the decoy... while the real pawn marches on the other wing.",
      9: "e8=Q — the e-pawn promotes. One king cannot stop pawns on opposite wings: that is the whole point of the outside passer.",
    }),
  },
  {
    id: "demo-end-rookbehind",
    lesson: "endgames",
    afterHeading: "General principles",
    title: "Rook behind the passed pawn (Tarrasch's rule)",
    startFen: "4r3/8/4k3/8/4P3/8/8/4R1K1 w - - 0 1",
    moves: ["e5", "Kd7", "e6", "Kd8"],
    captions: [
      "Tarrasch's rule: rooks belong BEHIND passed pawns — yours or the opponent's. The rook behind its pawn supports every advance and can swing behind... Press Play.",
      "e5 — pawn advances; Re1 stays behind it, supporting e5 and every square beyond.",
      "Kd7 — black king tries to approach the pawn.",
      "e6! — pawn advances again; the rook on e1 still supports it along the file (the king cannot capture). Behind = active forever, whatever happens.",
      "Kd8 — king driven off. The rook-behind-pawn principle keeps full activity no matter how far the pawn goes.",
    ],
  },
  // ---------------- Checkmate Patterns: true Boden + Scholar/Fool (section 2 table) ----------------
  {
    id: "demo-mates-boden-true",
    lesson: "checkmate-patterns",
    afterHeading: "Named mating patterns",
    title: "Boden's mate: two bishops cross-fire on c8",
    startFen: "2k5/2ppB3/2P1B3/8/8/8/8/KR6 w - - 0 1",
    moves: ["Bxd7#"],
    captions: [
      "Boden's mate (named patterns table): two bishops cross-fire along two diagonals while the king on c8 is hemmed in by its OWN pawn on c7. Be7 covers the d8 escape square, Rb1 covers the b-file escapes (b7/b8), and the pawn on c6 defends d7.",
      "Bxd7# — bishop captures the d7 pawn with check: Kxd7 is illegal (c6 pawn guards d7), d8 is covered by Be7, b7/b8 by Rb1, and c7 is occupied by Black's own pawn. Cross-fire complete — the classic Boden geometry.",
    ],
  },
  {
    id: "demo-mates-scholars",
    lesson: "checkmate-patterns",
    afterHeading: "Named mating patterns",
    title: "Scholar's mate",
    startFen: START,
    moves: ["e4", "e5", "Qh5", "Nc6", "Bc4", "Nf6", "Qxf7#"],
    captions: caps(["e4", "e5", "Qh5", "Nc6", "Bc4", "Nf6", "Qxf7#"], "Scholar's mate (named patterns table): queen + bishop attack f7 — the weakest square before castling. Press Play.", {
      7: "Qxf7# — mate: the queen is protected by Bc4, and the king on e8 is boxed in by its own pieces. (In the Openings lesson you'll see the defence: ...Nf6 doesn't guard f7 — ...g6 or ...Qe7 do.)",
    }),
  },
  {
    id: "demo-mates-fools",
    lesson: "checkmate-patterns",
    afterHeading: "Named mating patterns",
    title: "Fool's mate: the fastest mate in chess",
    startFen: START,
    moves: ["f3", "e5", "g4", "Qh4#"],
    captions: caps(["f3", "e5", "g4", "Qh4#"], "Fool's mate (named patterns table): the quickest mate possible (Black's queen on h4 after 1.f3 e5 2.g4). Press Play.", {
      4: "Qh4# — mate along the h4-e1 diagonal that the f3/g4 pawn moves fatally weakened. The lesson: never open your king's diagonal without a reason.",
    }),
  },

  // ---------------- Checkmate Patterns section 3: mating attack ideas (all previously text-only) ----------------
  {
    id: "demo-mates-lasker",
    lesson: "checkmate-patterns",
    afterHeading: "Mating attack ideas",
    title: "Lasker's double bishop sacrifice",
    startFen: "5rk1/5ppp/4N3/4B1N1/8/3B4/3Q4/K2R4 w - - 0 1",
    moves: ["Bxh7+", "Kh8", "Bxg7#"],
    captions: [
      "Lasker's double bishop sacrifice: bishops on d3/e5 capture on h7 and g7 (often followed by a rook/queen assault in other positions — here the second capture is mate by force). Both bishops smash the pawn shield around the king. Press Play.",
      "Bxh7+! — first bishop captures on h7 with check. Kxh7 is illegal: Ng5 guards h7.",
      "Kh8 — king retreats to the corner (f8 is his own rook, g8 is covered by Bh7).",
      "Bxg7# — second bishop captures on g7, checkmate: Kxg7 is illegal (Ne6 guards g7), g8 is covered by the h7 bishop, f8 is occupied by his own rook. Two bishops spent, pawn shield gone, king mated in the corner.",
    ],
  },
  {
    id: "demo-mates-philidor",
    lesson: "checkmate-patterns",
    afterHeading: "Mating attack ideas",
    title: "Philidor's legacy: queen sacrifice to smothered mate",
    startFen: "5rk1/6pp/8/6N1/4Q3/8/8/6K1 w - - 0 1",
    moves: ["Qd5+", "Kh8", "Nf7+", "Kg8", "Nh6+", "Kh8", "Qg8+", "Rxg8", "Nf7#"],
    captions: [
      "Philidor's legacy — the full smothered-mate mechanism: queen and knight checks drive the king into the corner, then the queen sacrifice decoys the rook to g8, where it smothers its OWN king. Press Play.",
      "Qd5+! — queen checks along the d5–g8 diagonal, driving the king into the corner.",
      "Kh8 — king forced to h8. Now the knight checks begin.",
      "Nf7+! — knight check (it attacks h8). On its own it achieves little — watch.",
      "Kg8 — king escapes back to g8 (h7/g7 are his own pawns). Knight checks alone just shuffle him back and forth.",
      "Nh6+! — knight checks again from h6.",
      "Kh8 — forced back to h8 (f8 is his own rook; f7 is covered by Qd5).",
      "Qg8+!! — THE sacrifice: the queen offers herself on g8. This is the move that makes the smother possible.",
      "Rxg8 — rook captures the queen... and lands on g8, sealing the king's last escape square with his own piece.",
      "Nf7# — smothered mate at last: king hemmed in by his own rook (g8) and pawns (g7, h7). Without the rook landing on g8, the knight checks would only shuffle the king forever — the sacrifice creates the smother.",
    ],
  },
  {
    id: "demo-mates-rooklift",
    lesson: "checkmate-patterns",
    afterHeading: "Mating attack ideas",
    title: "Rook lift: Ra3–h3 brings the rook to the attack",
    startFen: "5rk1/p4ppp/8/7Q/8/8/8/R5K1 w - - 0 1",
    moves: ["Ra3", "a6", "Rh3", "g6", "Qxh7#"],
    captions: [
      "Rook lift: Ra3–h3 brings a rook across to the kingside attack. Quiet moves (c.f. the Tactics lesson) — no checks, just rerouting the rook to where the king lives. Press Play to the mate.",
      "Ra3! — rook lift begins: from a1 toward h3, aiming at h7.",
      "a6 — Black makes a waiting move; the threat is building quietly.",
      "Rh3! — rook arrives behind Qh5 on the h-file. Threat: Qxh7# — the queen capture on h7 guarded up the h-file by the lifted rook.",
      "g6 — pawn attacks the queen... but it is too late: the mate lands next move anyway.",
      "Qxh7# — queen captures on h7 and mates, protected by the lifted rook on h3. The rook never even needed to capture — its whole job was to guard h7 from h3. That is the rook lift.",
    ],
  },
  {
    id: "demo-mates-pawnstorms",
    lesson: "checkmate-patterns",
    afterHeading: "Mating attack ideas",
    title: "Opposite-side castling: the pawn-storm race",
    startFen: "5rk1/ppp2ppp/8/8/8/8/PPP2PPP/2KR4 w - - 0 1",
    moves: ["f4", "b5", "f5", "b4", "g4", "a6", "g5", "b3", "h4", "bxc2"],
    captions: caps(["f4", "b5", "f5", "b4", "g4", "a6", "g5", "b3", "h4", "bxc2"], "Opposite-side castling pawn storms: White castled queenside (Kc1), Black kingside (Kg8). Each side storms the wing where the enemy king sits — it becomes a race to open lines first. Press Play.", {
      1: "f4! — White's kingside storm begins (f4-f5 next), heading for the king on g8.",
      2: "b5! — Black's queenside storm begins (b5-b4-b3), heading for the king on c1. A race!",
      9: "h4! — White's storm reaches h4; g5 already attacks f6/h6. One more push and the g-file opens.",
      10: "bxc2! — Black's storm lands the blow first in this demo: pawn captures on c2, right beside the white king — the c-file and dark squares around Kc1 are torn open. In opposite-side castling, the side that opens lines first usually wins the race.",
    }),
  },
  {
    id: "demo-mates-attackers",
    lesson: "checkmate-patterns",
    afterHeading: "Mating attack ideas",
    title: "Count attackers vs defenders: open lines decide",
    startFen: "r5k1/5ppp/8/8/8/8/3Q1PPP/3R2K1 w - - 0 1",
    moves: ["Qd8+", "Rxd8", "Rxd8#"],
    captions: [
      "The general rule: open lines + more attackers than defenders around the king = mate. Count on d8: White has TWO attackers batteryed on the open d-file (Qd1 + Rd1); Black has ONE defender (Ra8). 2 vs 1 — White wins the square.",
      "Qd8+! — first attacker offers itself on d8. The sole defender must capture.",
      "Rxd8 — the only defender recaptures... and is now alone against the second attacker.",
      "Rxd8# — second attacker recaptures: 2 attackers beat 1 defender on the decisive square, and the pawn shield (f7/g7/h7) leaves the king nowhere to run. Always count before you sacrifice.",
    ],
  },
];

export function demosForLesson(slug: string): LessonDemo[] {
  return DEMOS.filter((d) => d.lesson === slug);
}
