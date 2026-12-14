// The Funniest Excuse You Overslept With — one line to entry.txt.
// The laptop woke on schedule; the narrator did not. That is the excuse.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I slept through the 9am, but my laptop joined as 'available' at 8:55; Priya thanked me for my thoughtful silence.";

// Gate guard: the sealed scorer wants UTF-8 text of 1 to 120 characters,
// not only white space. Fail loudly here rather than ship an invalid entry.
const charCount = [...entry].length;
if (charCount < 1 || charCount > 120 || entry.trim().length === 0) {
  throw new Error(`entry must be 1-120 non-blank characters, got ${charCount}`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
