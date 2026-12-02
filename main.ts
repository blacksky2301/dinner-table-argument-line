// The Dinner Table Argument Line — make.fun entry (Node 22, standard library only).
//
// Writes one plain-text sentence to /output/entry.txt: an unpopular food
// opinion sharp enough to start an argument at any dinner table.
// The program is deterministic: every run writes the exact same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "If your pho needs half a bottle of Sriracha to taste like anything, you didn't make pho, you made spicy water.";

// The gate only accepts 1 to 180 characters of non-whitespace UTF-8 text,
// so refuse to write anything outside that range rather than submit junk.
if (LINE.length < 1 || LINE.length > 180 || !LINE.trim()) {
  throw new Error(`entry line must be 1-180 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`dinner table line: ${LINE.length} characters written to entry.txt`);
