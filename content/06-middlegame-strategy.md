# Middlegame Strategy

Tactics decide the game when a shot exists. Strategy tells you what to do when none exists. Strategy problems are harder to auto-grade, so use multiple-choice ("Which plan is best?") or engine-validated "best move" problems with an explanation.

## 1. Evaluating a position (a checklist, L2+)

1. **Material** (count it, including promotion chances).
2. **King safety** (castled? pawn shield? open lines near the king?).
3. **Piece activity** (which pieces are active or passive? which is your worst piece?).
4. **Pawn structure** (weaknesses, passed pawns, majorities, open files).
5. **Space and control of key squares.**
6. **Development lead and initiative.**
7. **Threats**: yours and your opponent's.

Steinitz's principle: **a player with an advantage must attack, or the advantage may evaporate.** The side with the worse position should defend actively and look for counter-chances.

## 2. Piece play

| Concept | Core idea |
|---|---|
| **Outpost** | A square on the opponent's half that cannot be attacked by an enemy pawn, ideal for a knight (e.g. a knight on d5 with a pawn on c4/e4 supporting it) |
| **Good vs bad bishop** | A bishop is "bad" when its own pawns stand on its colour and block it. Put pawns on the opposite colour. |
| **Bishop pair** | Two bishops are strong in open positions; modest advantage (~0.5 pawn) |
| **Knight vs bishop** | Knights prefer closed positions and outposts; bishops prefer open positions and play on both flanks |
| **Rook on an open file** | Rooks belong on open or semi-open files; double them to penetrate |
| **Rook on the 7th rank** | Attacks pawns and confines the king; very strong |
| **Queen activity** | Avoid early adventures; use the queen to coordinate attack and defence |
| **Trading pieces** | Trade when ahead in material, when you are cramped (to relieve it), or to remove a key defender. Avoid trading your active pieces for passive ones. |
| **Worst piece** | Improve your worst-placed piece: this is a reliable plan when you don't know what to do |

## 3. Pawn structure

The pawn structure determines the plan. Learn the structure, then the plan.

| Structure | Typical features | Typical plan |
|---|---|---|
| **Isolated queen pawn (IQP)** | A d-pawn with no neighbours on the c- and e-files | Side with the IQP: active pieces, attack. Opponent: blockade d4/d5, trade pieces, play for the endgame. |
| **Hanging pawns** | Two adjacent pawns (e.g. c5 and d5) on semi-open files without pawns next to them | Dynamic: they can advance or become weak targets |
| **Carlsbad structure** | White pawns on d4/e3 vs Black pawns on c6/d5 (White's c-pawn and Black's e-pawn have been exchanged, typical of the Queen's Gambit Exchange) | White: **minority attack** (b2-b4-b5 to create a weakness on c6). Black: trade pieces, kingside play with ...Ne4/...f5, or the ...c5 break. |
| **Maroczy Bind** | White pawns on c4 and e4 against a Sicilian | Clamps d5; Black needs piece activity and breaks like ...b5 or ...f5 |
| **Pawn chain (e.g. French)** | Interlocked pawns on e5/d4 vs e6/d5 | Attack the **base of the chain**: White with f4/c4, Black with ...c5 and ...f6 |
| **Stonewall** | Pawns on c6-d5-e6-f5 for Black (or c3-d4-e3-f4 for White) | Strong e5 or e4 outpost for a knight; bad light-squared bishop |
| **Hedgehog** | Black pawns on a6, b6, d6, e6 with a compact set-up | Flexible; waits for the right moment to break with ...b5 or ...d5 |
| **Open centre** | No central pawns | Tactics; lead in development and king safety matter most |
| **Closed centre** | Locked central pawns | Flank play: pawn storms, knight manoeuvres |

Pawn weaknesses to recognise: **isolated, doubled, backward**, and **pawn islands**. Strengths: **passed pawn**, **protected passed pawn**, **pawn majority**.

## 4. King safety and attack

- Castling side matters: **same-side castling** is a slow manoeuvring battle; **opposite-side castling** tends to be a race of pawn storms.
- Keep pawns in front of your king; every pawn move near the king creates weaknesses.
- Attack with *pieces*, not just pawns. Typical attackers: queen + knight, queen + bishop on the long diagonal, rook lifts.
- Don't attack if you don't have enough pieces near the king; count the attackers vs. the defenders.
- Defensive technique: trade the attacker's best pieces, create luft, counter-attack in the centre (the classic response to a flank attack is a central break).

## 5. Planning

Typical plans by situation:
- **Open file:** double rooks, invade on the 7th.
- **Weak square (hole):** place a knight there.
- **Weak pawn:** attack it with more pieces than the opponent can defend with.
- **Space advantage:** avoid trading pieces; restrict the opponent.
- **Cramped position:** trade pieces and prepare a pawn break.
- **Minority attack:** with fewer pawns on a flank, advance them to create a weakness.
- **Prophylaxis:** ask "what does my opponent want to do?" and stop it (a concept that separates club players from strong players).
- **Pawn breaks:** the main way to change a structure; learn the standard breaks for each structure (e.g. ...c5 and ...e5 in the Queen's Gambit, f4 in the Advance French, ...b5 in the Sicilian).

## 6. Problem formats for strategy

1. **Best plan (multiple choice):** four candidate plans, one is best (engine-verified).
2. **Best move (engine-verified):** a position with a clear positional move (Stockfish gap > 100 cp).
3. **Evaluate:** "Who is better and why?" (White / Black / equal) + reason.
4. **Pawn break:** choose the right pawn break.
5. **Piece placement:** where should the knight/rook go?
6. **Identify the structure:** name the pawn structure, then pick the plan.
7. **Trade or not?** Would you trade these pieces?

## 7. Known classic heuristics

- "Knights on the rim are dim."
- "Rooks belong on open files."
- "When the centre is closed, attack on the wings; when the wing attack is premature, hit the centre."
- "Don't hurry; improve your position before breaking."
- "Passed pawns must be pushed, but support them."
- Use these as discussion aids, not absolute laws.
