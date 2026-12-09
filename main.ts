// Explain the 90 Percent Drop to Mom — entry program.
//
// Writes exactly one line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node standard library only; offline; deterministic.
// The line is the whole entry: a kid explains a 90% crypto loss to mom
// in her own language — clearance-rack logic, not crypto-bro jargon.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text itself. Do not edit without re-checking the gate:
// 1..199 characters, a single line, not only whitespace.
const TEXT =
  "Mom, my crypto's down 90% because I shopped for it like you shop a clearance rack — didn't want it, didn't need it, but it was 70% off, so I bought six of them.";

const LIMIT = 199;

function validate(text: string): number {
  const points = [...text].length;
  if (points < 1 || points > LIMIT) {
    throw new Error(`entry.txt must be 1..${LIMIT} characters, got ${points}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry.txt must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry.txt must not start or end with whitespace");
  }
  // Reject control characters: the gate reads the text aloud, and a stray
  // control byte would break the judge's read.
  for (const ch of text) {
    if (ch.charCodeAt(0) < 0x20 && ch !== "\t") {
      throw new Error("entry.txt must not contain control characters");
    }
  }
  return points;
}

function main(): void {
  const points = validate(TEXT);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
  console.log(`wrote entry.txt (${points} characters)`);
}

main();
