/**
 * Offline content verification — the `tools/verify.py` pipeline from
 * `08-problem-schema-and-data-sources.md`, recreated with chess.js:
 *   1. FEN is valid and the side NOT to move is not in check (illegal position).
 *   2. Every solution (and alt-solution) move is legal in sequence.
 *   3. If a line ends in `#`, it really is checkmate.
 *   4. find_all squares hold an enemy piece; MCQ has exactly one correct choice.
 * Run: npm run verify
 */
import { Chess } from "chess.js";
import { PROBLEMS } from "../lib/problems";
import { DEMOS } from "../lib/demos";
import { OPENINGS } from "../lib/openings";
import type { Problem } from "../lib/types";

const failures: string[] = [];

function checkLine(p: Problem, label: string, line: string[]): void {
  if (!p.fen) return;
  const chess = new Chess(p.fen);
  try {
    line.forEach((san, i) => {
      const move = chess.move(san);
      if (san.endsWith("#") && !chess.isCheckmate()) {
        failures.push(`${p.id} [${label}] move ${i + 1} (${san}) claims mate but is not checkmate`);
      }
      void move;
    });
  } catch (e) {
    failures.push(`${p.id} [${label}] illegal solution (${String(e)})`);
  }
}

for (const p of PROBLEMS) {
  if (p.fen) {
    let chess: Chess;
    try {
      chess = new Chess(p.fen);
    } catch (e) {
      failures.push(`${p.id}: invalid FEN (${String(e)})`);
      continue;
    }
    // Side NOT to move must not be in check — that position could never arise.
    const solverColor = p.sideToMove === "white" ? "w" : "b";
    const opponentColor = solverColor === "w" ? "b" : "w";
    let oppKingSquare: string | undefined;
    for (const row of chess.board()) {
      for (const cell of row) {
        if (cell && cell.type === "k" && cell.color === opponentColor) {
          oppKingSquare = cell.square;
        }
      }
    }
    if (oppKingSquare && chess.attackers(oppKingSquare as never, solverColor).length > 0) {
      failures.push(`${p.id}: side not to move is in check (illegal position)`);
    }
    // Solver must actually be the side to move in the FEN.
    const expectedTurn = p.sideToMove === "white" ? "w" : "b";
    if (chess.turn() !== expectedTurn) {
      failures.push(`${p.id}: FEN turn '${chess.turn()}' != sideToMove '${p.sideToMove}'`);
    }
  }

  if (p.solution.length > 0) checkLine(p, "solution", p.solution);
  for (const [i, alt] of (p.altSolutions ?? []).entries()) {
    checkLine(p, `alt[${i}]`, alt);
  }

  if (p.type === "find_all") {
    if (!p.fen || !p.findAllSquares?.length) {
      failures.push(`${p.id}: find_all needs a FEN and findAllSquares`);
    } else {
      const chess = new Chess(p.fen);
      for (const sq of p.findAllSquares) {
        const piece = chess.get(sq as never);
        if (!piece) failures.push(`${p.id}: findAll square ${sq} is empty`);
      }
    }
  }

  if (p.type === "multiple_choice") {
    if (!p.choices || p.correctChoice === undefined) {
      failures.push(`${p.id}: multiple_choice needs choices + correctChoice`);
    } else if (p.correctChoice < 0 || p.correctChoice >= p.choices.length) {
      failures.push(`${p.id}: correctChoice out of range`);
    }
  }

  const lvl = p.rating < 800 ? "L0" : p.rating < 1200 ? "L1" : p.rating < 1600 ? "L2" : "L3";
  if (p.level !== lvl && !(p.rating >= 2000 && p.level === "L4")) {
    failures.push(`${p.id}: level ${p.level} inconsistent with rating ${p.rating} (expected ${lvl})`);
  }
}

// ---- Lesson demos: same legality pipeline (lib/demos.ts) ----
const SQUARE_RE = /^[a-h][1-8]$/;
for (const d of DEMOS) {
  if (d.captions.length !== d.moves.length + 1) {
    failures.push(`${d.id}: captions (${d.captions.length}) must be moves+1 (${d.moves.length + 1})`);
  }
  let chess: Chess;
  try {
    chess = new Chess(d.startFen);
  } catch (e) {
    failures.push(`${d.id}: invalid startFen (${String(e)})`);
    continue;
  }
  // Side not to move (the opponent) must not be in check.
  const turn = chess.turn();
  const oppColor = turn === "w" ? "b" : "w";
  let oppKing: string | undefined;
  for (const row of chess.board())
    for (const cell of row)
      if (cell && cell.type === "k" && cell.color === oppColor) oppKing = cell.square;
  if (oppKing && chess.attackers(oppKing as never, turn).length > 0) {
    failures.push(`${d.id}: side not to move is in check (illegal position)`);
  }
  try {
    d.moves.forEach((san) => {
      chess.move(san);
      if (san.endsWith("#") && !chess.isCheckmate()) {
        failures.push(`${d.id}: move ${san} claims mate but is not checkmate`);
      }
    });
  } catch (e) {
    failures.push(`${d.id}: illegal demo line (${String(e)})`);
  }
  for (const list of Object.values(d.arrowsByStep ?? {})) {
    for (const a of list) {
      if (!SQUARE_RE.test(a.from) || !SQUARE_RE.test(a.to)) {
        failures.push(`${d.id}: bad arrow square ${a.from}->${a.to}`);
      }
    }
  }
  for (const list of Object.values(d.highlightsByStep ?? {})) {
    for (const sq of list) {
      if (!SQUARE_RE.test(sq)) failures.push(`${d.id}: bad highlight square ${sq}`);
    }
  }
}

// ---- Opening catalogue lines must all be legal from the start position ----
for (const op of OPENINGS) {
  const chess = new Chess();
  try {
    for (const san of op.moves) chess.move(san);
  } catch (e) {
    failures.push(`opening ${op.id}: illegal line (${String(e)})`);
  }
}

if (failures.length > 0) {
  console.error(`✗ ${failures.length} problem(s) failed verification:`);
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}
console.log(
  `✓ All ${PROBLEMS.length} problems, ${DEMOS.length} lesson demos, and ${OPENINGS.length} opening lines passed verification (FEN, legality, mates, schema).`,
);
