# Chess Training Site: Core Content Pack

This pack is the content backbone for a LeetCode/NeetCode-style chess training site: ordered topics, concept notes, and problem types running from absolute beginner to advanced.

## Files

| File | Purpose |
|---|---|
| `00-README.md` | This overview, and how accuracy was handled |
| `01-curriculum-roadmap.md` | The ordered roadmap: levels, modules, prerequisites, target problem counts |
| `02-fundamentals.md` | Rules, pieces, special moves, draws, notation, piece values |
| `03-checkmate-patterns.md` | Basic mates and named mating patterns |
| `04-tactics.md` | Every tactical motif with definition, how to spot it, and problem ideas |
| `05-openings.md` | Opening principles, classification, validated lines, and traps |
| `06-middlegame-strategy.md` | Pawn structures, piece activity, planning, king safety |
| `07-endgames.md` | Theoretical endgames and technique |
| `08-problem-schema-and-data-sources.md` | Problem data model, tags, difficulty, and where to get thousands of free problems |
| `09-sample-problem-bank.md` | 12 engine-verified problems to use as templates |
| `tools/` | The scripts used to verify puzzles and opening lines (python-chess + Stockfish) |

## Level scheme

| Level | Name | Approx. rating | Goal |
|---|---|---|---|
| L0 | Absolute beginner | < 600 | Rules, simple mates, don't hang pieces |
| L1 | Beginner | 600-1000 | Basic tactics, opening principles, basic mates |
| L2 | Novice | 1000-1400 | Combined tactics, simple endgames, first repertoire |
| L3 | Intermediate | 1400-1800 | Deeper tactics, strategy, rook endgames |
| L4 | Advanced | 1800-2200 | Calculation, positional play, theory |
| L5 | Expert | 2200+ | Deep calculation, technique, preparation |

## How accuracy was handled

- **Machine-verified:** all opening and trap move lines were validated for legality; every puzzle position in the sample bank was checked with python-chess (valid FEN, legal solution, confirmed mates) and Stockfish.
- **Written theory notes** (rules, endgame principles, strategy) come from well-established chess knowledge. They are standard textbook material, but you should still have a strong player or coach spot-check them before launch, because no engine can verify prose.
- **Endgames:** confirm any specific endgame claim you add with the Lichess tablebase (up to 7 pieces) so it is objectively correct.
- **Do not copy** text from books, courses, or paid sites. Facts and moves are free to use; wording and compiled problem sets are copyrighted. Write your own explanations, and use CC0 data (see file 08) for volume.

## Content pillars (like LeetCode categories)

1. Rules and Fundamentals
2. Checkmate Patterns
3. Tactics (the biggest pillar, thousands of problems)
4. Openings
5. Middlegame Strategy
6. Endgames
7. Calculation and Visualization (mixed training)
8. Game Review (find the mistake)
