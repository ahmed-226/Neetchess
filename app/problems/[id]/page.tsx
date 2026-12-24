import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import ProblemRunner from "@/components/ProblemRunner";
import { PROBLEMS, getProblem, nextProblem } from "@/lib/problems";
import { LESSONS } from "@/lib/lessons";

export function generateStaticParams() {
  return PROBLEMS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const p = getProblem(id);
  return { title: p ? `${p.title} — Neetchess` : "Problem — Neetchess" };
}

export default async function ProblemPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const problem = getProblem(id);
  if (!problem) notFound();

  const next = nextProblem(id);
  const prereqLessons = (problem.prerequisites ?? [])
    .map((slug) => LESSONS.find((l) => l.slug === slug))
    .filter(Boolean);

  return (
    <div>
      <Link href="/problems" className="text-sm font-medium text-zinc-500 dark:text-zinc-400 hover:text-zinc-800">
        ← All problems
      </Link>
      <h1 className="mt-2 text-3xl font-bold tracking-tight">{problem.title}</h1>
      <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
        {problem.id} · Type: {problem.type.replace(/_/g, " ")} · Source:{" "}
        {problem.source === "sample-bank" ? "verified sample bank" : problem.source} · License:{" "}
        {problem.license}
      </p>
      {prereqLessons.length > 0 && (
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
          Learn first:{" "}
          {prereqLessons.map((l, i) => (
            <span key={l!.slug}>
              {i > 0 && ", "}
              <Link href={`/learn/${l!.slug}`} className="font-medium text-emerald-700 dark:text-emerald-300 hover:underline">
                {l!.title}
              </Link>
            </span>
          ))}
        </p>
      )}
      <div className="mt-6">
        <ProblemRunner
          problem={problem}
          next={next ? { id: next.id, title: next.title } : null}
        />
      </div>
    </div>
  );
}
