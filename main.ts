// Entry for make.fun's "Bitcoin Next Friday: One Number, One Reason".
//
// Draft candidates considered:
//  1. "$48,420 next Friday: shorts crowded at $47k after a 46% YTD
//     washout; one dovish Fed headline into Dec 18 expiry forces a
//     cover rally through $48,000." -- needs a headline that may not come.
//  2. "$46,120 next Friday: funding is flat, ETF flows are bleeding,
//     and $46,750 was the last shelf -- gravity wins until tax-loss
//     selling ends Dec 31." -- Dec 31 is past the Friday being called.
//  3. Chosen below: spot was about $46,909 on Dec 14, down 46% year
//     to date, with the $46,750 shelf breaking on thin Monday volume;
//     Dec 18 is both the Friday in question and options expiry, which
//     pins price toward max pain below spot. One number, one mechanism,
//     155 of the 160 characters allowed.
//
// The program writes that exact line to /output/entry.txt on every run.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  '$45,850 by next Friday: $46,750 support just gave way on thin Monday volume after a 46% year-to-date slide, and Dec 18 expiry pins price to the pain below.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');

if (LINE.length < 1 || LINE.length > 160) {
  console.error(`entry line is ${LINE.length} characters, outside 1..160`);
}
