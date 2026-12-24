/** Local progress (v1: localStorage only — no account/DB yet). */

export interface ProblemProgress {
  status: "solved" | "attempted";
  /** Wrong attempts before solving / giving up. */
  mistakes: number;
  solvedAt?: string; // ISO date
  /** Spaced-repetition due date (ISO date); cleared when solved. */
  due?: string;
}

export type ProgressMap = Record<string, ProblemProgress>;

const KEY = "neetchess-progress-v1";

function todayPlus(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export function loadProgress(): ProgressMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as ProgressMap) : {};
  } catch {
    return {};
  }
}

function save(progress: ProgressMap): void {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(progress));
  } catch {
    /* storage unavailable — progress simply won't persist */
  }
}

/** Record a wrong move/answer: problem enters the review queue for tomorrow. */
export function recordMistake(id: string): void {
  const progress = loadProgress();
  const prev = progress[id];
  progress[id] = {
    status: prev?.status === "solved" ? "solved" : "attempted",
    mistakes: (prev?.mistakes ?? 0) + 1,
    solvedAt: prev?.solvedAt,
    due: todayPlus(1),
  };
  save(progress);
}

/** Record a solve: clears the review queue entry. */
export function recordSolved(id: string): void {
  const progress = loadProgress();
  const prev = progress[id];
  progress[id] = {
    status: "solved",
    mistakes: prev?.mistakes ?? 0,
    solvedAt: new Date().toISOString().slice(0, 10),
    due: undefined,
  };
  save(progress);
}

/** Record giving up / showing the solution: counts as attempted, due tomorrow. */
export function recordGiveUp(id: string): void {
  const progress = loadProgress();
  const prev = progress[id];
  if (prev?.status !== "solved") {
    progress[id] = {
      status: "attempted",
      mistakes: (prev?.mistakes ?? 0) + 1,
      due: todayPlus(1),
    };
    save(progress);
  }
}

export function isDue(p: ProblemProgress | undefined): boolean {
  if (!p?.due) return false;
  return p.due <= new Date().toISOString().slice(0, 10);
}
