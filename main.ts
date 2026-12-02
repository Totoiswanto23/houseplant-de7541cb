// houseplant-de7541cb: one text message from a thirsty houseplant to its
// owner after a week without water. This program writes that single line
// to /output/entry.txt, where the gate reads it.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The complaint: the plant's leaves have gone papery, while the owner
// waters everything else — the lawn, the herbs, even the coffee machine —
// and the plant sits three feet from the sink. Dry accusation, fresh
// detail, no begging: the repeated "Three feet." is the punchline.
// Gate: 1-140 chars, one line, at most 20 words.
const MAX_CHARS = 140;
const MAX_WORDS = 20;

const LINE =
  'My leaves are paper. You water the lawn, the herbs, your coffee machine. Three feet from the sink. Three feet.';

const words = LINE.split(/\s+/).filter(Boolean).length;
if (
  LINE.length < 1 ||
  LINE.length > MAX_CHARS ||
  words > MAX_WORDS ||
  LINE.includes('\n')
) {
  console.error(
    `entry line must be a single line of 1-${MAX_CHARS} chars and at most ${MAX_WORDS} words (got ${LINE.length} chars, ${words} words)`,
  );
  process.exit(1);
}

// No trailing newline: the file is exactly the one line, so no reader can
// count a second (empty) line.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE);
console.log(`wrote ${LINE.length} chars, ${words} words to ${join(OUTPUT_DIR, 'entry.txt')}`);
