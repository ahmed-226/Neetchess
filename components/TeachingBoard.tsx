"use client";

import { useEffect, useMemo, useState } from "react";
import { Chess, type Square } from "chess.js";
import { Chessboard, type Arrow } from "react-chessboard";
import type { LessonDemo } from "@/lib/demos";

/**
 * Interactive lesson diagram: replays a SAN line with chess.js, auto-plays
 * through it, draws an arrow for the upcoming move, and shows the caption
 * explaining the current step. Static demos (moves: []) show one position
 * with arrows/highlights.
 */
export default function TeachingBoard({ demo }: { demo: LessonDemo }) {
  const built = useMemo(() => {
    const startTurn = new Chess(demo.startFen).turn();
    const chess = new Chess(demo.startFen);
    const fens: string[] = [demo.startFen];
    const played: { from: string; to: string; san: string }[] = [];
    for (const san of demo.moves) {
      try {
        const m = chess.move(san);
        played.push({ from: m.from, to: m.to, san: m.san });
        fens.push(chess.fen());
      } catch {
        break;
      }
    }
    return { fens, played, startTurn };
  }, [demo]);

  const last = built.fens.length - 1;
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [showNextArrow, setShowNextArrow] = useState(true);

  useEffect(() => {
    if (!playing) return;
    if (step >= last) {
      setPlaying(false);
      return;
    }
    const t = setTimeout(() => setStep((s) => Math.min(s + 1, last)), 1600);
    return () => clearTimeout(t);
  }, [playing, step, last]);

  const fen = built.fens[step];
  const orientation = built.startTurn === "w" ? "white" : "black";

  const arrows: Arrow[] = [];
  if (showNextArrow && step < last && built.played[step]) {
    const nxt = built.played[step];
    arrows.push({ startSquare: nxt.from, endSquare: nxt.to, color: "rgba(5,150,105,0.9)" });
  }
  for (const a of demo.arrowsByStep?.[step] ?? []) {
    arrows.push({ startSquare: a.from, endSquare: a.to, color: a.color ?? "rgba(220,38,38,0.9)" });
  }

  const squareStyles: Record<string, React.CSSProperties> = {};
  const prev = built.played[step - 1];
  if (prev) {
    squareStyles[prev.from] = { boxShadow: "inset 0 0 0 100px rgba(250,204,21,0.4)" };
    squareStyles[prev.to] = { boxShadow: "inset 0 0 0 100px rgba(250,204,21,0.4)" };
  }
  for (const sq of demo.highlightsByStep?.[step] ?? []) {
    squareStyles[sq] = { boxShadow: "inset 0 0 0 100px rgba(239,68,68,0.45)" };
  }
  // Highlight a king that is in check at this step.
  const atStep = new Chess(fen);
  if (atStep.inCheck()) {
    for (const row of atStep.board()) {
      for (const cell of row) {
        if (cell && cell.type === "k" && cell.color === atStep.turn()) {
          squareStyles[cell.square] = { boxShadow: "inset 0 0 0 100px rgba(239,68,68,0.55)" };
        }
      }
    }
  }

  const caption = demo.captions[step] ?? "";

  const btn =
    "rounded-md border border-zinc-300 px-3 py-1.5 text-sm font-medium hover:bg-zinc-100 disabled:opacity-40 dark:border-emerald-800 dark:hover:bg-emerald-900/40";

  return (
    <figure className="my-8 rounded-xl border border-emerald-200 bg-gradient-to-b from-emerald-50 to-white p-4 dark:border-emerald-900/70 dark:from-emerald-950/50 dark:to-transparent sm:p-5">
      <figcaption className="mb-3 flex items-baseline gap-2">
        <span aria-hidden="true" className="text-emerald-600 dark:text-emerald-400">▶</span>
        <span className="font-bold">{demo.title}</span>
        <span className="text-xs uppercase tracking-wide text-zinc-400 dark:text-zinc-500">
          interactive diagram
        </span>
      </figcaption>

      <div className="mx-auto w-full max-w-[440px]">
        <Chessboard
          options={{
            id: `demo-${demo.id}`,
            position: fen,
            boardOrientation: orientation,
            squareStyles,
            arrows,
            allowDragging: false,
            allowDrawingArrows: false,
            showNotation: true,
            lightSquareStyle: { backgroundColor: "#eaeed2" },
            darkSquareStyle: { backgroundColor: "#769656" },
            boardStyle: { width: "100%" },
          }}
        />
      </div>

      <p className="mx-auto mt-3 max-w-[640px] text-sm leading-relaxed text-zinc-700 dark:text-zinc-200">
        {caption}
      </p>

      {last > 0 && (
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          <button type="button" className={btn} disabled={step === 0} onClick={() => setStep((s) => Math.max(0, s - 1))}>
            ← Prev
          </button>
          <button
            type="button"
            className="rounded-md bg-gradient-to-r from-emerald-600 to-green-500 px-4 py-1.5 text-sm font-medium text-white shadow shadow-emerald-600/25 hover:from-emerald-500 hover:to-green-400"
            onClick={() => {
              if (!playing && step >= last) setStep(0);
              setPlaying((p) => !p);
            }}
          >
            {playing ? "⏸ Pause" : "▶ Play"}
          </button>
          <button type="button" className={btn} disabled={step >= last} onClick={() => setStep((s) => Math.min(last, s + 1))}>
            Next →
          </button>
          <button
            type="button"
            className={btn}
            onClick={() => {
              setPlaying(false);
              setStep(0);
            }}
          >
            Reset
          </button>
          <span className="px-1 text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
            {step}/{last}
          </span>
        </div>
      )}

      {last > 0 && (
        <label className="mt-2 flex cursor-pointer items-center justify-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
          <input
            type="checkbox"
            checked={showNextArrow}
            onChange={(e) => setShowNextArrow(e.target.checked)}
            className="accent-emerald-600"
          />
          Show arrow for the next move
        </label>
      )}
    </figure>
  );
}
