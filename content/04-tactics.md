# Tactics (the core pillar)

A **tactic** is a short forcing sequence that wins material, delivers checkmate or forces a draw. Tactics are the largest category on any chess training site, comparable to Arrays/Strings on LeetCode.

> Sample positions marked `[T##]` are in `09-sample-problem-bank.md` and are engine-verified.

## 0. The tactical thinking process (teach first)

1. **What changed?** Look at the opponent's last move. What does it threaten? What did it uncover or leave undefended?
2. **Checks, Captures, Threats (CCT):** list all forcing moves for both sides.
3. **Look for loose pieces:** a piece that is undefended, or defended only by a more valuable piece.
4. **Look at the king:** is the enemy king exposed? Is yours?
5. **Calculate the forcing line to the end.** Count the material at the end, not in the middle.
6. **Blunder check before you move:** after my move, can the opponent capture something, give a check, or make a bigger threat?

Key vocabulary: **forcing move** (check, capture, threat), **sacrifice** (giving material for a larger gain), **combination** (a forced sequence with a sacrifice), **quiet move** (a non-forcing move in a tactic that sets up an unstoppable threat), **luft** (escape square for the king).

---

## 1. Basic tactics (L0-L2)

### 1.1 Hanging pieces and free captures (L0)
- **Definition:** an undefended piece can be captured for free. Equally, a piece defended only by a more valuable piece can be won (e.g. a pawn defended only by the queen).
- **Spot it:** count attackers and defenders. If attackers outnumber defenders or the cheapest attacker is worth less than the target, capturing is good.
- **Problems:** "Which pieces are hanging?", "Win material", "Is the capture safe?" `[T02]`
- **Lichess tag:** `hangingPiece`

### 1.2 Forks (L1)
- **Definition:** one piece attacks two or more enemy pieces at once, so only one can be saved.
- **Piece types:**
  - **Knight fork:** especially dangerous (knights attack eight squares, and nothing blocks them). The "family fork" attacks king and queen (and often a rook). `[T06]`
  - **Pawn fork:** a pawn move attacks two pieces.
  - **Queen fork**, **bishop fork**, **rook fork**, **king fork** (king can fork pieces too, mainly in the endgame).
- **Spot it:** look for squares where your piece would attack two pieces and cannot be captured. Forks that involve **check** are the strongest because the opponent has to respond to the check.
- **Defence:** keep pieces on squares not attackable by a single knight/pawn move; watch "fork squares".
- **Lichess tag:** `fork`

### 1.3 Pins (L1)
- **Absolute pin:** the pinned piece cannot legally move because it shields the king.
- **Relative pin:** the pinned piece can legally move but would expose a more valuable piece (e.g. the queen) behind it.
- **How to exploit:** attack the pinned piece again (with a pawn, if possible), pile up attackers, or ignore the pinned piece's "defence" because it can't really defend. `[T08]`
- **Spot it:** line up a bishop/rook/queen along a line where an enemy piece stands in front of something more valuable.
- **Defence:** break the pin (move the king, interpose, attack the pinning piece, or add defenders).
- **Lichess tag:** `pin`

### 1.4 Skewers (L1)
- **Definition:** the reverse of a pin: a valuable piece is attacked first and must move, exposing a lesser piece behind it to capture. `[T07]`
- **Typical examples:** a rook or bishop checks the king and wins the queen or rook behind it.
- **Lichess tag:** `skewer`

### 1.5 Discovered attacks and discovered checks (L2)
- **Definition:** a piece moves out of the way and uncovers an attack by a piece behind it. The moving piece can make a threat of its own, so two things are attacked at the same time. `[T10]`
- **Discovered check** is the strongest because the opponent must answer the check, leaving the moving piece free to capture or attack anything.
- **Double check:** both the moved piece and the uncovered piece give check at the same time. The only defence is to move the king. This makes it one of the most powerful tactical weapons; double check often leads to mate.
- **Lichess tags:** `discoveredAttack`, `doubleCheck`

---

## 2. Intermediate tactics (L2-L3)

### 2.1 Removing the defender (capturing the defender) (L2)
- Eliminate or distract the piece that protects a target, then take the target. Typical: capture the defender with a piece that can't be recaptured profitably.
- **Lichess tag:** `capturingDefender`

### 2.2 Deflection (L2)
- Force a defender to leave its post (often by a sacrifice or a check) so a key square or piece is left undefended.
- **Lichess tag:** `deflection`

### 2.3 Decoy / Attraction (L2)
- Lure a piece (often the king or queen) onto a bad square, where it can be forked, pinned or mated. A sacrifice is common.
- **Lichess tag:** `attraction`

### 2.4 Overloading (L2)
- One defender has two jobs; when it performs one, the other is left undefended. `[T11]`
- Typical: a back-rank defender that also guards another piece.

