// The Funniest One-Line Excuse for Being Late — make.fun entry.
//
// Gate (RULES.txt): /output/entry.txt must be UTF-8 text of 1–120
// characters, exactly one line, not only whitespace. The judge then
// compares entries pairwise on: is a one-line excuse for being late,
// funnier, more human, more original, and drier / more specific /
// more surprising than a generic template.
//
// The line below won a 16-candidate elimination tournament on the
// pet/family angle during the build session: a
// concrete scene (shoes in the fridge), a reversal (the toddler is
// running a hostage negotiation), and a dry, oddly precise ransom —
// exactly one banana. 82 characters, comfortably inside the gate,
// and short enough to help in the fewer-bytes tie-break.

// Revision (independent light review, M1): honour MAKEFUN_OUTPUT_DIR
// when the harness sets it, falling back to /output unchanged.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/** The entry: one line, 82 characters. */
const EXCUSE =
  "Sorry, my toddler hid my shoes in the fridge and held them hostage for one banana.";

/**
 * Write the excuse byte-for-byte to /output/entry.txt (no trailing
 * newline, so the file is exactly the 82-character line) and echo it
 * to stdout for local runs. Deterministic: no input, no randomness,
 * no network, no secrets — every run produces identical bytes.
 */
function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), EXCUSE, "utf8");
  console.log(EXCUSE);
}

main();
