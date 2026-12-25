"use client";

import { useMemo, useState } from "react";
import { OPENINGS, type Opening, type OpeningLevel } from "@/lib/openings";
import { START_FEN, type LessonDemo } from "@/lib/demos";
import TeachingBoard from "@/components/TeachingBoard";

function plyLabel(i: number, san: string): string {
  const num = Math.floor(i / 2) + 1;
  return `${num}${i % 2 === 0 ? "." : "…"} ${san}`;
}

function toDemo(op: Opening): LessonDemo {
  const captions = [
    `${op.name} (${op.eco}) — idea: ${op.idea} Press Play, then try the “next-move quiz” idea from the lesson: cover the move, guess it, reveal it with Next.`,
    ...op.moves.map((m, i) => plyLabel(i, m)),
  ];
  return {
    id: `opening-${op.id}`,
    lesson: "openings",
    afterHeading: "",
    title: `${op.name} (${op.eco})`,
    startFen: START_FEN,
    moves: op.moves,
    captions,
  };
}

const LEVELS: ("All" | OpeningLevel)[] = ["All", "L1", "L2", "L3", "L4"];

/** Interactive explorer for the 33-line catalogue in `05-openings.md` section 4. */
export default function OpeningExplorer() {
  const [level, setLevel] = useState<(typeof LEVELS)[number]>("All");
  const [selectedId, setSelectedId] = useState(OPENINGS[0].id);

  const visible = useMemo(
    () => (level === "All" ? OPENINGS : OPENINGS.filter((o) => o.level === level)),
    [level],
  );
  const selected = OPENINGS.find((o) => o.id === selectedId) ?? OPENINGS[0];
  const demo = useMemo(() => toDemo(selected), [selected]);

  return (
    <section className="my-8 rounded-xl border border-emerald-200 bg-gradient-to-b from-emerald-50 to-white p-4 dark:border-emerald-900/70 dark:from-emerald-950/50 dark:to-transparent sm:p-5">
      <h3 className="text-lg font-bold">Opening explorer — play every catalogue line</h3>
      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
        Pick a line, press Play on the board, and learn the idea move by move. Tip: cover the
        next move, guess the book move, then reveal it with Next — that&apos;s the
        “next move quiz” from the lesson.
      </p>

      <div className="mt-3 flex flex-wrap gap-1.5" role="tablist" aria-label="Filter by level">
        {LEVELS.map((l) => (
          <button
            key={l}
            type="button"
            onClick={() => setLevel(l)}
            className={`rounded-full px-3 py-1 text-sm font-medium transition ${
              level === l
                ? "bg-gradient-to-r from-emerald-600 to-green-500 text-white shadow shadow-emerald-600/25"
                : "border border-zinc-300 hover:border-emerald-500 dark:border-emerald-800 dark:hover:border-emerald-400"
            }`}
          >
            {l === "All" ? "All levels" : l}
          </button>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {visible.map((o) => (
          <button
            key={o.id}
            type="button"
            onClick={() => setSelectedId(o.id)}
            className={`rounded-full px-3 py-1 text-sm transition ${
              o.id === selected.id
                ? "bg-emerald-600 font-semibold text-white"
                : "bg-zinc-100 text-zinc-700 hover:bg-emerald-100 dark:bg-emerald-900/50 dark:text-zinc-200 dark:hover:bg-emerald-900"
            }`}
            title={`${o.name} (${o.eco})`}
          >
            {o.name}
          </button>
        ))}
      </div>

      <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400">
        <span className="font-mono font-medium text-emerald-700 dark:text-emerald-300">
          {selected.level} · ECO {selected.eco}
        </span>{" "}
        — {selected.idea}
      </p>

      <TeachingBoard key={selected.id} demo={demo} />
    </section>
  );
}
