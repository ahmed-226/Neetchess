# Fundamentals

## 1. The board
- 8x8 squares, files a-h (left to right from White's view), ranks 1-8.
- Each player has: 1 king, 1 queen, 2 rooks, 2 bishops, 2 knights, 8 pawns.
- A light square is at each player's bottom-right (h1 is light, a1 is dark).
- The queen starts on her own colour: white queen on d1 (light), black queen on d8 (dark).
- White moves first.

## 2. How the pieces move

| Piece | Movement | Notes |
|---|---|---|
| King | One square in any direction | Cannot move into check. Can castle. |
| Queen | Any number of squares horizontally, vertically or diagonally | Most powerful piece |
| Rook | Any number of squares horizontally or vertically | Can castle |
| Bishop | Any number of squares diagonally | Stays on one colour all game |
| Knight | "L" shape: two squares in one direction, one square perpendicular | The only piece that jumps over others |
| Pawn | Forward one square (two from its starting square); captures diagonally forward one square | Cannot move backward; promotes |

All pieces except the knight are blocked by other pieces. A piece captures by moving to the square occupied by an enemy piece (pawns capture differently from how they move).

## 3. Special moves

### Castling
The king moves two squares toward a rook and the rook jumps over to the square beside the king. Castling is allowed only if:
1. Neither the king nor that rook has moved before.
2. No pieces stand between them.
3. The king is **not currently in check**.
4. The king does **not pass through or land on** a square attacked by the enemy. (The rook may pass through an attacked square, for example b1/b8 on queenside castling.)

Kingside = O-O, queenside = O-O-O.

### En passant
If a pawn advances two squares from its starting square and lands beside an enemy pawn, that enemy pawn may capture it as if it had moved only one square. This must be done **immediately on the next move**, or the right is lost.

### Promotion
A pawn reaching the last rank must be promoted to a queen, rook, bishop or knight of its own colour (never a king or a pawn). Promotion to a knight ("underpromotion") is sometimes the best choice, for example to give check or avoid stalemate.

## 4. Check, checkmate, stalemate
- **Check:** the king is attacked. The player must get out of check by (a) moving the king, (b) capturing the attacker, or (c) blocking (not possible against a knight or pawn check).
- **Checkmate:** check with no legal way out. The game ends and the checkmated side loses.
- **Stalemate:** the player to move is *not* in check but has no legal move. The game is a **draw**.
- A king can never be captured; the game ends before that.
- A move that leaves your own king in check is illegal.

## 5. Ways a game ends
Win: checkmate, resignation, opponent runs out of time (unless the winner has no way to checkmate, in which case it is a draw), forfeit.
Draw:
- Stalemate.
- Draw agreement.
- **Threefold repetition:** the same position occurs three times with the same player to move and the same castling and en-passant rights (a player can claim; FIDE makes fivefold repetition automatic).
- **Fifty-move rule:** 50 moves by each side without a capture or pawn move (a player can claim; FIDE makes 75 moves automatic).
- **Insufficient material:** no sequence of legal moves could lead to checkmate (e.g. K vs K, K+B vs K, K+N vs K; K+B vs K+B with bishops on the same colour).
- **Perpetual check** is a draw by repetition, not a separate rule.

## 6. Piece values (guidelines, not rules)

| Piece | Points |
|---|---|
| Pawn | 1 |
| Knight | 3 |
| Bishop | 3 (often slightly more than a knight in open positions) |
| Rook | 5 |
| Queen | 9 |
| King | Priceless (not counted) |

Useful trade knowledge:
- Two minor pieces (6) are usually worth more than a rook plus a pawn (6) in the middlegame.
- The **bishop pair** is typically worth about half a pawn extra.
- **Exchange** = rook for a minor piece (usually a loss of about two points for the side giving the rook).
- Values change with the position: a passed pawn on the 7th rank can be worth more than a rook.
- Always count *what you actually win or lose in the forced sequence*, not a single capture.

## 7. Notation

### Algebraic notation (SAN)
- Piece letters: K, Q, R, B, N (pawns have no letter).
- `x` = capture, `+` = check, `#` = checkmate.
- `O-O` kingside castling, `O-O-O` queenside castling.
- `=Q` promotion (e.g. `e8=Q`).
- Disambiguation when two same pieces can reach the same square: `Nbd2`, `R1e1`.
- Examples: `e4`, `Nf3`, `exd5`, `Qxf7#`, `fxg1=N+`.

### Other formats the site will need
- **FEN:** a one-line description of a position. Six fields: piece placement (rank 8 to rank 1, `/` separated, digits = empty squares), side to move, castling rights, en-passant square, halfmove clock, fullmove number. Starting position: `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1`.
- **PGN:** the standard text format for whole games (headers + SAN moves).
- **UCI:** engine move format, e.g. `e2e4`, `e7e8q`.

## 8. Basic thinking habits (teach from day one)
1. **Blunder check:** before each move, ask "what does my opponent threaten?" and "is anything of mine undefended?"
2. **Checks, Captures, Threats (CCT):** examine all forcing moves first.
3. **Count attackers and defenders** on any piece or square in question.
4. **Play the move, not the plan:** a tactic beats a plan.
5. **Safety first:** king safety, then piece safety, then everything else.

## 9. Problem ideas for this module
- Move-this-piece quiz (click all legal squares).
- Is this check, checkmate or stalemate?
- Can White castle here? (all conditions)
- Which captures are en passant?
- Are these trades good? (piece-value arithmetic)
- Read this SAN and show the position.
