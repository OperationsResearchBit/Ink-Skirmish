/*
 * CODEX COPY DRAFT — REVIEW ONLY.
 * Not imported by the game. Descriptive text only; no stats, abilities, or combat effects.
 * Keys mirror the canonical names in docs/units/cd.js and docs/units/cm.js.
 */
const UNIT_COPY_DRAFT = Object.freeze({
  "Ink": {
    tagline: "The first mark",
    description: "A spare dark seal: the quiet starting point from which the Codex takes shape.",
    motif: "Single ink mark"
  },
  "Solar": {
    tagline: "A sun in miniature",
    description: "A bright central ring with short rays, like a small sun pressed into the page.",
    motif: "Radiant ring"
  },
  "Turbo": {
    tagline: "Lines in motion",
    description: "A compact mark of slashes and a turning stroke, carrying the energy of a quick sketch.",
    motif: "Speed lines"
  },
  "Thorn": {
    tagline: "A bramble seal",
    description: "Uneven branches meet at sharp points, giving this mark a wild, hand-grown character.",
    motif: "Thorned branch"
  },
  "Extreme": {
    tagline: "Crossed with force",
    description: "Two bold diagonals cross around a small center, making one of the Codex's loudest marks.",
    motif: "Crossed strokes"
  },
  "Align": {
    tagline: "A measured compass",
    description: "Centered guide lines and arrowheads make a precise mark, like a notation on a field map.",
    motif: "Compass lines"
  },
  "Flower": {
    tagline: "A flower in ink",
    description: "Soft, repeating petals form a balanced seal with a distinctly organic silhouette.",
    motif: "Six-petal bloom"
  },
  "Fire": {
    tagline: "A curling flame",
    description: "A single flame curls inward, its uneven outline keeping the drawing lively and imperfect.",
    motif: "Flame curl"
  },
  "Ice": {
    tagline: "A cut of winter",
    description: "Three crossing strokes form a crisp crystalline sign with a cool blue finish.",
    motif: "Ice crystal"
  },
  "Terror": {
    tagline: "An angular warning",
    description: "Pointed strokes gather into a severe mask-like seal, built from sharp angles rather than detail.",
    motif: "Fang mark"
  },
  "Summon": {
    tagline: "A paired sigil",
    description: "Two opposing triangles make a ceremonial mark, like a symbol copied from an old field book.",
    motif: "Twin triangles"
  },
  "Mimic": {
    tagline: "A mirrored pattern",
    description: "Four small diamond-like marks echo one another around an open center.",
    motif: "Mirrored diamonds"
  },
  "Gear": {
    tagline: "A clockwork stamp",
    description: "A round center and radial strokes suggest a carefully assembled mechanical emblem.",
    motif: "Radial gear"
  },
  "Void": {
    tagline: "A ring around nothing",
    description: "Nested circles leave the center open, giving this dark seal a calm, distant feel.",
    motif: "Nested rings"
  },
  "Poison": {
    tagline: "A strange little vial",
    description: "A round seal with paired marks below it reads like a curious alchemist's warning.",
    motif: "Marked flask"
  },
  "Greed": {
    tagline: "An eye for detail",
    description: "An almond-shaped outline surrounds a small center, recalling an old coin or watchful eye.",
    motif: "Eye-shaped seal"
  },
  "Wind": {
    tagline: "A ribbon on the breeze",
    description: "Long curved strokes sweep in one direction, leaving the impression of a passing gust.",
    motif: "Wind ribbons"
  },
  "Combo": {
    tagline: "Loops woven together",
    description: "Four curved strokes meet in a continuous knot, like separate lines joined into one drawing.",
    motif: "Interwoven loops"
  },
  "Sniper": {
    tagline: "A steady crosshair",
    description: "A centered ring and four short guides create a clean, deliberate target-like emblem.",
    motif: "Crosshair"
  },
  "Hex": {
    tagline: "A crooked rune",
    description: "A diagonal stroke and angular enclosure give this dark mark the feel of a hand-drawn rune.",
    motif: "Angular rune"
  },
  "Saw": {
    tagline: "A serrated seal",
    description: "A toothed outline circles a small center, with irregular points like a cut made by hand.",
    motif: "Serrated wheel"
  },
  "Alchemy": {
    tagline: "A flask from the margins",
    description: "A narrow neck opens into a rounded vessel, finished with a measured line across the glass.",
    motif: "Alchemist flask"
  },
  "Execution": {
    tagline: "A formal measure",
    description: "A central upright and balanced side marks make a severe, almost ceremonial insignia.",
    motif: "Balanced measure"
  },
  "Switch": {
    tagline: "A change of direction",
    description: "Opposing arrow strokes point across the page, suggesting a deliberate reversal.",
    motif: "Reversing arrows"
  },
  "Predator": {
    tagline: "A hunter's mark",
    description: "Paired pointed strokes and a lower row of angles create a sharp, animal-like signature.",
    motif: "Claw and fang"
  },
  "Decay": {
    tagline: "A split, living line",
    description: "A cracked outer form and branching center make this mark feel weathered and unstable.",
    motif: "Broken seal"
  },
  "Laser": {
    tagline: "A line across the page",
    description: "A long diagonal beam cuts through shorter marks, clean and bright against the paper.",
    motif: "Focused beam"
  },
  "Metal": {
    tagline: "Forged fragments",
    description: "Angular shards meet in a compact emblem that feels cut, folded, and hammered into shape.",
    motif: "Metal shards"
  },
  "Judgment": {
    tagline: "A framed verdict",
    description: "A rounded enclosure and repeated inner lines create a composed, formal insignia.",
    motif: "Framed seal"
  },
  "Mutation": {
    tagline: "A shape in flux",
    description: "Two crossing, wavering paths create a balanced mark that seems to change as you follow it.",
    motif: "Interlaced paths"
  },
  "Seal": {
    tagline: "Closed and marked",
    description: "A small clasp-like outline gives this blue emblem the look of a stamped and sealed note.",
    motif: "Stamped clasp"
  },
  "Bubble": {
    tagline: "A ring of small echoes",
    description: "A broad circular outline and tiny inner marks make a light, playful final seal.",
    motif: "Echoing ring"
  }
});

/* Review aid: returns names in this draft not present in a supplied canonical roster. */
function missingUnitCopyNames(canonicalNames) {
  const names = new Set(canonicalNames);
  return Object.keys(UNIT_COPY_DRAFT).filter(name => !names.has(name));
}
