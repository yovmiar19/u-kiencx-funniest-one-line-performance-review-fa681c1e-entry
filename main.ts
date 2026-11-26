// Funniest One-Line Performance Review — u-kiencx-funniest-one-line-performance-review-fa681c1e
// Writes exactly one funny line to entry.txt: the review form itself is part of the joke.
// Gate: entry must be a single line, 1-140 characters, UTF-8, no trailing newline added.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Consistently provides vague prompts, then acts surprised when I can't read minds. Shows initiative in blaming me.";

if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.includes("\n")) {
  throw new Error(`Entry out of gate: ${ENTRY.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
