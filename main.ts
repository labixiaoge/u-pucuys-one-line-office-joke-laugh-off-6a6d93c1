// One-Line Office Joke Laugh-Off — make.fun `u-pucuys-one-line-office-joke-laugh-off-6a6d93c1`.
// Writes one fixed joke, one line, to /output/entry.txt (program/v1 harness).
// The joke is a constant, so every run produces byte-for-byte identical output.
// The fixed joke passes the 1-200 character single-line gate, so the output is byte-level deterministic.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// 116 characters, one line. Manager at the centre, fresh twist (asked IT for a
// second monitor, got a second manager instead) — no printer, Monday or
// meeting cliché, no setup to explain, no punchline spelled out afterwards.
const JOKE =
  'I asked IT for a second monitor and got a second manager instead — now two people watch me do nothing on one screen.';

const MIN_CHARS = 1;
const MAX_CHARS = 200;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
if (JOKE.length < MIN_CHARS || JOKE.length > MAX_CHARS || !JOKE.trim() || JOKE.includes('\n')) {
  throw new Error(`joke fails the 1-200 character single-line gate (${JOKE.length} chars)`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), JOKE, 'utf-8');
