/** Lesson pages are rendered from the core-content `.md` files in `content/`. */

export interface Lesson {
  slug: string;
  title: string;
  /** Path relative to the repo root, rendered verbatim at build time. */
  file: string;
  pillar: string;
  levels: string;
  description: string;
}

export const LESSONS: Lesson[] = [
  {
    slug: "fundamentals",
    title: "Rules & Fundamentals",
    file: "content/02-fundamentals.md",
    pillar: "Rules and Fundamentals",
    levels: "L0",
    description:
      "Board, pieces, castling, en passant, promotion, draws, notation, piece values and good thinking habits.",
  },
  {
    slug: "checkmate-patterns",
    title: "Checkmate Patterns",
    file: "content/03-checkmate-patterns.md",
    pillar: "Checkmate Patterns",
    levels: "L1–L2",
    description:
      "Basic mates with minimal material, plus every named mating pattern: back-rank, smothered, Arabian, Anastasia and more.",
  },
  {
    slug: "tactics",
    title: "Tactics",
    file: "content/04-tactics.md",
    pillar: "Tactics",
    levels: "L0–L5",
    description:
      "The core pillar: forks, pins, skewers, discovered attacks, deflection, overloading and every other motif — definition, how to spot it, and the Lichess tag.",
  },
  {
    slug: "openings",
    title: "Openings",
    file: "content/05-openings.md",
    pillar: "Openings",
    levels: "L0–L4",
    description:
      "Opening principles, ECO classification, a validated line catalogue (Italian to Najdorf) and the classic traps.",
  },
  {
    slug: "middlegame",
    title: "Middlegame Strategy",
    file: "content/06-middlegame-strategy.md",
    pillar: "Middlegame Strategy",
    levels: "L2+",
    description:
      "Evaluating a position, pawn structures (IQP, Carlsbad, Maroczy…), piece play, king safety and planning.",
  },
  {
    slug: "endgames",
    title: "Endgames",
    file: "content/07-endgames.md",
    pillar: "Endgames",
    levels: "L1–L5",
    description:
      "Opposition, key squares, rook endings (Lucena, Philidor), minor-piece and queen endings — all tablebase-checkable.",
  },
];

export function getLesson(slug: string): Lesson | undefined {
  return LESSONS.find((l) => l.slug === slug);
}
