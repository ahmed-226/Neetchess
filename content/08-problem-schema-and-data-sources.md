# Problem Schema, Difficulty and Data Sources

(Content-side only; no site implementation details.)

## 1. Problem data model

Every problem is a record with these fields.

```json
{
  "id": "tac-fork-0001",
  "title": "Knight fork on king and rook",
  "type": "best_move",
  "fen": "r3k3/8/8/3N4/8/8/PPP5/4K3 w - - 0 1",
  "side_to_move": "white",
  "solution": ["Nc7+"],
  "alt_solutions": [],
  "themes": ["fork", "knight"],
  "phase": "endgame",
  "level": "L1",
  "rating": 850,
  "hint": ["Look for a check.", "Which square attacks both the king and the rook?"],
  "explanation": "The knight checks the king and attacks the rook at the same time.",
  "source": "original | lichess-puzzle-db | game | study",
  "source_id": "optional",
  "verified": { "legal": true, "engine": "stockfish-16 depth 18", "unique": true },
  "prerequisites": ["fork-intro"],
  "license": "CC0 | original"
}
```

### Problem types

| `type` | Description | Grading |
|---|---|---|
| `best_move` | Find the best move (or sequence) | Compare to the solution; accept any equal-valued mate |
| `mate_in_n` | Checkmate in N moves | Accept any move that forces mate in N |
| `multiple_choice` | Concept or plan questions | One correct option |
| `spot_the_motif` | "Which move creates a fork/pin?" | Move list or tap squares |
| `find_all` | "Find all hanging pieces" | Set equality |
| `avoid_threat` | Find the move that stops the threat | Engine-verified set of good moves |
| `opening_line` | Play the next book move | Match the repertoire tree |
| `endgame_technique` | Win/draw a tablebase position | Graded against the tablebase |
| `evaluate` | Who is better? | Single choice |
| `mistake_finder` | Find the move that lost | Compare to the engine |

## 2. Validation pipeline (to keep content correct)

For each problem, automatically run:
1. **FEN validity** (`python-chess`: `Board(fen).is_valid()`; also reject positions where the side NOT to move is in check).
2. **Solution legality** (every move in `solution` must be legal in sequence).
3. **Mate checks** (if the last move is `#`, assert checkmate; if "mate in N" is claimed, assert the engine's mate distance equals N).
4. **Engine check:** Stockfish at depth 18+ with multi-PV 2. For "only move" puzzles, require a significant gap between the best and second-best move (suggested: at least 150 cp, or only one move keeps a forced mate). If other moves are equally good, record them in `alt_solutions` or reject the puzzle.
5. **Material sanity:** for "win material" puzzles, confirm the final material balance in the engine's line.
6. **Endgames:** confirm win/draw/loss with the Syzygy tablebase (<= 7 pieces).
7. **Human review** for explanations and hints.

A reference script is in `tools/` (`verify.py`).

Real bugs found while building the sample bank (all caught by this pipeline):
- A "fork" that actually only drew (the fork won a rook but the lone knight was then trapped and lost). Fix: add material so the win is real.
- An "invalid" position where the side not to move was in check.
- A "pin" puzzle where Black was already winning by a queen.
- A "mate in 2" that had an equally good alternative first move.

Lesson: **never publish a hand-written puzzle without running it through an engine.**

## 3. Difficulty and levels

Map each problem to a level by its rating. Suggested mapping (Lichess puzzle ratings run higher than FIDE ratings for the same player, so treat the numbers as puzzle ratings):

| Puzzle rating | Level |
|---|---|
| < 800 | L0 |
| 800-1200 | L1 |
| 1200-1600 | L2 |
| 1600-2000 | L3 |
| 2000-2400 | L4 |
| 2400+ | L5 |

Calibrate against real user data once the site has traffic (success rate and average solve time per problem).

## 4. Free data sources (verify the licences before use)

### Lichess puzzle database (best source for tactics volume)
- Download page: https://database.lichess.org/#puzzles
- Millions of rated puzzles in a CSV, released under **CC0** (public domain dedication). Check the page for the current licence statement before using it.
- Columns: `PuzzleId, FEN, Moves, Rating, RatingDeviation, Popularity, NbPlays, Themes, GameUrl, OpeningTags`.
- **Important format detail:** the `FEN` is the position *before the opponent's move*, and the first move in `Moves` (UCI) is the opponent's move. The puzzle begins after that move; the solver plays the second move. The remaining moves alternate.
- Use `Themes` for tagging and `Rating` for difficulty; use `Popularity` and `NbPlays` to filter out low-quality puzzles.

### Lichess opening data
- Repository: `lichess-org/chess-openings` on GitHub (ECO code, name, PGN for each opening), **CC0**.
- Use it for classifying openings, naming lines, and checking move sequences.

### Lichess tablebase API
- `https://tablebase.lichess.ovh` returns win/draw/loss and best moves for positions with up to 7 pieces.
- Use it for endgame content and grading.

### Other open resources
- **Stockfish** (GPL) for engine verification.
- **python-chess** library for validation, PGN/FEN parsing and Syzygy support.
- **Public-domain game collections** (old master games) for "find the move" problems, but check the licence of any compilation. The moves are free; the annotations and curated sets are not.

### What NOT to copy
- Paid courses (Chessable, Chess.com lessons, books): the text, diagrams and compiled lines are copyrighted.
- Other websites' puzzle sets or API content unless the licence explicitly allows reuse.
- Write your own explanations. Facts and moves are not copyrightable, but your wording is yours.

## 5. Suggested content counts for launch (to feel like LeetCode)

| Pillar | Launch target |
|---|---|
| Rules / fundamentals | ~250 |
| Mate in 1 / 2 / 3 | ~600 |
| Tactics by motif (30+ themes x ~60 each) | ~2,000 |
| Mixed tactics (by rating) | 3,000+ (from the Lichess DB) |
| Opening lines and traps | ~400 |
| Strategy | ~300 |
| Endgames | ~400 |

## 6. Ordering inside a topic

Order each topic list like a problem set:
1. The concept lesson (short text + diagram).
2. 3-5 *guided* problems (with hints and reasoning shown).
3. 10-20 *practice* problems sorted by rating (easy to hard).
4. A *challenge set* with mixed motifs.
5. A *review set* spaced-repetition queue of problems the user failed.
