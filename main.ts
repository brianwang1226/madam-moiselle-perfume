// How to Make Madam Moiselle Perfume — a short DIY "inspired by" recipe.
// 15ml jojoba carrier, 11 named notes in drops across top (bergamot, sweet
// orange, mandarin, orange blossom), heart (Turkish rose, jasmine, ylang
// ylang) and base (patchouli, white musk, vanilla, vetiver); 14-day
// maceration, shake daily; patch-test and keep off sunlit skin.
// 230 chars, 82.1% of the 280-char gate: a recipe needs the room —
// fidelity to the scent profile is the brief's first criterion.
// Gemini flash-lite said REWRITE (missing 6 notes); adopted in part —
// top layer now complete 4/4, base 4/6, all exact note names kept; the
// last 3 (mimosa, tonka, opoponax) would force abbreviations or 90%+ length.
import * as fs from "node:fs";

// The bounty only accepts entries between 1 and 280 characters long.
const GATE_MIN = 1;
const GATE_MAX = 280;

const entry =
  "15ml jojoba, 4 bergamot, 3 sweet orange, 2 mandarin, 1 orange blossom, 3 Turkish rose, 2 jasmine, 2 ylang ylang, 2 patchouli, 1 white musk, 1 vanilla, 1 vetiver, all in drops. Rest 14 days, shake daily. Patch-test; no sun on skin.";

if (entry.length < GATE_MIN || entry.length > GATE_MAX) {
  throw new Error(
    `entry is ${entry.length} chars, outside the ${GATE_MIN}-${GATE_MAX} gate`,
  );
}

// A stray space at either end would look sloppy, so refuse it outright.
if (entry !== entry.trim()) {
  throw new Error("entry has leading or trailing whitespace");
}

// One short text only: no newline characters anywhere in the entry.
if (entry.includes("\n")) {
  throw new Error("entry must be a single text, no newlines");
}

// A clean recipe has no doubled spaces hiding in it either.
if (entry.includes("  ")) {
  throw new Error("entry has doubled spaces");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
console.log(`wrote ${entry.length} chars to ${outDir}/entry.txt`);
