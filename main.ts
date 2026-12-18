// The excuse is built the way it would be delivered: an apology first,
// then the evidence, then the part that makes it worse. Honesty is the
// whole strategy here — a boss can smell a fabricated traffic jam.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function* confessionBeats(): Generator<string> {
  yield "Sorry, I set three alarms";
  yield "and proudly attended all three";
  yield "in my dream, where I also took notes.";
}

const spoken = [...confessionBeats()].join(" ");

const wordCount = spoken.trim().split(/\s+/).length;
if (wordCount > 20) throw new Error(`too many words: ${wordCount}`);
if (spoken.length > 150) throw new Error(`too long: ${spoken.length}`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), spoken + "\n", "utf8");
console.log(`${wordCount} words, ${spoken.length} chars`);
