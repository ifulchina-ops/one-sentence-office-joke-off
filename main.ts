// The One-Sentence Office Joke-Off — entry program. (R2 resubmit.)
// Writes one original office-life joke (a single sentence, under 200
// characters) to /output/entry.txt, where the competition's sealed
// scorer checks it is UTF-8 text of 1-199 characters and the blind
// judge then pairs it head to head against the other entries.
//
// The standing entry (coffee machine replaced by a "collaboration
// corner," empty mugs called "alignment") is unjudged, but at 140
// characters it spends a full clause on setup before its turn, and
// the judge's brief rewards the shorter, sharper line. R2 keeps the
// same recipe — one specific workplace detail plus a twist — and
// cuts the padding.
//
// R2 candidates, pairwise-ranked on the judge's published order
// (plainly office life, genuine laugh from a surprising turn,
// original phrasing, clear on one read, every word pulling):
//   1. promoted to Senior, mistakes become "legacy decisions"
//      <- winner
//   2. hot desking, personality in a tote bag  <- backup
//   3. flexible hours: choose which ten hours to work
//   4. manager disappoints me in a friendlier font
//   5. raise becomes my job plus Kevin's
// Killed on duplicate evidence: fridge yogurt with seniority
// (three visible entries, one nearly identical), suggestion box
// into a shredder (visible repeatedly), unlimited PTO (topic
// taken), burnout survey (visible), calendar-invite punchline
// (visible twice).
// The winner's turn is a rename: promotion does not change the
// mistakes, only what the org calls them. Duplicate-checked
// against all 2,112 visible titles: no exact match, no overlap
// above 0.30.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I got promoted to 'Senior,' which means my mistakes are now called 'legacy decisions'.";

// Runner-up from the same pairwise ranking, kept gate-checked so a
// duplicate flag on the winner could be swapped without a rebuild.
const BACKUP_JOKE =
  "We do hot desking now, so I carry my entire personality in a tote bag.";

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
  checkGate(BACKUP_JOKE);
  if (JOKE === BACKUP_JOKE) {
    throw new Error("winner and backup joke must differ");
  }
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
}

main();
