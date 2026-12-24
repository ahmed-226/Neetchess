import { readFile } from "node:fs/promises";
import path from "node:path";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Fragment } from "react";
import { LESSONS, getLesson } from "@/lib/lessons";
import { demosForLesson } from "@/lib/demos";
import { PROBLEMS } from "@/lib/problems";
import BoardDiagram from "@/components/BoardDiagram";
import TeachingBoardLazy from "@/components/TeachingBoardLazy";
import OpeningExplorer from "@/components/OpeningExplorer";

/** Split markdown into sections at ## / ### headings, keeping the heading line in its section. */
function splitSections(md: string): { heading: string; body: string }[] {
  const sections: { heading: string; body: string }[] = [];
  let current = { heading: "", body: "" };
  for (const line of md.split("\n")) {
    const m = line.match(/^#{2,3}\s+(.*)/);
    if (m) {
      sections.push(current);
      current = { heading: m[1].trim(), body: line + "\n" };
    } else {
      current.body += line + "\n";
    }
  }
  sections.push(current);
  return sections.filter((s) => s.body.trim().length > 0);
}

export function generateStaticParams() {
  return LESSONS.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getLesson(slug);
  return { title: lesson ? `${lesson.title} — Neetchess` : "Lesson — Neetchess" };
}

export default async function LessonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const lesson = getLesson(slug);
  if (!lesson) notFound();

  // Rendered verbatim from the core-content .md file at build time (SSG).
  let markdown = "";
  try {
    // SSG: content is baked in at build time, so don't trace the whole repo into the server output.
    markdown = await readFile(path.join(/*turbopackIgnore: true*/ process.cwd(), lesson.file), "utf8");
  } catch {
    notFound();
  }

  const idx = LESSONS.findIndex((l) => l.slug === slug);
  const prev = idx > 0 ? LESSONS[idx - 1] : null;
  const nextLesson = idx < LESSONS.length - 1 ? LESSONS[idx + 1] : null;
  const related = PROBLEMS.filter((p) => p.prerequisites?.includes(slug));

  return (
    <div className="mx-auto max-w-3xl">
      <Link href="/learn" className="text-sm font-medium text-zinc-500 dark:text-zinc-400 hover:text-zinc-800">
        ← All lessons
      </Link>
      <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-zinc-400">
        {lesson.pillar} · Levels {lesson.levels}
      </p>
      {(() => {
        const sections = splitSections(markdown);
        const placed = new Set<string>();
        const lessonDemos = demosForLesson(slug);
        const rendered = sections.map((section, i) => {
          const here = lessonDemos.filter(
            (d) => !placed.has(d.id) && section.heading.includes(d.afterHeading),
          );
          here.forEach((d) => placed.add(d.id));
          return (
            <Fragment key={i}>
              <div className="md-content mt-2">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{section.body}</ReactMarkdown>
              </div>
              {here.map((d) => (
                <TeachingBoardLazy key={d.id} demo={d} />
              ))}
              {slug === "openings" && section.heading.includes("Opening line catalogue") && (
                <OpeningExplorer />
              )}
            </Fragment>
          );
        });
        const unplaced = lessonDemos.filter((d) => !placed.has(d.id));
        return (
          <>
            {rendered}
            {unplaced.map((d) => (
              <TeachingBoardLazy key={d.id} demo={d} />
            ))}
          </>
        );
      })()}

      {related.length > 0 && (
        <section className="mt-12 border-t border-zinc-200 dark:border-emerald-900/70 pt-8">
          <h2 className="text-xl font-bold">Practise this lesson</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {related.map((p) => (
              <Link
                key={p.id}
                href={`/problems/${p.id}`}
                className="rounded-xl border border-zinc-200 dark:border-emerald-900/70 p-4 transition hover:border-emerald-500 dark:hover:border-emerald-400"
              >
                {p.fen && (
                  <div className="mb-3">
                    <BoardDiagram fen={p.fen} orientation={p.sideToMove} maxWidth={220} />
                  </div>
                )}
                <p className="font-semibold">{p.title}</p>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  {p.level} · {p.rating} · {p.goal}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <nav className="mt-12 flex items-center justify-between border-t border-zinc-200 dark:border-emerald-900/70 pt-6 text-sm font-medium">
        {prev ? (
          <Link href={`/learn/${prev.slug}`} className="text-emerald-700 dark:text-emerald-300 hover:underline">
            ← {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {nextLesson && (
          <Link href={`/learn/${nextLesson.slug}`} className="text-emerald-700 dark:text-emerald-300 hover:underline">
            Next: {nextLesson.title} →
          </Link>
        )}
      </nav>
    </div>
  );
}
