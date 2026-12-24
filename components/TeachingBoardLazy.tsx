"use client";

import dynamic from "next/dynamic";
import type { LessonDemo } from "@/lib/demos";

/**
 * Lesson pages now carry many boards; load each TeachingBoard's JS lazily
 * (client-only) with a sized placeholder to avoid huge HTML/hydration cost.
 */
const TeachingBoard = dynamic(() => import("@/components/TeachingBoard"), {
  ssr: false,
  loading: () => (
    <div className="my-8 flex h-[420px] items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-sm text-emerald-800 dark:border-emerald-900/70 dark:bg-emerald-950/40 dark:text-emerald-200">
      Loading interactive diagram…
    </div>
  ),
});

export default function TeachingBoardLazy({ demo }: { demo: LessonDemo }) {
  return <TeachingBoard demo={demo} />;
}
