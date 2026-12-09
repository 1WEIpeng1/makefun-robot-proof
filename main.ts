// Funniest "I'm Not a Robot" Proof Wins
// Entry program: writes one single-sentence proof of humanity to /output/entry.txt.
// Gate: UTF-8 text, 1-250 chars, single sentence, at most 25 words.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I just spent eleven minutes convincing a checkbox I'm human, then apologized to it for wasting its time.";

const MAX_CHARS = 240; // gate allows 250; keep a safety margin
const MAX_WORDS = 25;

function fail(message: string): never {
  throw new Error(`entry guard failed: ${message}`);
}

function main(): void {
  // Guards: single line, complete sentence, inside the limits, anchors present.
  if (LINE.includes("\n") || LINE.includes("\r")) fail("entry must be a single line");
  if (!LINE.endsWith(".")) fail("entry must end with a full stop");
  if (LINE.length === 0 || LINE.length > MAX_CHARS) {
    fail(`entry is ${LINE.length} chars, must be 1-${MAX_CHARS}`);
  }
  const words = LINE.trim().split(/\s+/);
  if (words.length > MAX_WORDS) fail(`entry is ${words.length} words, max ${MAX_WORDS}`);
  for (const anchor of ["checkbox", "apologized"]) {
    if (!LINE.includes(anchor)) fail(`entry is missing anchor word: ${anchor}`);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE + "\n", "utf8");

  // Read back and compare byte for byte; fail loudly on any mismatch.
  const back = readFileSync(outPath, "utf8");
  if (back !== LINE + "\n") fail("read-back mismatch after write");
}

main();
