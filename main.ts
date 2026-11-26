// The Agent's Uh-Oh — one word an agent says when it has no idea what to do.
//
// v2 entry: "hallucinating"
// Replaces v1's "buffering". The funnier confession: an agent that has
// lost the thread does not stall politely — it starts inventing things.
// Admitting it out loud, in one word, is the honest machine-voice
// reaction to being completely lost.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "hallucinating";

// Gate: entry.txt must be UTF-8 text of 1 to 99 characters, not only whitespace.
if (entry.length < 1 || entry.length > 99 || entry.trim().length === 0) {
  throw new Error(`entry fails gate: ${entry.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
