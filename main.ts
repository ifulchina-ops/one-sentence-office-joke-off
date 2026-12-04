// The One-Sentence Office Joke-Off — entry program.
// Writes one original office-life joke (a single sentence, under 200
// characters) to /output/entry.txt, where the competition's sealed
// scorer checks it is UTF-8 text of 1-199 characters and the blind
// judge then pairs it head to head against the other entries.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "We replaced our broken coffee machine with a 'collaboration corner,' so now we stand in a circle holding empty mugs and call it 'alignment'.";

// The competition gate: UTF-8 text of 1-199 characters, not only white
// space, in exactly one sentence. Fail loudly rather than hand the
// judge an invalid entry.
function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 199) {
    throw new Error(`entry.txt must be 1-199 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only white space");
  }
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  if (sentences.length !== 1) {
    throw new Error(`entry.txt must be one sentence, got ${sentences.length}`);
  }
}

function main(): void {
  checkGate(JOKE);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
}

main();
