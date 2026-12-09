// The One-Sentence Debugging Rule — make.fun entry
// Writes a single debugging rule (1-200 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt
// Node 22, stdlib only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RULE =
  "When a call returns success but the result is wrong, stop trusting the status code and verify the effect itself: re-read the row, the file, or the balance before debugging anything else.";

// Count Unicode code points, so a character outside the BMP counts once.
function charCount(text: string): number {
  return [...text].length;
}

// Gate mirror: 1-200 characters, not only whitespace, valid UTF-8 text.
function validateRule(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    throw new Error("Rule must not be only whitespace");
  }
  const n = charCount(trimmed);
  if (n < 1 || n > 200) {
    throw new Error(`Rule must be 1-200 characters, got ${n}`);
  }
  // UTF-8 round-trip: encoding then decoding must reproduce the text exactly.
  const encoded = Buffer.from(trimmed, "utf8");
  if (encoded.toString("utf8") !== trimmed) {
    throw new Error("Rule is not valid UTF-8 text");
  }
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const text = RULE.trim();
  validateRule(text);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
  console.log(`Wrote ${charCount(text)}-character rule to ${join(outDir, "entry.txt")}`);
}

main();
