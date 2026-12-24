/** Roadmap levels & modules — from `01-curriculum-roadmap.md`. */

export interface Module {
  code: string;
  title: string;
  topics: string;
  /** Recommended minimum problems to make the pattern automatic. */
  target?: number;
}

export interface LevelInfo {
  id: string;
  name: string;
  rating: string;
  goal: string;
  modules: Module[];
}

export const LEVELS: LevelInfo[] = [
  {
    id: "L0",
    name: "Absolute beginner",
    rating: "< 600",
    goal: "Rules, simple mates, don't hang pieces",
    modules: [
      { code: "0.1", title: "Board and moves", topics: "Board setup, how each piece moves, captures", target: 20 },
      { code: "0.2", title: "Special rules", topics: "Castling, en passant, promotion", target: 20 },
      { code: "0.3", title: "Check, mate, stalemate", topics: "Recognise each; get out of check", target: 30 },
      { code: "0.4", title: "Piece values", topics: "Trades: is this exchange good?", target: 20 },
      { code: "0.5", title: "Hanging pieces", topics: "Which piece is undefended? Take it; don't leave yours", target: 40 },
      { code: "0.6", title: "Mate in 1", topics: "Back rank, queen mates, rook mates", target: 60 },
      { code: "0.7", title: "Basic notation", topics: "Read and write SAN", target: 15 },
    ],
  },
  {
    id: "L1",
    name: "Beginner",
    rating: "600–1000",
    goal: "Basic tactics, opening principles, basic mates",
    modules: [
      { code: "1.1", title: "Checks, captures, threats", topics: "The CCT habit", target: 50 },
      { code: "1.2", title: "Forks", topics: "Knight, pawn, queen, king forks", target: 60 },
      { code: "1.3", title: "Pins", topics: "Absolute vs relative; exploiting pins", target: 50 },
      { code: "1.4", title: "Skewers", topics: "Rook, bishop, queen", target: 40 },
      { code: "1.5", title: "Mate in 2", topics: "Ladder, queen + king, back rank", target: 60 },
      { code: "1.6", title: "Opening principles and traps", topics: "Scholar's mate defence, Legal's mate, Fool's mate", target: 30 },
      { code: "1.7", title: "Basic endgames", topics: "K+Q vs K, K+R vs K, K+P vs K (rule of the square)", target: 30 },
      { code: "1.8", title: "First repertoire", topics: "One system as White, one reply to 1.e4 / 1.d4", target: 40 },
    ],
  },
  {
    id: "L2",
    name: "Novice",
    rating: "1000–1400",
    goal: "Combined tactics, simple endgames, first repertoire",
    modules: [
      { code: "2.1", title: "Discovered attacks & double check", topics: "Discovered check, discovered attack", target: 50 },
      { code: "2.2", title: "Removing defender / Deflection / Decoy", topics: "", target: 80 },
      { code: "2.3", title: "Overloading, Interference, X-ray", topics: "", target: 60 },
      { code: "2.4", title: "Zwischenzug, Desperado", topics: "In-between moves", target: 40 },
      { code: "2.5", title: "Trapped pieces", topics: "", target: 30 },
      { code: "2.6", title: "Named mating patterns", topics: "Smothered, Arabian, Anastasia, Boden, Hook, Greek gift", target: 80 },
      { code: "2.7", title: "Mate in 3", topics: "", target: 40 },
      { code: "2.8", title: "Pawn endgames", topics: "Opposition, key squares, outside passed pawn", target: 50 },
      { code: "2.9", title: "Basic strategy", topics: "Open files, outposts, weak squares, development lead", target: 40 },
      { code: "2.10", title: "Opening traps and ideas", topics: "", target: 40 },
    ],
  },
  {
    id: "L3",
    name: "Intermediate",
    rating: "1400–1800",
    goal: "Deeper tactics, strategy, rook endgames",
    modules: [
      { code: "3.1", title: "Combination calculation", topics: "3–5 move forcing lines, candidate moves", target: 120 },
      { code: "3.2", title: "Attacking the king", topics: "Greek gift, Lasker's double bishop sacrifice, open-file attacks", target: 80 },
      { code: "3.3", title: "Pawn structures", topics: "Isolated pawn, hanging pawns, Carlsbad, Maroczy, Stonewall", target: 50 },
      { code: "3.4", title: "Good vs bad bishop", topics: "Minor piece trades", target: 40 },
      { code: "3.5", title: "Rook endgames", topics: "Lucena, Philidor, rook behind passed pawn, active rook", target: 60 },
      { code: "3.6", title: "Minor piece endgames", topics: "Same/opposite-colour bishops, N vs B", target: 40 },
      { code: "3.7", title: "Prophylaxis and planning", topics: "", target: 40 },
      { code: "3.8", title: "Repertoire depth", topics: "", target: 80 },
    ],
  },
  {
    id: "L4",
    name: "Advanced",
    rating: "1800–2200",
    goal: "Calculation, positional play, theory",
    modules: [
      { code: "4.1", title: "Deep calculation", topics: "5+ move lines, quiet moves, sacrifices", target: 150 },
      { code: "4.2", title: "Dynamic play", topics: "Initiative, exchange sacrifice, piece activity over material", target: 60 },
      { code: "4.3", title: "Advanced structures", topics: "Imbalances, pawn breaks, hedgehog, Benoni, KID", target: 60 },
      { code: "4.4", title: "Endgame technique", topics: "Zugzwang, triangulation, fortress, Q vs R, R+B vs R", target: 80 },
      { code: "4.5", title: "Theoretical endgames", topics: "Vancura, wrong-coloured bishop, Q vs pawn on the 7th", target: 40 },
      { code: "4.6", title: "Opening theory", topics: "Main lines, novelties, transpositions", target: 100 },
    ],
  },
  {
    id: "L5",
    name: "Expert",
    rating: "2200+",
    goal: "Deep calculation, technique, preparation",
    modules: [
      { code: "5.1", title: "Study-like tactics", topics: "Deep sacrifices, calculation under pressure" },
      { code: "5.2", title: "Complex endgames", topics: "Practical technique in drawn/won positions" },
      { code: "5.3", title: "Opening preparation", topics: "Repertoire building and prep" },
      { code: "5.4", title: "Game analysis", topics: "Annotate your own games; compare with engine" },
    ],
  },
];

/** Mixed training modes from `01-curriculum-roadmap.md` — implemented progressively in v1. */
export const TRAINING_MODES = [
  { name: "Daily puzzle", detail: "One problem a day at your level", href: "/problems?daily=1" },
  { name: "Spaced repetition", detail: "Failed problems return after 1, 3, 7, 21 days", href: "/problems" },
  { name: "Timed set", detail: "10 puzzles in 10 minutes", href: "/problems" },
  { name: "Puzzle Rush", detail: "Progressively harder, 3 strikes", href: "/problems" },
];
