# Sample Problem Bank (verified)

These 12 problems are fully verified: FEN is valid, every solution move is legal, mates were confirmed with python-chess, and Stockfish (depth 18) confirmed the first move is the top move (or a clear winner / one of equally-winning moves where noted).

Use them as **templates** for the schema in `08-problem-schema-and-data-sources.md`. For volume, import problems from the Lichess puzzle database rather than writing them by hand.

Format: `FEN` is the position with the solver to move. `Solution` is the correct move sequence in SAN, alternating solver / opponent.

## Level 0 (Absolute beginner)

### T01: Back-rank mate in 1
- **Theme:** `backRankMate`
- **To move:** White
- **FEN:** `6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1`
- **Solution:** `Rd8#`
- **Explanation:** The black king is boxed in by its own pawns; the rook delivers check on the back rank and nothing can block or capture.

### T02: Take the undefended queen
- **Theme:** `hangingPiece`
- **To move:** White
- **FEN:** `4k3/8/8/3q4/8/8/8/3RK3 w - - 0 1`
- **Solution:** `Rxd5`
- **Explanation:** The queen on d5 is attacked by the rook and has no defenders. Always ask: what is hanging?

### T03: Smothered mate in 1
- **Theme:** `smotheredMate`
- **To move:** White
- **FEN:** `6rk/6pp/8/4N3/8/8/8/K7 w - - 0 1`
- **Solution:** `Nf7#`
- **Explanation:** The king is smothered by its own rook and pawns; a knight check cannot be blocked or captured.

## Level 1 (Beginner)

### T04: Arabian mate in 1
- **Theme:** `arabianMate`
- **To move:** White
- **FEN:** `7k/R7/5N2/8/8/8/8/K7 w - - 0 1`
- **Solution:** `Rh7#`
- **Explanation:** The rook slides to h7. It is protected by the knight on f6, which also covers g8; the rook covers g7.

### T05: Anastasia's mate in 1
- **Theme:** `anastasiaMate`
- **To move:** White
- **FEN:** `8/4N1pk/8/8/8/8/K7/R7 w - - 0 1`
- **Solution:** `Rh1#`
- **Explanation:** Knight on e7 covers g8 and g6, the pawn on g7 blocks its own king, and the rook checks on the h-file.

### T06: Knight fork on king and rook
- **Theme:** `fork`
- **To move:** White
- **FEN:** `r3k3/8/8/3N4/8/8/PPP5/4K3 w - - 0 1`
- **Solution:** `Nc7+`
- **Explanation:** The knight checks the king and attacks the rook on a8 at the same time. Black must answer the check, so White wins the rook.

### T07: Skewer: king in front of queen
- **Theme:** `skewer`
- **To move:** White
- **FEN:** `3q4/8/8/3k4/8/8/8/R3K3 w - - 0 1`
- **Solution:** `Rd1+`
- **Explanation:** The rook checks the king along the d-file. When the king steps aside, the queen behind it is captured.

### T08: Win a pinned piece
- **Theme:** `pin`
- **To move:** White
- **FEN:** `4k3/p7/2n5/1B1P4/8/8/P7/6K1 w - - 0 1`
- **Solution:** `dxc6`
- **Explanation:** The knight on c6 is pinned to the king by the bishop on b5, so it cannot move. Attack the pinned piece with something less valuable (a pawn) and win it.

### T09: Ladder mate in 2
- **Theme:** `mateIn2`
- **To move:** White
- **FEN:** `7k/8/8/8/8/8/R7/1R4K1 w - - 0 1`
- **Solution:** `Ra7 Kg8 Rb8#`
- **Explanation:** (1.Rb7 works too.) Two rooks alternate on adjacent ranks, each cutting off one rank until the king runs out of room.

## Level 2 (Novice)

### T10: Discovered attack wins the queen
- **Theme:** `discoveredAttack`
- **To move:** White
- **FEN:** `4k3/3q4/8/4N3/8/8/8/4R1K1 w - - 0 1`
- **Solution:** `Nxd7+`
- **Explanation:** Moving the knight uncovers a check from the rook on e1, and the knight captures the queen at the same time.

### T11: Overloaded defender: queen sacrifice
- **Theme:** `overloading`
- **To move:** White
- **FEN:** `3rr1k1/5ppp/8/8/8/8/3Q1PPP/3R2K1 w - - 0 1`
- **Solution:** `Qxd8`
- **Explanation:** The rook on e8 is overloaded: it must guard d8 and the back rank. After 1.Qxd8 Rxd8 2.Rxd8# it is mate; if Black declines, White simply wins a rook with Qxe8+.

### T12: Legal's mate (from the opening)
- **Theme:** `smotheredMate`
- **To move:** White
- **FEN:** `rn1qkbnr/ppp2p1p/3p2p1/4N3/2B1P3/2N5/PPPP1PPP/R1BbK2R w KQkq - 0 6`
- **Solution:** `Bxf7+ Ke7 Nd5#`
- **Explanation:** After Black greedily takes the queen, White sacrifices the bishop to drag the king to e7, then mates with the knight.

## Notes on the verification
- T08: `dxc6` wins the pinned knight cleanly; the engine rates another move equally high, which is fine for a "win material" puzzle but should be tagged `winMaterial`, not "only move".
- T09: `Rb7` also mates in 2. Accept both answers in the checker.
- T10: `Nxd7+` is the only winning move found by Stockfish.
- T11: the main idea is `Qxd8`; if Black declines the sacrifice, White wins a rook.
