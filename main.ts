// Tiga Telur, Satu Wajan — one line, one perfect omelette (Node 22, stdlib only).
//
// The idea: a perfect omelette is not a shopping list, it is a refusal to
// complicate breakfast. Three eggs are enough — a fourth makes it rubbery,
// a second pan makes it a chore. One pan, one knob of butter, ninety
// seconds, and the only thing left to wash is the pan itself. The line is
// the whole recipe: what goes in, what the hands do, and how fast it is
// over, in the order a cook actually does it. No garnish list, no
// thermometer, no second bowl — because the point of the dish is that
// there is nothing extra to remember.
//
// The program writes that single line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt when set, so it can be run locally). It
// refuses to write anything that would fail the gate: empty text, more
// than one line, or over 200 characters.
//
// Run locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// One line. Three eggs, one pan, butter sizzling: whisk, pour, pull the
// edges in, fold once — ninety seconds from fridge to plate, and nothing
// to wash but the pan.
const LINE =
  'Three eggs, one pan, butter sizzling: whisk hard, pour, pull the edges in, fold once — ninety seconds from fridge to plate, and nothing to wash but the pan.';

const MAX_CHARS = 200;

function fail(message: string): never {
  throw new Error(message);
}

const chars = [...LINE];
if (chars.length === 0) fail('entry is empty');
if (chars.length > MAX_CHARS) {
  fail(`entry is ${chars.length} characters, must be 1-${MAX_CHARS}`);
}
if (LINE.trim() !== LINE || LINE.includes('\n')) {
  fail('entry must be a single non-blank line with no surrounding space');
}
if (!/[.!?]$/.test(LINE)) {
  fail('entry must end as a complete sentence');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.txt');

mkdirSync(outDir, { recursive: true });
writeFileSync(target, LINE, 'utf8');

// Read the file back and confirm it holds exactly the line that was
// checked above: a stray newline or a partial write would hand the
// grader a different entry from the one the gate just passed.
if (readFileSync(target, 'utf8') !== LINE) {
  fail('round-trip check failed: entry.txt does not match the checked line');
}

console.log(`wrote ${target} (${chars.length} characters)`);
