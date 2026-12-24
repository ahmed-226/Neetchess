import Link from "next/link";
import { ALL_THEMES, PROBLEMS } from "@/lib/problems";
import { LESSONS } from "@/lib/lessons";

/** Friendly labels for themes; falls back to the raw Lichess tag. */
const THEME_LABELS: Record<string, string> = {
  fork: "Forks",
  pin: "Pins",
  skewer: "Skewers",
  discoveredAttack: "Discovered attacks",
  hangingPiece: "Hanging pieces",
  backRankMate: "Back-rank mate",
  smotheredMate: "Smothered mate",
  arabianMate: "Arabian mate",
  anastasiaMate: "Anastasia's mate",
  mateIn1: "Mate in 1",
  mateIn2: "Mate in 2",
  promotion: "Promotion",
  enPassant: "En passant",
  castling: "Castling",
  overloading: "Overloading",
  sacrifice: "Sacrifices",
  stalemate: "Stalemate",
  pieceValues: "Piece values",
};

export default function TopicsPage() {
  const countFor = (theme: string) => PROBLEMS.filter((p) => p.themes.includes(theme)).length;

  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">Topics</h1>
      <p className="mt-2 max-w-2xl text-zinc-600 dark:text-zinc-300">
        Like LeetCode categories: each motif is a topic with a lesson and a problem set ordered
        easy → hard. Tags are the standard Lichess puzzle themes (see the Tactics lesson).
      </p>

      <h2 className="mt-8 text-xl font-bold">Tactical themes in the problem bank</h2>
      <div className="mt-4 flex flex-wrap gap-2">
        {ALL_THEMES.map((t) => (
          <Link
            key={t}
            href={`/problems?theme=${encodeURIComponent(t)}`}
            className="rounded-full border border-zinc-300 px-3.5 py-1.5 text-sm font-medium hover:border-emerald-500 hover:bg-emerald-50 dark:border-emerald-800 dark:hover:border-emerald-400 dark:hover:bg-emerald-900/40"
          >
            {THEME_LABELS[t] ?? t}{" "}
            <span className="text-zinc-400 dark:text-zinc-500">
              ({countFor(t)})
            </span>
          </Link>
        ))}
      </div>

      <h2 className="mt-10 text-xl font-bold">Concept pillars</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {LESSONS.map((l) => {
          const related = PROBLEMS.filter((p) => p.prerequisites?.includes(l.slug));
          return (
            <div key={l.slug} className="rounded-xl border border-zinc-200 p-5 dark:border-emerald-900/60 dark:bg-white/[0.03]">
              <h3 className="font-bold">{l.title}</h3>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">{l.description}</p>
              <div className="mt-3 flex gap-3 text-sm font-medium">
                <Link href={`/learn/${l.slug}`} className="text-emerald-700 dark:text-emerald-300 hover:underline">
                  Read lesson →
                </Link>
                {related.length > 0 && (
                  <span className="text-zinc-500 dark:text-zinc-400">{related.length} problems below</span>
                )}
              </div>
              {related.length > 0 && (
                <ul className="mt-2 space-y-1 text-sm">
                  {related.map((p) => (
                    <li key={p.id}>
                      <Link href={`/problems/${p.id}`} className="text-zinc-700 dark:text-zinc-200 hover:underline">
                        {p.title}
                      </Link>{" "}
                      <span className="text-xs text-zinc-400 dark:text-zinc-500">
                        {p.level} · {p.rating}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
