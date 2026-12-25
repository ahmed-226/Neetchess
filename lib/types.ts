/** Problem model — follows `08-problem-schema-and-data-sources.md` exactly. */

export type Level = "L0" | "L1" | "L2" | "L3" | "L4" | "L5";

export type ProblemType =
  | "best_move"
  | "mate_in_n"
  | "multiple_choice"
  | "find_all";

export interface Problem {
  id: string;
  title: string;
  type: ProblemType;
  /** Absent only for text-only multiple choice. */
  fen?: string;
  sideToMove: "white" | "black";
  /** Main line in SAN, alternating solver / opponent. Empty for MCQ & find_all. */
  solution: string[];
  /** Alternative accepted lines (same SAN alternation), e.g. T09's second mate in 2. */
  altSolutions?: string[][];
  /** Lichess puzzle theme tags (see 04-tactics.md section 6). */
  themes: string[];
  phase: "opening" | "middlegame" | "endgame" | "fundamentals";
  level: Level;
  /** Puzzle rating (Lichess scale): L0 <800, L1 800–1200, L2 1200–1600, … */
  rating: number;
  /** Short goal shown to the solver, e.g. "Mate in 1", "Win material". */
  goal: string;
  hint: string[];
  explanation: string;
  /** Lesson slugs (`lib/lessons.ts`) that teach this problem. */
  prerequisites?: string[];
  /** multiple_choice only. */
  prompt?: string;
  choices?: string[];
  correctChoice?: number;
  /** find_all only: the squares that must be selected (any order). */
  findAllSquares?: string[];
  source: "original" | "lichess-puzzle-db" | "sample-bank";
  license: "CC0" | "original";
}
