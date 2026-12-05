// Entry for make.fun "A Poem for the Last Message You Never Sent".
// The poem below was drafted with the help of AI in this session and shaped
// here into its finished form; this program writes it, and only it, to
// /output/entry.txt. Node 22, standard library only, no network, no clock,
// no randomness: two runs therefore write byte-identical output.
//
// Run locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const POEM = `At 2:47 a.m. I typed it out —
I miss you — then watched the cursor blink,
a small green heart beating in the dark,
and let my thumb hover over Send
the way you hold a match before the wind takes it.

I deleted it one word at a time.
I miss. I. Nothing.
The screen went black and gave me back my face,
tired, lit only by what I almost said.

Somewhere in the phone, it still lives:
three words folded into a drawer
I open every time your name lights up,
then close again, quietly, like a door
I never learned to knock on twice.

If you ever wonder whether I stopped caring —
I didn't. The words are still there,
three small words, still warm, still waiting
in the space between Send and silence,
underneath my thumb.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.txt");

// The sealed gate accepts 1–1000 characters of UTF-8 text; stay inside it.
if (POEM.length < 1 || POEM.length > 1000) {
  throw new Error(`poem is ${POEM.length} characters, outside the 1..1000 gate`);
}
if (POEM.trim().length === 0) {
  throw new Error("poem is only whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(target, POEM, "utf8");
console.log(`wrote ${target}: ${POEM.length} characters`);
