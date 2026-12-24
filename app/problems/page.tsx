import ProblemTable from "@/components/ProblemTable";
import { PROBLEMS } from "@/lib/problems";

export default async function ProblemsPage({
  searchParams,
}: {
  searchParams: Promise<{ theme?: string; level?: string; daily?: string }>;
}) {
  const params = await searchParams;
  const daily = params.daily ? dailyProblem() : null;

  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">Problems</h1>
      <p className="mt-2 max-w-2xl text-zinc-600 dark:text-zinc-300">
        Every problem is machine-verified before publishing (legal position, legal solution,
        confirmed mates). Filter by level, Lichess theme tag, or your own progress — mistakes
        automatically return in tomorrow's review queue.
      </p>
      {daily && (
        <p className="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-100">
          Daily puzzle ({params.daily}):{" "}
          <a className="font-semibold underline" href={`/problems/${daily.id}`}>
            {daily.title}
          </a>{" "}
          — {daily.level}, rating {daily.rating}
        </p>
      )}
      <div className="mt-6">
        <ProblemTable
          problems={PROBLEMS}
          initialTheme={params.theme ?? ""}
          initialLevel={params.level ?? "All"}
        />
      </div>
      {params.level && (
        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
          Showing level {params.level} — use the Level filter above to change it.
        </p>
      )}
    </div>
  );
}

function dailyProblem() {
  const boardProblems = PROBLEMS.filter((p) => p.fen);
  const now = new Date();
  const dayOfYear = Math.floor(
    (now.getTime() - new Date(now.getFullYear(), 0, 0).getTime()) / 86_400_000,
  );
  return boardProblems[dayOfYear % boardProblems.length];
}
