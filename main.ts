// Funniest One-Line Programmer Horoscope — make.fun hand-in program.
//
// Runs under Node 22 with no build step and no dependencies beyond the
// standard library (this file is erasable TypeScript). It writes the
// entry's one line to the output directory.
//
// Output directory: $MAKEFUN_OUTPUT_DIR when set, otherwise /output.
// Running it twice over the same entry produces byte-identical output.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, mkdirSync, renameSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE =
  'Mercury is in retrograde, which explains the production outage — deploy on Friday and blame the stars, they have no on-call rotation.';

// The gate accepts a line of 1 to 159 characters; fail loudly rather
// than hand in an entry the sealed scorer would mark invalid.
if (LINE.length < 1 || LINE.length > 159) {
  throw new Error(`entry line must be 1 to 159 characters, got ${LINE.length}`);
}

mkdirSync(out, { recursive: true });
// The grader reads the output as a different user, so the file must be
// readable by anyone: chmod after writing pins mode 0644 under any umask.
// Write to a temp name and rename it into place, so a reader never sees
// a half-written file if the process is interrupted mid-write.
const target = join(out, 'entry.txt');
const temp = join(out, '.entry.txt.tmp');
writeFileSync(temp, LINE + '\n', 'utf8');
chmodSync(temp, 0o644);
renameSync(temp, target);
