/**
 * Opening catalogue from `05-openings.md` section 4 (lines machine-validated there,
 * and re-verified here by `npm run verify`). Used by the interactive
 * Opening Explorer in the Openings lesson.
 */

export type OpeningLevel = "L1" | "L2" | "L3" | "L4";

export interface Opening {
  id: string;
  name: string;
  eco: string;
  level: OpeningLevel;
  moves: string[];
  idea: string;
}

export const OPENINGS: Opening[] = [
  // ---- Level L1 ----
  { id: "italian", name: "Italian Game (Giuoco Piano)", eco: "C50–C54", level: "L1",
    moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "c3", "Nf6", "d4", "exd4", "cxd4", "Bb4+"],
    idea: "Fast development, pressure on f7, central pawn break d4." },
  { id: "fried-liver", name: "Two Knights: Fried Liver Attack", eco: "C57", level: "L1",
    moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Nf6", "Ng5", "d5", "exd5", "Nxd5", "Nxf7", "Kxf7", "Qf3+", "Ke6", "Nc3"],
    idea: "Sharp attacking line. Black can avoid it with 5...Na5 instead of 5...Nxd5." },
  { id: "scotch", name: "Scotch Game", eco: "C44–C45", level: "L1",
    moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Nxd4"],
    idea: "Open the centre immediately; easy-to-understand piece play." },
  { id: "scandinavian", name: "Scandinavian Defence", eco: "B01", level: "L1",
    moves: ["e4", "d5", "exd5", "Qxd5", "Nc3", "Qa5"],
    idea: "Black challenges e4 immediately; simple plan to develop with tempo." },
  { id: "london", name: "London System", eco: "D00–D02 / A45–A46", level: "L1",
    moves: ["d4", "d5", "Bf4", "Nf6", "e3", "c5", "c3", "Nc6", "Nd2", "e6", "Ngf3", "Bd6", "Bg3", "O-O", "Bd3"],
    idea: "Low-theory system: same setup against almost everything." },

  // ---- Level L2 ----
  { id: "evans", name: "Evans Gambit", eco: "C51–C52", level: "L2",
    moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "b4"],
    idea: "Sacrifice a pawn for rapid development and a big centre." },
  { id: "petrov", name: "Petrov Defence", eco: "C42–C43", level: "L2",
    moves: ["e4", "e5", "Nf3", "Nf6", "Nxe5", "d6", "Nf3", "Nxe4", "d4"],
    idea: "Symmetrical and solid for Black. Do NOT play 3...Nxe4? (see Petrov trap)." },
  { id: "alapin", name: "Sicilian: Alapin Variation", eco: "B22", level: "L2",
    moves: ["e4", "c5", "c3", "Nf6", "e5", "Nd5", "d4", "cxd4", "Nf3"],
    idea: "Build a big centre and avoid the sharpest Sicilian theory." },
  { id: "smith-morra", name: "Sicilian: Smith–Morra Gambit", eco: "B21", level: "L2",
    moves: ["e4", "c5", "d4", "cxd4", "c3", "dxc3", "Nxc3"],
    idea: "Gambit a pawn for development and open lines." },
  { id: "french-advance", name: "French Defence: Advance", eco: "C02", level: "L2",
    moves: ["e4", "e6", "d4", "d5", "e5", "c5", "c3", "Nc6", "Nf3"],
    idea: "Space for White; Black attacks the d4 pawn-chain base." },
  { id: "french-classical", name: "French Defence: Classical", eco: "C11–C14", level: "L2",
    moves: ["e4", "e6", "d4", "d5", "Nc3", "Nf6", "Bg5", "Be7"],
    idea: "Solid piece play; central tension." },
  { id: "caro-classical", name: "Caro–Kann: Classical", eco: "B18–B19", level: "L2",
    moves: ["e4", "c6", "d4", "d5", "Nc3", "dxe4", "Nxe4", "Bf5", "Ng3", "Bg6"],
    idea: "Solid structure; the light-squared bishop develops outside the pawn chain." },
  { id: "caro-advance", name: "Caro–Kann: Advance", eco: "B12", level: "L2",
    moves: ["e4", "c6", "d4", "d5", "e5", "Bf5"],
    idea: "White gains space; Black develops the bishop before playing ...e6." },
  { id: "qgd", name: "Queen's Gambit Declined", eco: "D30–D69", level: "L2",
    moves: ["d4", "d5", "c4", "e6", "Nc3", "Nf6", "Bg5", "Be7", "e3", "O-O"],
    idea: "Classic solid defence; learn the Carlsbad structure from it." },
  { id: "qga", name: "Queen's Gambit Accepted", eco: "D20–D29", level: "L2",
    moves: ["d4", "d5", "c4", "dxc4", "Nf3", "Nf6", "e3", "e6", "Bxc4", "c5"],
    idea: "Black takes the pawn and gives it back for free development." },
  { id: "slav", name: "Slav Defence", eco: "D10–D19", level: "L2",
    moves: ["d4", "d5", "c4", "c6", "Nf3", "Nf6", "Nc3", "dxc4"],
    idea: "Solid; keeps the light-squared bishop active." },

  // ---- Level L3 ----
  { id: "ruy-lopez", name: "Ruy Lopez (Closed, main line)", eco: "C84–C99", level: "L3",
    moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "a6", "Ba4", "Nf6", "O-O", "Be7", "Re1", "b5", "Bb3", "d6", "c3", "O-O", "h3"],
    idea: "Long-term pressure on e5 and the c6-knight; rich strategic play." },
  { id: "scheveningen", name: "Sicilian: Scheveningen", eco: "B80–B89", level: "L3",
    moves: ["e4", "c5", "Nf3", "e6", "d4", "cxd4", "Nxd4", "Nf6", "Nc3", "d6"],
    idea: "Compact pawn structure (pawns on d6/e6) with a flexible set-up." },
  { id: "winawer", name: "French Defence: Winawer", eco: "C15–C19", level: "L3",
    moves: ["e4", "e6", "d4", "d5", "Nc3", "Bb4"],
    idea: "Pin the knight; double-edged pawn-structure fights." },
  { id: "pirc", name: "Pirc Defence", eco: "B07–B09", level: "L3",
    moves: ["e4", "d6", "d4", "Nf6", "Nc3", "g6"],
    idea: "Hypermodern: let White build a centre, then attack it." },
  { id: "alekhine", name: "Alekhine's Defence", eco: "B02–B05", level: "L3",
    moves: ["e4", "Nf6", "e5", "Nd5", "d4", "d6"],
    idea: "Provoke White's pawns forward, then attack them." },
  { id: "nimzo", name: "Nimzo–Indian Defence", eco: "E20–E59", level: "L3",
    moves: ["d4", "Nf6", "c4", "e6", "Nc3", "Bb4"],
    idea: "Pin the c3-knight and fight for e4; doubled-pawn structures." },
  { id: "queens-indian", name: "Queen's Indian Defence", eco: "E12–E19", level: "L3",
    moves: ["d4", "Nf6", "c4", "e6", "Nf3", "b6"],
    idea: "Control e4 with a fianchettoed bishop." },
  { id: "catalan", name: "Catalan Opening", eco: "E01–E09", level: "L3",
    moves: ["d4", "Nf6", "c4", "e6", "g3", "d5", "Bg2"],
    idea: "Long-diagonal pressure; very positional." },
  { id: "dutch", name: "Dutch Defence", eco: "A80–A99", level: "L3",
    moves: ["d4", "f5"],
    idea: "Fight for e4 immediately; unbalancing, kingside-oriented." },
  { id: "english", name: "English Opening", eco: "A10–A39", level: "L3",
    moves: ["c4", "e5", "Nc3", "Nf6", "Nf3", "Nc6", "g3"],
    idea: "Flank opening: control d5 and play a reversed Sicilian." },
  { id: "reti", name: "Reti Opening", eco: "A04–A09", level: "L3",
    moves: ["Nf3", "d5", "c4"],
    idea: "Hypermodern: control the centre from the flanks." },

  // ---- Level L4 ----
  { id: "berlin", name: "Ruy Lopez: Berlin Defence", eco: "C65–C67", level: "L4",
    moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "Nf6", "O-O", "Nxe4", "d4", "Nd6", "Bxc6", "dxc6", "dxe5", "Nf5", "Qxd8+", "Kxd8"],
    idea: "Solid queenless endgame where Black has the bishop pair; very hard to beat." },
  { id: "najdorf", name: "Sicilian: Najdorf", eco: "B90–B99", level: "L4",
    moves: ["e4", "c5", "Nf3", "d6", "d4", "cxd4", "Nxd4", "Nf6", "Nc3", "a6"],
    idea: "Flexible, ambitious counter-attacking system for Black." },
  { id: "dragon", name: "Sicilian: Dragon", eco: "B70–B79", level: "L4",
    moves: ["e4", "c5", "Nf3", "d6", "d4", "cxd4", "Nxd4", "Nf6", "Nc3", "g6"],
    idea: "Fianchetto bishop on the long diagonal; opposite-side castling attacks." },
  { id: "kid", name: "King's Indian Defence", eco: "E60–E99", level: "L4",
    moves: ["d4", "Nf6", "c4", "g6", "Nc3", "Bg7", "e4", "d6", "Nf3", "O-O", "Be2", "e5"],
    idea: "Let White take the centre, then strike with ...e5 and kingside attack." },
  { id: "grunfeld", name: "Grünfeld Defence", eco: "D70–D99", level: "L4",
    moves: ["d4", "Nf6", "c4", "g6", "Nc3", "d5"],
    idea: "Attack the white centre from a distance with pieces and ...c5." },
  { id: "benoni", name: "Benoni Defence (Modern)", eco: "A60–A79", level: "L4",
    moves: ["d4", "Nf6", "c4", "c5", "d5", "e6", "Nc3", "exd5", "cxd5", "d6"],
    idea: "Asymmetrical structure: Black gets queenside play, White gets e4-e5." },
];
