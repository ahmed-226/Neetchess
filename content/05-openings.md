# Openings: Curriculum and Verified Move Lines

> Every move sequence below was machine-validated for legality with python-chess. Traps were also evaluated with Stockfish. ECO ranges are approximate groupings; for exact ECO codes and names use the Lichess `chess-openings` dataset (see `08-problem-schema-and-data-sources.md`).

## 1. Opening principles (teach these first, L0-L1)

1. **Control the centre** (e4, d4, e5, d5) with pawns and pieces.
2. **Develop pieces quickly**: knights before bishops is a common guideline; each move should bring a new piece into play.
3. **Castle early** to protect the king and connect the rooks.
4. **Don't move the same piece twice** in the opening without a concrete reason.
5. **Don't bring the queen out too early**; it can be chased with tempo.
6. **Don't make unnecessary pawn moves** (especially on the flank) before development.
7. **Connect the rooks and put them on open or semi-open files.**
8. **Check what your opponent's last move threatens** before every move.

Remember: these are guidelines, not laws. A concrete tactic always beats a principle.

## 2. How openings are classified (ECO)

| Volume | Covers |
|---|---|
| A | Flank and irregular openings (English, Reti, Dutch, Benoni, 1.d4 without ...d5/...Nf6 main lines) |
| B | Semi-open games: 1.e4 without 1...e5 (Sicilian, Caro-Kann, Pirc, Alekhine, Scandinavian) |
| C | Open games 1.e4 e5, plus the French Defence |
| D | Closed and semi-closed games 1.d4 d5 (Queen's Gambit, Slav), plus Grunfeld |
| E | Indian defences 1.d4 Nf6 2.c4 e6/g6 (Nimzo, Queen's Indian, King's Indian, Catalan) |

## 3. Suggested learning order

| Level | Focus |
|---|---|
| L0 (<600) | Principles only. Learn Scholar's Mate to defend it, plus Fool's Mate as a warning. |
| L1 (600-1000) | One simple system as White (Italian, Scotch, or London) and one reply to 1.e4 and 1.d4. |
| L2 (1000-1400) | Learn typical traps and the ideas behind your lines (pawn breaks, piece placement). Add a second line vs. each first move. |
| L3 (1400-1800) | Build a repertoire with structure knowledge (Carlsbad, Maroczy, Isolani, Hedgehog, etc.) rather than just moves. |
| L4 (1800+) | Theory depth, prepared novelties, opponent preparation, transposition awareness. |

## 4. Opening line catalogue

Each line is the *starting position of the idea*, not a full theory page. Problem design: ask the learner "what is the next move?" at each node, and "what is the idea of this move?".

### Level L1

#### Italian Game (Giuoco Piano)  _(ECO C50-C54)_
- **Line:** `1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.c3 Nf6 5.d4 exd4 6.cxd4 Bb4+`
- **Idea:** Fast development, pressure on f7, central pawn break d4.

#### Two Knights Defence: Fried Liver Attack  _(ECO C57)_
- **Line:** `1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Ng5 d5 5.exd5 Nxd5 6.Nxf7 Kxf7 7.Qf3+ Ke6 8.Nc3`
- **Idea:** Sharp attacking line. Black can avoid it with 5...Na5 instead of 5...Nxd5.

#### Scotch Game  _(ECO C44-C45)_
- **Line:** `1.e4 e5 2.Nf3 Nc6 3.d4 exd4 4.Nxd4`
- **Idea:** Open the centre immediately; easy-to-understand piece play.

#### Scandinavian Defence  _(ECO B01)_
- **Line:** `1.e4 d5 2.exd5 Qxd5 3.Nc3 Qa5`
- **Idea:** Black challenges e4 immediately; simple plan to develop with tempo.

#### London System  _(ECO D00-D02/A45-A46)_
- **Line:** `1.d4 d5 2.Bf4 Nf6 3.e3 c5 4.c3 Nc6 5.Nd2 e6 6.Ngf3 Bd6 7.Bg3 O-O 8.Bd3`
- **Idea:** Low-theory system: same setup against almost everything.

### Level L2

#### Evans Gambit  _(ECO C51-C52)_
- **Line:** `1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.b4`
- **Idea:** Sacrifice a pawn for rapid development and a big centre.

#### Petrov Defence  _(ECO C42-C43)_
- **Line:** `1.e4 e5 2.Nf3 Nf6 3.Nxe5 d6 4.Nf3 Nxe4 5.d4`
- **Idea:** Symmetrical and solid for Black. Do NOT play 3...Nxe4? (see trap section).

#### Sicilian: Alapin  _(ECO B22)_
- **Line:** `1.e4 c5 2.c3 Nf6 3.e5 Nd5 4.d4 cxd4 5.Nf3`
- **Idea:** Build a big centre and avoid the sharpest Sicilian theory.

#### Sicilian: Smith-Morra Gambit  _(ECO B21)_
- **Line:** `1.e4 c5 2.d4 cxd4 3.c3 dxc3 4.Nxc3`
- **Idea:** Gambit a pawn for development and open lines.

#### French Defence: Advance  _(ECO C02)_
- **Line:** `1.e4 e6 2.d4 d5 3.e5 c5 4.c3 Nc6 5.Nf3`
- **Idea:** Space for White; Black attacks the d4 pawn chain base.

#### French Defence: Classical  _(ECO C11-C14)_
- **Line:** `1.e4 e6 2.d4 d5 3.Nc3 Nf6 4.Bg5 Be7`
- **Idea:** Solid piece play; central tension.

#### Caro-Kann: Classical  _(ECO B18-B19)_
- **Line:** `1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Bf5 5.Ng3 Bg6`
- **Idea:** Solid structure; the light-squared bishop develops outside the pawn chain.

#### Caro-Kann: Advance  _(ECO B12)_
- **Line:** `1.e4 c6 2.d4 d5 3.e5 Bf5`
- **Idea:** White gains space; Black develops the bishop before playing ...e6.

#### Queen's Gambit Declined  _(ECO D30-D69)_
- **Line:** `1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Bg5 Be7 5.e3 O-O`
- **Idea:** Classic solid defence; learn the Carlsbad structure.

#### Queen's Gambit Accepted  _(ECO D20-D29)_
- **Line:** `1.d4 d5 2.c4 dxc4 3.Nf3 Nf6 4.e3 e6 5.Bxc4 c5`
- **Idea:** Black takes the pawn and gives it back for free development.

#### Slav Defence  _(ECO D10-D19)_
- **Line:** `1.d4 d5 2.c4 c6 3.Nf3 Nf6 4.Nc3 dxc4`
- **Idea:** Solid; keeps the light-squared bishop active.

### Level L3

#### Ruy Lopez (Closed, main line)  _(ECO C84-C99)_
- **Line:** `1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 Nf6 5.O-O Be7 6.Re1 b5 7.Bb3 d6 8.c3 O-O 9.h3`
- **Idea:** Long-term pressure on e5 and the c6-knight; rich strategic play.

#### Sicilian Defence: Scheveningen  _(ECO B80-B89)_
- **Line:** `1.e4 c5 2.Nf3 e6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 d6`
- **Idea:** Compact pawn structure (pawns on d6/e6) with a flexible set-up.

#### French Defence: Winawer  _(ECO C15-C19)_
- **Line:** `1.e4 e6 2.d4 d5 3.Nc3 Bb4`
- **Idea:** Pin the knight; double-edged pawn-structure fights.

#### Pirc Defence  _(ECO B07-B09)_
- **Line:** `1.e4 d6 2.d4 Nf6 3.Nc3 g6`
- **Idea:** Hypermodern: let White build a centre, then attack it.

#### Alekhine's Defence  _(ECO B02-B05)_
- **Line:** `1.e4 Nf6 2.e5 Nd5 3.d4 d6`
- **Idea:** Provoke White's pawns forward, then attack them.

#### Nimzo-Indian Defence  _(ECO E20-E59)_
- **Line:** `1.d4 Nf6 2.c4 e6 3.Nc3 Bb4`
- **Idea:** Pin the c3-knight and fight for e4; doubled-pawn structures.

#### Queen's Indian Defence  _(ECO E12-E19)_
- **Line:** `1.d4 Nf6 2.c4 e6 3.Nf3 b6`
- **Idea:** Control e4 with a fianchettoed bishop.

#### Catalan Opening  _(ECO E01-E09)_
- **Line:** `1.d4 Nf6 2.c4 e6 3.g3 d5 4.Bg2`
- **Idea:** Long-diagonal pressure; very positional.

#### Dutch Defence  _(ECO A80-A99)_
- **Line:** `1.d4 f5`
- **Idea:** Fight for e4 immediately; unbalancing, kingside-oriented.

#### English Opening  _(ECO A10-A39)_
- **Line:** `1.c4 e5 2.Nc3 Nf6 3.Nf3 Nc6 4.g3`
- **Idea:** Flank opening: control d5 and play a reversed Sicilian.

#### Reti Opening  _(ECO A04-A09)_
- **Line:** `1.Nf3 d5 2.c4`
- **Idea:** Hypermodern: control the centre from the flanks.

### Level L4

#### Ruy Lopez: Berlin Defence  _(ECO C65-C67)_
- **Line:** `1.e4 e5 2.Nf3 Nc6 3.Bb5 Nf6 4.O-O Nxe4 5.d4 Nd6 6.Bxc6 dxc6 7.dxe5 Nf5 8.Qxd8+ Kxd8`
- **Idea:** Solid queenless endgame where Black has the bishop pair; very hard to beat.

#### Sicilian Defence: Najdorf  _(ECO B90-B99)_
- **Line:** `1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 a6`
- **Idea:** Flexible, ambitious counter-attacking system for Black.

#### Sicilian Defence: Dragon  _(ECO B70-B79)_
- **Line:** `1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 g6`
- **Idea:** Fianchetto bishop on the long diagonal; opposite-side castling attacks.

#### King's Indian Defence  _(ECO E60-E99)_
- **Line:** `1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5`
- **Idea:** Let White take the centre, then strike with ...e5 and kingside attack.

#### Grunfeld Defence  _(ECO D70-D99)_
- **Line:** `1.d4 Nf6 2.c4 g6 3.Nc3 d5`
- **Idea:** Attack the white centre from a distance with pieces and ...c5.

#### Benoni Defence (Modern)  _(ECO A60-A79)_
- **Line:** `1.d4 Nf6 2.c4 c5 3.d5 e6 4.Nc3 exd5 5.cxd5 d6`
- **Idea:** Asymmetrical structure: Black gets queenside play, White gets e4-e5.

## 5. Classic opening traps (all verified)

Traps are excellent beginner content because they teach tactics in context. Always present both sides: how to *set* the trap and how to *avoid* it.

### Fool's Mate (shortest possible game)
- **Moves:** `1.f3 e5 2.g4 Qh4#`
- **Lesson:** Never open the king's diagonal with f- and g-pawn moves.

### Scholar's Mate
- **Moves:** `1.e4 e5 2.Qh5 Nc6 3.Bc4 Nf6 4.Qxf7#`
- **Lesson:** Defend f7 (3...g6 or 3...Qe7) and develop with tempo against the queen.

### Legal's Mate
- **Moves:** `1.e4 e5 2.Nf3 d6 3.Bc4 Bg4 4.Nc3 g6 5.Nxe5 Bxd1 6.Bxf7+ Ke7 7.Nd5#`
- **Lesson:** Pin on the knight/queen: Black grabs the queen but gets mated.

### Blackburne Shilling Gambit
- **Moves:** `1.e4 e5 2.Nf3 Nc6 3.Bc4 Nd4 4.Nxe5 Qg5 5.Nxf7 Qxg2 6.Rf1 Qxe4+ 7.Be2 Nf3#`
- **Lesson:** The greedy 5.Nxf7? walks into a forced smothered-type mate; 5.Bxf7+ is the safe alternative for White.

### Petrov trap
- **Moves:** `1.e4 e5 2.Nf3 Nf6 3.Nxe5 Nxe4 4.Qe2 Nf6 5.Nc6+`
- **Lesson:** After 3...Nxe4? 4.Qe2! Nf6?? 5.Nc6+ is a discovered check that wins the queen on d8.

### Noah's Ark Trap
- **Moves:** `1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 d6 5.d4 b5 6.Bb3 Nxd4 7.Nxd4 exd4 8.Qxd4 c5 9.Qd5 Be6 10.Qc6+ Bd7 11.Qd5 c4`
- **Lesson:** Black traps the white bishop on b3 with pawn moves ...c5-c4.

### Lasker Trap (Albin Counter-Gambit)
- **Moves:** `1.d4 d5 2.c4 e5 3.dxe5 d4 4.e3 Bb4+ 5.Bd2 dxe3 6.Bxb4 exf2+ 7.Ke2 fxg1=N+`
- **Lesson:** Black underpromotes to a knight with check (7...fxg1=N+) and ends up clearly better (about +5 by Stockfish).

### Elephant Trap (QGD)
- **Moves:** `1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Bg5 Nbd7 5.cxd5 exd5 6.Nxd5 Nxd5 7.Bxd8 Bb4+ 8.Qd2 Bxd2+ 9.Kxd2 Kxd8`
- **Lesson:** White's greedy 6.Nxd5? loses a piece.

## 6. Problem types to build from this file

- **Next move quiz:** show a position from a main line; user plays the book move.
- **Spot the mistake:** show a position after a common error and ask for the punishing move (e.g. after 3...Nxe4? in the Petrov).
- **Name the opening:** show a short move list or board; user chooses the name.
- **Pawn break / plan quiz:** "Which pawn breaks does Black use against the e5/d4 chain in the Advance French?" (answer: ...c5 and ...f6.)
- **Avoid the trap:** show a position one move before a trap; user must pick the safe move.
