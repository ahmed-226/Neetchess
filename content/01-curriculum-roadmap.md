# Curriculum Roadmap

An ordered path, like NeetCode's roadmap: each module unlocks the next. "Target problems" is a recommended minimum so that each pattern is practised until it becomes automatic.

## Prerequisite graph (simplified)

```
Rules -> Piece values -> Check/Mate/Stalemate -> Mate in 1
  -> Captures & Hanging pieces -> Basic tactics (fork, pin, skewer)
    -> Mating patterns -> Combined tactics -> Calculation
Opening principles -> First repertoire -> Structures -> Strategy
Basic mates (KQ, KR) -> Pawn endgames -> Rook endgames -> Minor-piece endgames
```

## Level 0: Absolute beginner (< 600)

| Module | Topics | Target problems |
|---|---|---|
| 0.1 Board and moves | Board setup, how each piece moves, capture rules | 20 |
| 0.2 Special rules | Castling, en passant, promotion | 20 |
| 0.3 Check, checkmate, stalemate | Recognise each; get out of check | 30 |
| 0.4 Piece values | Trades: is this exchange good? | 20 |
| 0.5 Hanging pieces | Which piece is undefended? Take it; don't leave yours | 40 |
| 0.6 Mate in 1 | Back rank, queen mates, rook mates | 60 |
| 0.7 Basic notation | Read and write SAN | 15 |

## Level 1: Beginner (600-1000)

| Module | Topics | Target problems |
|---|---|---|
| 1.1 Checks, captures, threats | The CCT habit; look at every check, capture, threat | 50 |
| 1.2 Forks | Knight, pawn, queen, king forks | 60 |
| 1.3 Pins | Absolute vs relative; exploiting pins | 50 |
| 1.4 Skewers | Rook, bishop, queen | 40 |
| 1.5 Mate in 2 | Ladder, queen + king, back rank | 60 |
| 1.6 Opening principles and traps | Scholar's mate defence, Legal's mate, Fool's mate | 30 |
| 1.7 Basic endgames | K+Q vs K, K+R vs K, K+P vs K (rule of the square) | 30 |
| 1.8 First repertoire | One system as White, one reply to 1.e4 / 1.d4 | 40 |

## Level 2: Novice (1000-1400)

| Module | Topics | Target problems |
|---|---|---|
| 2.1 Discovered attacks and double check | Discovered check, discovered attack | 50 |
| 2.2 Removing the defender / Deflection / Decoy | | 80 |
| 2.3 Overloading, Interference, X-ray | | 60 |
| 2.4 Zwischenzug (in-between moves), Desperado | | 40 |
| 2.5 Trapped pieces | | 30 |
| 2.6 Named mating patterns | Smothered, Arabian, Anastasia, Boden, Hook, Greek gift | 80 |
| 2.7 Mate in 3 | | 40 |
| 2.8 Pawn endgames | Opposition, key squares, outside passed pawn | 50 |
| 2.9 Basic strategy | Open files, outposts, weak squares, development lead | 40 |
| 2.10 Opening traps and ideas | | 40 |

## Level 3: Intermediate (1400-1800)

| Module | Topics | Target problems |
|---|---|---|
| 3.1 Combination calculation | 3-5 move forcing lines, candidate moves | 120 |
| 3.2 Attacking the king | Greek gift, Lasker's double bishop sacrifice, open-file attacks | 80 |
| 3.3 Pawn structures | Isolated pawn, hanging pawns, Carlsbad, Maroczy, Stonewall | 50 |
| 3.4 Good vs bad bishop, minor piece trades | | 40 |
| 3.5 Rook endgames | Lucena, Philidor, rook behind passed pawn, active rook | 60 |
| 3.6 Minor piece endgames | Same-colour bishops, opposite-coloured bishops, N vs B | 40 |
| 3.7 Prophylaxis and planning | | 40 |
| 3.8 Repertoire depth | | 80 |

## Level 4: Advanced (1800-2200)

| Module | Topics | Target problems |
|---|---|---|
| 4.1 Deep calculation | 5+ move lines, quiet moves, sacrifices | 150 |
| 4.2 Dynamic play | Initiative, exchange sacrifice, piece activity over material | 60 |
| 4.3 Advanced structures | Dynamic imbalances, pawn breaks, hedgehog, Benoni, KID | 60 |
| 4.4 Endgame technique | Zugzwang, triangulation, fortress, Q vs R, R+B vs R | 80 |
| 4.5 Theoretical endgames | Vancura, wrong-coloured bishop, Q vs pawn on the 7th | 40 |
| 4.6 Opening theory | Main lines, novelties, transpositions | 100 |

## Level 5: Expert (2200+)

| Module | Topics |
|---|---|
| 5.1 Study-like tactics and deep sacrifices | Calculation under pressure |
| 5.2 Complex endgames | Practical technique in drawn/won positions |
| 5.3 Opening preparation | Repertoire building and prep |
| 5.4 Game analysis | Annotate your own games; compare with engine |

## Mixed training modes (like LeetCode contests / daily problem)

- **Daily puzzle** (any theme at the user's level).
- **Timed set**: 10 puzzles in 10 minutes.
- **Puzzle Rush / survival**: progressively harder, 3 strikes.
- **Spaced repetition**: failed puzzles return after 1, 3, 7, 21 days.
- **Theme weakness detector**: recommend themes with the lowest success rate.
- **Mock "interview"**: mixed 20-problem test calibrating rating.
