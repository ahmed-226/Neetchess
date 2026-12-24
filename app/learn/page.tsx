import Link from "next/link";
import { LESSONS } from "@/lib/lessons";
import { PROBLEMS } from "@/lib/problems";

export default function LearnPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">Learn</h1>
      <p className="mt-2 max-w-2xl text-zinc-600 dark:text-zinc-300">
        The concept notes behind every problem — read one, then practise its problems until the
        pattern is automatic. Recommended order follows the roadmap: fundamentals → mates →
        tactics → openings → strategy → endgames.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {LESSONS.map((l, i) => {
          const related = PROBLEMS.filter((p) => p.prerequisites?.includes(l.slug)).length;
          return (
            <Link
              key={l.slug}
              href={`/learn/${l.slug}`}
              className="rounded-xl border border-zinc-200 p-5 transition hover:border-emerald-500 hover:shadow-sm dark:border-emerald-900/60 dark:bg-white/[0.03] dark:hover:border-emerald-500"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
                Lesson {i + 1} · {l.pillar} · Levels {l.levels}
              </p>
              <h2 className="mt-1 text-xl font-bold">{l.title}</h2>
              <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">{l.description}</p>
              <p className="mt-3 text-sm font-medium text-emerald-700 dark:text-emerald-300">
                {related} related problem{related === 1 ? "" : "s"} →
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
