// Entry for "The Funniest Gym Excuse" (make.fun).
// One original line: a human skipping the gym because the walk to the
// fridge already burned 400 calories, so the gym would only slow them
// down. The joke is the reversal — fridge trips counted as a workout —
// and the payoff lands on the last few words. One specific detail
// (400 calories) and a voice that sounds like something a real person
// would actually say to get out of a workout. Every word does work:
// no padding, no second setup, one breath.
//
// Deterministic, Node 22 standard library only, no network. It writes the
// single line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt),
// reads it back to confirm the write, and prints it with its character
// count. The gate is 1-200 characters (the competition's sealed scorer).
// Run with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My watch says I burned 400 calories walking to the fridge today. At this rate the gym would only slow me down.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 200 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-200 gate`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY) {
    throw new Error("entry.txt does not match the entry line");
  }
  console.log(`${ENTRY} (${chars} chars)`);
}

main();
