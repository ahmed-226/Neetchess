# Endgames

Endgames reward **precise knowledge**. Most of this content is theory that can be checked against a tablebase, so accuracy is verifiable.

> **Verification tip:** For any position with 7 pieces or fewer, confirm results (win/draw/loss and best moves) with the Lichess tablebase API (`https://tablebase.lichess.ovh`) or a Syzygy tablebase before publishing.

## 1. Learning order

| Level | Topics |
|---|---|
| L1 | K+Q vs K, K+R vs K, simple K+P vs K, rule of the square |
| L2 | Opposition, key squares, outside passed pawn, promotion |
| L3 | Lucena, Philidor, rook behind passed pawns, minor-piece basics |
| L4 | Zugzwang, triangulation, fortress, Vancura, wrong-coloured bishop, Q vs pawn on 7th |
| L5 | Complex rook, queen and minor piece endings; practical technique |

## 2. General principles

1. **The king is a fighting piece** in the endgame; centralise it.
2. **Passed pawns** are the main weapon; push them with king support.
3. **Create a passed pawn** (or an outside passed pawn) to overload the defender.
4. **Rooks belong behind passed pawns** (Tarrasch's rule), yours or the opponent's.
5. **Activity beats material** in many rook endings; passive defence loses.
6. **Don't rush:** use all the time you have to improve before committing.
7. **Know when to trade:** when ahead, trade pieces (not pawns); when behind, trade pawns (not pieces).
8. **Count tempos** exactly.

## 3. King and pawn endings

### 3.1 Rule of the square
A pawn can't be stopped by the enemy king if the king cannot step into the "square" (the square whose side is the distance from the pawn to its promotion square), taking into account whose turn it is. Teach with diagrams.

### 3.2 Opposition
- **Direct opposition:** kings face each other with one square between them; the side *not* to move holds the opposition.
- **Distant opposition:** same, with an odd number of squares between them on a file/rank.
- **Diagonal opposition:** analogous on diagonals.
- The side with the opposition can force the enemy king back and gain a key square.

### 3.3 Key squares
- If the attacking king reaches a **key square**, the pawn promotes regardless of whose move it is.
- For a pawn on the 2nd-4th rank (from the attacker's side), the key squares are the three squares two ranks directly in front of it (e.g. e4 pawn: d6, e6, f6).
- For pawns further advanced, the set of key squares grows; use tablebase-verified diagrams to teach them.
- **Rook pawns (a and h) are special:** a defender whose king reaches the corner in front of the pawn draws.

### 3.4 Other pawn-ending themes
- **Outside passed pawn** (decoys the enemy king away).
- **Triangulation:** losing a tempo with the king to transfer the move to the opponent.
- **Zugzwang** and **mutual zugzwang**.
- **Pawn breakthrough** (3 pawns vs 3 pawns: sacrifice to create a passed pawn).
- **Protected passed pawn.**

## 4. Rook endings (the most common practical endgame)

| Position | Result | Idea |
|---|---|---|
| **Lucena** | Win | Pawn on the 7th, king in front of the pawn on the 8th, defending king cut off by at least one file. The winning method is to "build a bridge": the rook goes to the 4th rank and shields the king from checks. |
| **Philidor** | Draw | The defender keeps the rook on the 3rd rank (from the defender's side) to keep the attacking king from advancing; once the pawn moves to that rank the rook goes to the back rank and gives checks from behind. |
| **Rook behind the passed pawn** | Typically good for the owner | Keeps full activity, no matter how far the pawn advances. |
| **Active rook / cutting off the king** | Key principle | Cut the enemy king off along a file or rank. |
| **Vancura** | Draw | A rook endgame with a rook pawn (a/h) where the defender's rook attacks the pawn from the side; known drawing technique. *(Verify diagram and details with a tablebase before publishing.)* |
| **Rook + extra pawn on the same wing** | Often a draw | Many 4 vs 3 and 3 vs 2 same-side positions are drawn with correct defence. |

## 5. Minor-piece endings

- **Bishop vs knight:** bishops are better in open positions with pawns on both sides; knights are better in closed positions and when pawns are on one side only.
- **Same-coloured bishops:** the side with the better bishop and structure wins pawns; bad bishop on the same colour as its pawns can be passive.
- **Opposite-coloured bishops:** very drawish; one extra pawn is usually not enough, although two passed pawns (especially far-advanced, well-separated ones) may win.
- **Wrong-coloured bishop + rook pawn:** a draw if the defending king reaches the corner (the bishop doesn't control the promotion square).
- **Two knights vs pawn**, **B+N vs K**: see `03-checkmate-patterns.md`.

## 6. Queen and other endings

- **Queen vs pawn on the 7th:** the queen wins against knight/central pawns (b, d, e, g) when the attacking king is close enough; the defender can usually draw with a rook pawn or bishop pawn (a, c, f, h) via stalemate tricks, if the attacking king is far away. *(Verify the exact conditions with the tablebase before building problems.)*
- **Queen vs rook:** a long technical win in theory; the defender builds a fortress or uses checks and forks.
- **Rook + bishop vs rook:** generally a draw with correct defence.
- **Queen + pawn vs queen:** perpetual check is a major drawing resource.
- **Fortress:** a drawn setup even when the opponent has extra material.

## 7. Problem types

1. **Win or draw?** (verified by the tablebase.)
2. **Find the only winning move** (opposition, key square, correct king step).
3. **Execute the technique** (multi-step: e.g. promote the pawn using the correct king path; auto-grade against the tablebase).
4. **Find the drawing resource** (stalemate trick, fortress, perpetual).
5. **Count the tempos** ("who wins the pawn race?").
6. **Theory recall:** name the position (Lucena, Philidor...).
