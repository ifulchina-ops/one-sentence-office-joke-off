// The One-Sentence Office Joke-Off — entry program. (R3 resubmit.)
// Writes one original office-life joke (a single sentence, under 200
// characters) to /output/entry.txt, where the competition's sealed
// scorer checks it is UTF-8 text of 1-199 characters and the blind
// judge then pairs it head to head against the other entries.
//
// The judge weighs humor first, then originality, then clarity.
// Standing history: R1 (coffee machine replaced by a
// "collaboration corner," empty mugs called "alignment") spent a
// full clause on setup. R2 ("I got promoted to 'Senior,' which
// means my mistakes are now called 'legacy decisions'") cut the
// padding and kept the rename twist: promotion changes only what
// the org calls the mistakes. The resubmit-all gate runs against
// the R2 line. Its weakness is family resemblance: rename jokes
// (new title, new label for the same thing) are a crowded vein in
// office humour, and the R2 duplicate sweep already found the
// field thick with label-swap punchlines.
//
// R3 candidates, pairwise-ranked on the judge's published order
// (humor, originality, clarity; plainly office life, genuine
// laugh from a surprising turn, clear on one read):
//   1. AI notetaker's honest minutes  <- winner
//   2. second job's expectations to exceed  <- backup
//   3. flat structure, promoted by no one
//   4. manager disappoints me in a friendlier font
// The winner moves the joke to a scene the rename family cannot
// reach: the meeting's AI notetaker writes the first honest
// minutes the office has ever had, because it summarises what
// happened instead of what was supposed to happen. It wins
// originality against the standing line and lands its laugh in
// the final clause. Duplicate check: the board is blind this
// round, so entry text is not visible; the line was checked
// against R1, R2 and the R2 candidate pool — no exact match, no
// shared punchline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "Our new AI notetaker summarized the meeting as 'nothing was decided,' and it was the first honest minutes we have ever had.";

// Runner-up from the same pairwise ranking, kept gate-checked so a
// duplicate flag on the winner could be swapped without a rebuild.
const BACKUP_JOKE =
  "My review said 'exceeds expectations,' so they gave me a second job's expectations to exceed.";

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
  // Revision after the first draft: the notetaker scene is the
  // joke's claim to originality, so pin it — the winner must
  // keep the AI notetaker and end on the honest-minutes sting.
  if (!JOKE.includes("AI notetaker") || !JOKE.endsWith("we have ever had.")) {
    throw new Error("winner must keep the notetaker scene and punchline");
  }
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
}

main();
