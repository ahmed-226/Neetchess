"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { Problem } from "@/lib/types";
import { ALL_THEMES } from "@/lib/problems";
import { loadProgress, isDue, type ProgressMap } from "@/lib/progress";

const TYPE_LABELS: Record<Problem["type"], string> = {
  best_move: "Best move",
  mate_in_n: "Mate",
  multiple_choice: "Multiple choice",
  find_all: "Find all",
};

const LEVELS = ["All", "L0", "L1", "L2", "L3", "L4", "L5"];

export default function ProblemTable({
  problems,
  initialTheme = "",
  initialLevel = "All",
}: {
  problems: Problem[];
  initialTheme?: string;
  initialLevel?: string;
}) {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState(initialLevel);
  const [theme, setTheme] = useState(initialTheme);
  const [statusFilter, setStatusFilter] = useState<"all" | "todo" | "solved" | "review">("all");
  const [progress, setProgress] = useState<ProgressMap>({});

  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  const filtered = useMemo(() => {
    return problems.filter((p) => {
      if (level !== "All" && p.level !== level) return false;
      if (theme && !p.themes.includes(theme)) return false;
      const prog = progress[p.id];
      if (statusFilter === "todo" && prog?.status === "solved") return false;
      if (statusFilter === "solved" && prog?.status !== "solved") return false;
      if (statusFilter === "review" && !isDue(prog)) return false;
      if (query) {
        const hay = `${p.title} ${p.id} ${p.themes.join(" ")} ${p.goal}`.toLowerCase();
        if (!hay.includes(query.toLowerCase())) return false;
      }
      return true;
    });
  }, [problems, query, level, theme, statusFilter, progress]);

  const selectClass =
    "rounded-lg border border-zinc-300 dark:border-emerald-800 bg-white dark:bg-emerald-950/50 dark:text-emerald-50 px-3 py-2 text-sm";

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search problems or themes…"
          className="min-w-56 flex-1 rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-50 dark:placeholder:text-zinc-500"
        />
        <select value={level} onChange={(e) => setLevel(e.target.value)} className={selectClass}>
          {LEVELS.map((l) => (
            <option key={l} value={l}>{l === "All" ? "All levels" : l}</option>
          ))}
        </select>
        <select value={theme} onChange={(e) => setTheme(e.target.value)} className={selectClass}>
          <option value="">All themes</option>
          {ALL_THEMES.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
          className={selectClass}
        >
          <option value="all">All status</option>
          <option value="todo">To do</option>
          <option value="solved">Solved</option>
          <option value="review">Review due</option>
        </select>
      </div>

      <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400">
        {filtered.length} problem{filtered.length === 1 ? "" : "s"}
      </p>

      <div className="mt-2 overflow-hidden rounded-xl border border-zinc-200 dark:border-emerald-900/70">
        <table className="w-full text-left text-sm">
          <thead className="bg-zinc-100 dark:bg-emerald-950 text-zinc-600 dark:text-zinc-300">
            <tr>
              <th className="px-4 py-2.5 font-semibold">Problem</th>
              <th className="hidden px-4 py-2.5 font-semibold sm:table-cell">Type</th>
              <th className="hidden px-4 py-2.5 font-semibold md:table-cell">Themes</th>
              <th className="px-4 py-2.5 font-semibold">Level</th>
              <th className="px-4 py-2.5 text-right font-semibold">Rating</th>
              <th className="px-4 py-2.5 text-right font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 dark:divide-emerald-900/60 bg-white dark:bg-emerald-950/50 dark:text-emerald-50">
            {filtered.map((p) => {
              const prog = progress[p.id];
              return (
                <tr key={p.id} className="hover:bg-zinc-50 dark:hover:bg-emerald-900/30">
                  <td className="px-4 py-2.5">
                    <Link href={`/problems/${p.id}`} className="font-medium text-zinc-900 dark:text-emerald-50 hover:underline">
                      {p.title}
                    </Link>
                    <span className="ml-2 hidden text-xs text-zinc-400 lg:inline">{p.id}</span>
                  </td>
                  <td className="hidden px-4 py-2.5 text-zinc-600 dark:text-zinc-300 sm:table-cell">{TYPE_LABELS[p.type]}</td>
                  <td className="hidden px-4 py-2.5 text-zinc-500 dark:text-zinc-400 md:table-cell">
                    {p.themes.join(", ")}
                  </td>
                  <td className="px-4 py-2.5">{p.level}</td>
                  <td className="px-4 py-2.5 text-right tabular-nums">{p.rating}</td>
                  <td className="px-4 py-2.5 text-right">
                    {prog?.status === "solved" ? (
                      <span className="font-medium text-green-700 dark:text-green-300">Solved</span>
                    ) : isDue(prog) ? (
                      <span className="font-medium text-amber-700 dark:text-amber-300">Review due</span>
                    ) : prog ? (
                      <span className="text-zinc-500 dark:text-zinc-400">Attempted</span>
                    ) : (
                      <span className="text-zinc-400">—</span>
                    )}
                  </td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-zinc-500 dark:text-zinc-400">
                  No problems match these filters yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
