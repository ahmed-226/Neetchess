import Link from "next/link";
import { LEVELS, TRAINING_MODES } from "@/lib/curriculum";
import { LESSONS } from "@/lib/lessons";
import { PROBLEMS } from "@/lib/problems";

/** Deterministic daily puzzle: same for everyone on the same calendar day. */
function dailyProblem() {
  const boardProblems = PROBLEMS.filter((p) => p.fen);
  const now = new Date();
  const dayOfYear = Math.floor(
    (now.getTime() - new Date(now.getFullYear(), 0, 0).getTime()) / 86_400_000,
  );
  return boardProblems[dayOfYear % boardProblems.length];
}

export default function HomePage() {
  const daily = dailyProblem();
  const byLevel = (level: string) => PROBLEMS.filter((p) => p.level === level).length;

  return (
    <div className="space-y-14">
      <section className="py-4 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Master chess,{" "}
          <span className="bg-gradient-to-r from-emerald-600 via-green-500 to-teal-400 bg-clip-text text-transparent dark:from-emerald-300 dark:via-green-300 dark:to-teal-200">
            one pattern at a time
          </span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-zinc-600 dark:text-zinc-300">
          An ordered curriculum from your first moves to advanced technique — lessons and
          problems by motif, like NeetCode's roadmap. Start at L0 and climb to L5.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link
            href={`/problems/${daily.id}`}
            className="rounded-lg bg-gradient-to-r from-emerald-600 to-green-500 px-5 py-2.5 font-medium text-white shadow-lg shadow-emerald-600/25 transition hover:from-emerald-500 hover:to-green-400"
          >
            Solve today's puzzle
          </Link>
          <Link
            href="/learn/fundamentals"
            className="rounded-lg border border-zinc-300 px-5 py-2.5 font-medium hover:bg-zinc-100 dark:border-emerald-800 dark:hover:bg-emerald-950"
          >
            Start with the rules
          </Link>
        </div>
        <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400">
          Today: <span className="font-medium text-zinc-700 dark:text-emerald-200">{daily.title}</span> ({daily.level},{" "}
          {daily.rating})
        </p>
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between">
          <h2 className="text-2xl font-bold">The roadmap</h2>
          <Link href="/problems" className="text-sm font-medium text-emerald-700 hover:underline dark:text-emerald-300">
            Browse all problems →
          </Link>
        </div>
        <div className="space-y-4">
          {LEVELS.map((level) => (
            <article
              key={level.id}
              className="relative overflow-hidden rounded-xl border border-zinc-200 p-5 dark:border-emerald-900/60 dark:bg-white/[0.03]"
            >
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-500 via-green-400 to-teal-300"
              />
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="text-lg font-bold">
                  {level.id} — {level.name}
                </h3>
                <span className="text-sm text-zinc-500 dark:text-zinc-400">Rating {level.rating}</span>
                <span className="text-sm text-zinc-600 dark:text-zinc-300">{level.goal}</span>
                <Link
                  href={`/problems?level=${level.id}`}
                  className="ml-auto text-sm font-medium text-emerald-700 hover:underline dark:text-emerald-300"
                >
                  {byLevel(level.id)} problems available →
                </Link>
              </div>
              <ul className="mt-3 grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2">
                {level.modules.map((m) => (
                  <li key={m.code} className="flex gap-2">
                    <span className="font-mono font-medium text-emerald-700 dark:text-emerald-400">{m.code}</span>
                    <span>
                      <span className="font-medium">{m.title}</span>
                      {m.topics && <span className="text-zinc-500 dark:text-zinc-400"> — {m.topics}</span>}
                      {m.target && <span className="text-zinc-400 dark:text-zinc-500"> · target {m.target}</span>}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-bold">Learn the ideas first</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LESSONS.map((l) => (
            <Link
              key={l.slug}
              href={`/learn/${l.slug}`}
              className="rounded-xl border border-zinc-200 p-5 transition hover:border-emerald-500 hover:shadow-sm dark:border-emerald-900/60 dark:bg-white/[0.03] dark:hover:border-emerald-500"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
                {l.pillar} · {l.levels}
              </p>
              <h3 className="mt-1 text-lg font-bold">{l.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">{l.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-bold">Training modes</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TRAINING_MODES.map((m) => (
            <Link
              key={m.name}
              href={m.href}
              className="rounded-xl bg-zinc-50 p-5 transition hover:bg-zinc-100 dark:bg-emerald-950/40 dark:ring-1 dark:ring-emerald-900/60 dark:hover:bg-emerald-900/40"
            >
              <h3 className="font-bold">{m.name}</h3>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">{m.detail}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
