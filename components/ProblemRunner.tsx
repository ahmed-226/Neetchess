"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Chess, type Square } from "chess.js";
import { Chessboard, type Arrow } from "react-chessboard";
import type { Problem } from "@/lib/types";
import { recordGiveUp, recordMistake, recordSolved } from "@/lib/progress";

type Status = "playing" | "thinking" | "solved" | "revealed";
type Feedback = { kind: "ok" | "err" | "info"; text: string } | null;

interface Props {
  problem: Problem;
  next?: { id: string; title: string } | null;
}

export default function ProblemRunner({ problem, next }: Props) {
  const isBoardProblem = problem.type === "best_move" || problem.type === "mate_in_n";
  const solverColor = problem.sideToMove === "white" ? "w" : "b";

  const chessRef = useRef<Chess | null>(null);
  if (!chessRef.current) chessRef.current = new Chess(problem.fen ?? undefined);
  const plyRef = useRef(0);
  const activeLineRef = useRef<string[] | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [fen, setFen] = useState(problem.fen ?? "");
  const [history, setHistory] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>("playing");
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [hintsShown, setHintsShown] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [targets, setTargets] = useState<string[]>([]);
  const [lastMove, setLastMove] = useState<{ from: string; to: string } | null>(null);
  const [arrows, setArrows] = useState<Arrow[]>([]);
  const [flipped, setFlipped] = useState(false);
  const [pendingPromotion, setPendingPromotion] = useState<{ from: string; to: string } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  // find_all + multiple_choice state
  const [pickedSquares, setPickedSquares] = useState<string[]>([]);
  const [wrongChoice, setWrongChoice] = useState<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const lines: string[][] = [problem.solution, ...(problem.altSolutions ?? [])];

  function reset() {
    if (timerRef.current) clearTimeout(timerRef.current);
    chessRef.current = new Chess(problem.fen ?? undefined);
    plyRef.current = 0;
    activeLineRef.current = null;
    setFen(problem.fen ?? "");
    setHistory([]);
    setStatus("playing");
    setFeedback(null);
    setHintsShown(0);
    setSelected(null);
    setTargets([]);
    setLastMove(null);
    setArrows([]);
    setPendingPromotion(null);
    setPickedSquares([]);
    setWrongChoice(null);
  }

  function solve() {
    setStatus("solved");
    setFeedback({ kind: "ok", text: "Correct! Well played." });
    recordSolved(problem.id);
  }

  /** Try to play the solver's move. Returns true if accepted (board shows it). */
  function attempt(from: string, to: string, promotion?: string): boolean {
    const chess = chessRef.current!;
    if (status !== "playing") return false;

    // Promotion needs a piece choice first.
    if (!promotion) {
      const legal = chess.moves({ square: from as Square, verbose: true }).filter((m) => m.to === to);
      if (legal.some((m) => m.promotion)) {
        setPendingPromotion({ from, to });
        return false;
      }
    }

    let san: string;
    try {
      san = chess.move({ from, to, promotion }).san;
    } catch {
      return false;
    }

    const ply = plyRef.current;
    const candidates = activeLineRef.current ? [activeLineRef.current] : lines;
    const matched = candidates.filter((l) => l[ply] === san);

    setSelected(null);
    setTargets([]);
    setArrows([]);
    setPendingPromotion(null);

    if (matched.length === 0) {
      chess.undo();
      setMistakes((m) => m + 1);
      recordMistake(problem.id);
      setFeedback({ kind: "err", text: "Not the best move — try again. (It will come back for review.)" });
      setFen(chess.fen());
      return false;
    }

    if (!activeLineRef.current) activeLineRef.current = matched[0];
    const line = activeLineRef.current;
    plyRef.current += 1;
    setHistory((h) => [...h, san]);
    setLastMove({ from, to });
    setFen(chess.fen());

    if (plyRef.current >= line.length || chess.isCheckmate()) {
      solve();
      return true;
    }

    // Opponent auto-plays the next move of the line.
    const opponentSan = line[plyRef.current];
    setStatus("thinking");
    timerRef.current = setTimeout(() => {
      try {
        const om = chess.move(opponentSan);
        plyRef.current += 1;
        setHistory((h) => [...h, om.san]);
        setLastMove({ from: om.from, to: om.to });
      } catch {
        /* line was verified offline; ignore */
      }
      setFen(chess.fen());
      setStatus("playing");
    }, 550);
    return true;
  }

  function onSquareClick(square: string) {
    if (problem.type === "find_all") {
      if (status === "solved" || status === "revealed") return;
      setPickedSquares((prev) =>
        prev.includes(square) ? prev.filter((s) => s !== square) : [...prev, square],
      );
      return;
    }
    if (!isBoardProblem || status !== "playing") return;
    if (pendingPromotion) return;

    if (selected && targets.includes(square)) {
      attempt(selected, square);
      return;
    }
    const chess = chessRef.current!;
    const piece = chess.get(square as Square);
    if (piece && piece.color === solverColor) {
      setSelected(square);
      const ts = chess.moves({ square: square as Square, verbose: true }).map((m) => m.to);
      setTargets(Array.from(new Set(ts)));
      setFeedback(null);
    } else {
      setSelected(null);
      setTargets([]);
    }
  }

  function showHint() {
    if (hintsShown < problem.hint.length) {
      const level = hintsShown;
      setHintsShown(level + 1);
      setFeedback({ kind: "info", text: `Hint: ${problem.hint[level]}` });
      // Second hint: draw an arrow for the expected move.
      if (level === 1 && isBoardProblem && !activeLineRef.current) {
        const probe = new Chess(chessRef.current!.fen());
        const expected = lines[0][plyRef.current];
        const mv = probe.moves({ verbose: true }).find((m) => m.san === expected);
        if (mv) setArrows([{ startSquare: mv.from, endSquare: mv.to, color: "rgba(22,163,74,0.85)" }]);
      }
    }
  }

  function submitFindAll() {
    const need = [...(problem.findAllSquares ?? [])].sort();
    const got = [...pickedSquares].sort();
    const correctCount = pickedSquares.filter((s) => need.includes(s)).length;
    if (JSON.stringify(got) === JSON.stringify(need)) {
      solve();
    } else {
      setMistakes((m) => m + 1);
      recordMistake(problem.id);
      setFeedback({
        kind: "err",
        text: `Not quite — you found ${correctCount} of the ${need.length} hanging pieces, and no extras are allowed. Keep counting attackers vs defenders.`,
      });
    }
  }

  function chooseOption(i: number) {
    if (status === "solved") return;
    if (i === problem.correctChoice) {
      solve();
    } else {
      setWrongChoice(i);
      setMistakes((m) => m + 1);
      recordMistake(problem.id);
      setFeedback({ kind: "err", text: "Not quite — think again and try another answer." });
    }
  }

  function giveUp() {
    if (status === "solved") return;
    recordGiveUp(problem.id);
    setStatus("revealed");
    setArrows([]);
    setFeedback({ kind: "info", text: "Solution shown — this one will come back in your review queue." });
  }

  const squareStyles: Record<string, React.CSSProperties> = {};
  if (lastMove) {
    squareStyles[lastMove.from] = { boxShadow: "inset 0 0 0 100px rgba(250,204,21,0.35)" };
    squareStyles[lastMove.to] = { boxShadow: "inset 0 0 0 100px rgba(250,204,21,0.35)" };
  }
  if (selected) squareStyles[selected] = { boxShadow: "inset 0 0 0 100px rgba(34,197,94,0.4)" };
  for (const t of targets) {
    squareStyles[t] = {
      ...(squareStyles[t] ?? {}),
      backgroundImage: "radial-gradient(circle, rgba(0,0,0,0.22) 18%, transparent 22%)",
    };
  }
  for (const s of pickedSquares) {
    squareStyles[s] = { boxShadow: "inset 0 0 0 100px rgba(239,68,68,0.45)" };
  }

  const orientation = flipped
    ? problem.sideToMove === "white"
      ? "black"
      : "white"
    : problem.sideToMove;

  const pairedHistory: [string, string?][] = [];
  for (let i = 0; i < history.length; i += 2) pairedHistory.push([history[i], history[i + 1]]);

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,640px)_1fr]">
      <div>
        {problem.fen && (
          <div className="w-full max-w-[640px]">
            <Chessboard
              options={{
                id: `board-${problem.id}`,
                position: fen,
                boardOrientation: orientation,
                squareStyles,
                arrows,
                allowDragging: isBoardProblem,
                allowDrawingArrows: false,
                showNotation: true,
                lightSquareStyle: { backgroundColor: "#eaeed2" },
                darkSquareStyle: { backgroundColor: "#769656" },
                boardStyle: { width: "100%" },
                canDragPiece: ({ square }) => {
                  if (!isBoardProblem || status !== "playing" || !square) return false;
                  const piece = chessRef.current!.get(square as Square);
                  return !!piece && piece.color === solverColor;
                },
                onPieceDrop: ({ sourceSquare, targetSquare }) => {
                  if (!targetSquare) return false;
                  return attempt(sourceSquare, targetSquare);
                },
                onSquareClick: ({ square }) => onSquareClick(square),
              }}
            />
          </div>
        )}

        {pendingPromotion && (
          <div className="mt-3 flex items-center gap-2 rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-100">
            <span className="font-medium">Promote to:</span>
            {(["q", "r", "b", "n"] as const).map((p) => (
              <button
                key={p}
                onClick={() => attempt(pendingPromotion.from, pendingPromotion.to, p)}
                className="rounded-md bg-amber-600 px-3 py-1.5 font-semibold uppercase text-white hover:bg-amber-700"
              >
                {p}
              </button>
            ))}
            <button
              onClick={() => setPendingPromotion(null)}
              className="rounded-md border border-amber-300 px-3 py-1.5 hover:bg-amber-100 dark:border-amber-700 dark:hover:bg-amber-900/50"
            >
              Cancel
            </button>
          </div>
        )}

        {problem.type === "multiple_choice" && (
          <div className="mt-4 space-y-2">
            <p className="font-medium">{problem.prompt}</p>
            {problem.choices?.map((c, i) => {
              const isCorrect = status === "solved" && i === problem.correctChoice;
              const isWrong = wrongChoice === i && status !== "solved";
              return (
                <button
                  key={i}
                  onClick={() => chooseOption(i)}
                  disabled={status === "solved"}
                  className={`block w-full rounded-lg border p-3 text-left transition ${
                    isCorrect
                      ? "border-green-500 bg-green-50 dark:border-emerald-400 dark:bg-emerald-950/70"
                      : isWrong
                        ? "border-red-400 bg-red-50 dark:border-red-700 dark:bg-red-950/60"
                        : "border-zinc-300 bg-white hover:border-zinc-500 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-50 dark:hover:border-emerald-500"
                  }`}
                >
                  {String.fromCharCode(65 + i)}. {c}
                </button>
              );
            })}
          </div>
        )}

        {problem.type === "find_all" && status !== "solved" && status !== "revealed" && (
          <button
            onClick={submitFindAll}
            className="mt-4 rounded-lg bg-gradient-to-r from-emerald-600 to-green-500 px-5 py-2.5 font-medium text-white shadow-lg shadow-emerald-600/25 hover:from-emerald-500 hover:to-green-400"
          >
            Submit ({pickedSquares.length} selected)
          </button>
        )}
      </div>

      <div className="space-y-4">
        <div>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            {problem.level} · Puzzle rating {problem.rating} · {problem.phase}
          </p>
          <h2 className="mt-1 text-xl font-semibold">
            {problem.sideToMove === "white" ? "White" : "Black"} to move — {problem.goal}
          </h2>
          {problem.type === "find_all" && (
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">Click every hanging black piece, then submit.</p>
          )}
          <div className="mt-2 flex flex-wrap gap-1.5">
            {problem.themes.map((t) => (
              <Link
                key={t}
                href={`/problems?theme=${encodeURIComponent(t)}`}
                className="rounded-full bg-zinc-100 dark:bg-emerald-900/50 px-2.5 py-0.5 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:bg-zinc-200"
              >
                {t}
              </Link>
            ))}
          </div>
        </div>

        {feedback && (
          <div
            className={`rounded-lg border p-3 text-sm ${
              feedback.kind === "ok"
                ? "border-green-300 bg-green-50 text-green-900 dark:border-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-100"
                : feedback.kind === "err"
                  ? "border-red-300 bg-red-50 text-red-900 dark:border-red-800 dark:bg-red-950/60 dark:text-red-100"
                  : "border-blue-300 bg-blue-50 text-blue-900 dark:border-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-100"
            }`}
          >
            {feedback.text}
          </div>
        )}

        {status === "thinking" && <p className="text-sm italic text-zinc-500 dark:text-zinc-400">Opponent is replying…</p>}

        {(status === "solved" || status === "revealed") && (
          <div className="rounded-lg border border-zinc-200 dark:border-emerald-900/70 bg-zinc-50 dark:bg-emerald-950/50 p-4">
            <h3 className="font-semibold">{status === "solved" ? "Solution" : "Solution shown"}</h3>
            {problem.solution.length > 0 && (
              <p className="mt-1 font-mono text-sm">{problem.solution.join(" ")}</p>
            )}
            <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-200">{problem.explanation}</p>
            {next && status === "solved" && (
              <Link
                href={`/problems/${next.id}`}
                className="mt-3 inline-block rounded-lg bg-gradient-to-r from-emerald-600 to-green-500 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-emerald-600/25 hover:from-emerald-500 hover:to-green-400"
              >
                Next problem: {next.title} →
              </Link>
            )}
          </div>
        )}

        {pairedHistory.length > 0 && (
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">Moves</h3>
            <ol className="mt-1 space-y-0.5 font-mono text-sm">
              {pairedHistory.map(([w, b], i) => (
                <li key={i}>
                  {i + 1}. {w} {b ?? ""}
                </li>
              ))}
            </ol>
          </div>
        )}

        {status === "playing" && (
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              onClick={showHint}
              disabled={hintsShown >= problem.hint.length}
              className="rounded-lg border border-zinc-300 dark:border-emerald-800 px-4 py-2 text-sm font-medium hover:bg-zinc-100 dark:hover:bg-emerald-900/40 disabled:opacity-40"
            >
              Hint ({hintsShown}/{problem.hint.length})
            </button>
            <button
              onClick={reset}
              className="rounded-lg border border-zinc-300 dark:border-emerald-800 px-4 py-2 text-sm font-medium hover:bg-zinc-100 dark:hover:bg-emerald-900/40"
            >
              Reset
            </button>
            {problem.fen && (
              <button
                onClick={() => setFlipped((f) => !f)}
                className="rounded-lg border border-zinc-300 dark:border-emerald-800 px-4 py-2 text-sm font-medium hover:bg-zinc-100 dark:hover:bg-emerald-900/40"
              >
                Flip board
              </button>
            )}
            <button
              onClick={giveUp}
              className="rounded-lg border border-zinc-300 dark:border-emerald-800 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-50 dark:text-red-300 dark:hover:bg-red-950/50"
            >
              Give up
            </button>
          </div>
        )}
        {mistakes > 0 && status === "playing" && (
          <p className="text-xs text-zinc-400 dark:text-zinc-400">{mistakes} wrong attempt{mistakes === 1 ? "" : "s"} — mistakes are queued for review tomorrow.</p>
        )}
      </div>
    </div>
  );
}