### 2.5 Interference (L3)
- Place a piece on a line between two enemy pieces that depend on each other for protection or coordination, breaking their connection.
- **Lichess tag:** `interference`

### 2.6 X-ray (L3)
- A piece "sees through" another piece along a line: a rook behind a queen defends squares through it, or a bishop attacks through a pinned/exchanged piece.
- **Lichess tag:** `xRayAttack`

### 2.7 Clearance (L3)
- Move or sacrifice a piece to vacate a square or line needed by another piece.
- **Lichess tag:** `clearance`

### 2.8 Zwischenzug / in-between move (L2-L3)
- Instead of making the "expected" recapture, insert a stronger forcing move (a check or a bigger threat) first.
- **Lichess tag:** `intermezzo`

### 2.9 Trapped piece (L2)
- A piece (often a bishop or knight, or a queen that has wandered) has no safe squares and gets captured. Typical trap squares: a bishop that takes a poisoned pawn on a7/h7, a knight on the rim, the queen deep in enemy territory.
- **Lichess tag:** `trappedPiece`

### 2.10 Desperado (L3)
- A piece that is about to be lost captures as much as possible before it is taken ("if I'm lost anyway, take something with me").

### 2.11 Quiet moves (L3-L4)
- A non-forcing move (not a check or capture) that creates an unstoppable threat, such as a rook lift or a pawn push that traps a piece.
- **Lichess tag:** `quietMove`

---

## 3. Mating tactics (L2-L4)

See `03-checkmate-patterns.md` for patterns. Typical tactical ingredients:
- **Back-rank weakness:** a king without luft is vulnerable. Deflect or overload its guard. `[T01]`
- **Sacrifice to open the king:** Greek gift, Lasker's double bishop sacrifice, queen sacrifices that lead to smothered mate.
- **Attacking the f2/f7 square** early in the game (the weakest point before castling).
- **Lichess tags:** `mate`, `mateIn1`-`mateIn5`, `backRankMate`, `smotheredMate`, `attackingF2F7`, `exposedKing`, `kingsideAttack`, `queensideAttack`

---

## 4. Special tactical themes (L3-L5)

### 4.1 Promotion tactics
- Push a passed pawn with tempo or sacrifice pieces to promote; underpromotion (knight) can give check or avoid stalemate.
- **Lichess tags:** `promotion`, `underPromotion`, `advancedPawn`

### 4.2 Perpetual check
- A defensive resource: the side that is worse repeatedly gives check so the opponent cannot escape, drawing by repetition.

### 4.3 Stalemate tricks
- A losing side sacrifices pieces to force a stalemate and escape with a draw (very common in K+Q vs K+P and rook-pawn endings).

### 4.4 Windmill
- A rook-and-bishop mechanism (the classic version) that repeatedly gives discovered check while capturing a piece each time. Rare in practice but famous.

### 4.5 Zugzwang
- A position where *any* move worsens the side to move. Mostly an endgame concept (see `07-endgames.md`).
- **Lichess tag:** `zugzwang`

### 4.6 Counter-tactics: defensive moves
- Finding the *only move* that defends. Defensive puzzles are as important as attacking ones.
- **Lichess tag:** `defensiveMove`

---

## 5. Problem-design recommendations

For each motif, create four types of problem:
1. **Spot the motif** ("Which move forks the king and rook?").
2. **Find the best move** (standard puzzle).
3. **Find the mistake** (the opponent just blundered; find the punishing move).
4. **Avoid the tactic** ("White threatens a fork; find the move that prevents it").

Difficulty ladder per motif: 1) one move, one piece; 2) one forcing move then a capture; 3) two forcing moves; 4) hidden motif behind a decoy or quiet move; 5) multiple motifs combined.

## 6. Mapping to the Lichess puzzle themes

Use these tags when importing puzzles from the Lichess database. (Names current as of the date of writing. Check the live list at https://lichess.org/training/themes before the import because it can change.)

`advancedPawn, attraction, backRankMate, capturingDefender, castling, clearance, defensiveMove, deflection, discoveredAttack, doubleCheck, enPassant, exposedKing, fork, hangingPiece, interference, intermezzo, kingsideAttack, mate, mateIn1 ... mateIn5, pin, promotion, queensideAttack, quietMove, sacrifice, skewer, smotheredMate, trappedPiece, underPromotion, xRayAttack, zugzwang`, plus pattern-mate tags (`arabianMate, anastasiaMate, bodenMate, doubleBishopMate, hookMate, vukovicMate, ...`) and phase tags (`opening, middlegame, endgame`, plus piece-specific endgames such as `rookEndgame`, `pawnEndgame`, `bishopEndgame`, `knightEndgame`, `queenEndgame`).
