# Checkmate Patterns

## 1. Basic mates with minimal material (L1-L2)

| Material | Can it be forced? | Max moves to mate (perfect play) | Key idea |
|---|---|---|---|
| King + Queen vs King | Yes | 10 | Use the queen to shrink the king's box; avoid stalemate; bring your king close |
| King + Rook vs King | Yes | 16 | Cut off the king, shrink the box, use the "opposition" and rook checks |
| King + 2 Rooks vs King | Yes | Quick | "Ladder" or "lawnmower": the rooks alternate checks on adjacent ranks |
| King + 2 Bishops vs King | Yes | 19 | Drive the king to the edge and corner using both bishops and the king |
| King + Bishop + Knight vs King | Yes | 33 | Drive the king to the corner *of the bishop's colour*; needs the "W manoeuvre" |
| King + 2 Knights vs King | No forced mate | n/a | A mate exists only if the defender blunders |
| King + Bishop vs King, King + Knight vs King | Draw | n/a | Insufficient material |

(Move counts are from tablebase "depth to mate" results.)

**King + Queen technique (outline):**
1. Place the queen a knight's move from the enemy king to restrict it.
2. Walk your king closer while the enemy king is confined.
3. Look for a mate **or** a stalemate. Always check whether the enemy king has a legal move before you play.

**King + Rook technique (outline):**
1. Cut the king off on a rank or file.
2. Shrink the box one line at a time; use the king to gain opposition.
3. Deliver the final check on the edge when kings face each other.

## 2. Named mating patterns

Each pattern needs: a diagram, a description, the key condition, a problem set (mate in 1, then mate in 2, and "find the sacrifice that leads here").

| Pattern | Pieces | Description |
|---|---|---|
| Back-rank mate | Rook or queen | The king is trapped on its first rank by its own pawns. A rook or queen checks along the rank. |
| Smothered mate | Knight | The king is surrounded by its own pieces and a knight checks. |
| Arabian mate | Rook + knight | Rook next to a king in the corner, protected by a knight. Both cut off the escape squares. |
| Anastasia's mate | Rook (or queen) + knight | The knight covers escape squares and a rook/queen delivers check along a file or rank. The king is blocked by its own pawn on the adjacent file. |
| Boden's mate | Two bishops | Bishops cross-fire along two diagonals; the king is usually on c1/c8 hemmed in by its own pieces. |
| Double-bishop mate | Two bishops | Two bishops on adjacent diagonals trap a king on the edge. |
| Hook mate | Rook + knight + pawn | A rook checks, supported by a knight, which is protected by a pawn, and the king's own pawn blocks an escape. |
| Epaulette mate | Queen (or rook) | The king is flanked by its own pieces on both sides, so the queen checks from the front. |
| Opera mate | Rook + bishop | Rook mates on the back rank, with the bishop supporting it or pinning a defender (from Morphy's famous game). |
| Legal's mate | Knight + bishop | A bishop sacrifice drags the king out, then a knight mates (see `05-openings.md`). |
| Scholar's mate | Queen + bishop | Queen + bishop attack f7/f2 within a few moves. |
| Fool's mate | Queen | The quickest mate (Black's queen on h4 after 1.f3 e5 2.g4). |

> Verified examples in `09-sample-problem-bank.md`: T01 (back rank), T03 (smothered), T04 (Arabian), T05 (Anastasia), T09 (ladder), T12 (Legal's).

## 3. Mating attack ideas

Not mates in themselves, but the typical preludes:

- **Greek gift sacrifice (Bxh7+):** bishop sacrifice on h7 (or h2), then Ng5+ and Qh5. It works only when specific conditions hold (a knight ready to land on g5, the queen able to reach h5, and no black defender, such as a knight on f6, that can cover h7 or h5).
- **Lasker's double bishop sacrifice:** bishops on b1/d3 capture h7 and g7 (or similar), often followed by rook and queen assault.
- **Queen sacrifice to open lines** for a smothered mate (Philidor's Legacy).
- **Rook lift** (Ra3-h3) to bring a rook into a kingside attack.
- **Opposite-side castling** pawn storms.
- **Open lines + more attackers than defenders** is the general rule; count attackers/defenders around the king.

## 4. Problem types to include
1. **Mate in 1** (recognise the pattern).
2. **Mate in 2** (check, forcing sequence, quiet move).
3. **Mate in 3** (preferably from real-game-like positions).
4. **Name that mate** (identify the pattern).
5. **Defend the mate** (find the only move that avoids mate in 1/2).
6. **Sacrifice to mate** (give material to reach the mate).
7. **Stalemate trap**: spot that a "natural" move stalemates, find the correct mating move.

## 5. Teaching notes
- Learn mates by *pattern recognition* first, calculation second.
- Always teach the *defender's* view: what move would have prevented it? Typically **luft** (a pawn move that creates an escape square, such as h3 or h6).
- For each named mate, ask "which pieces must be in place?" and "what makes the king immobile?"
