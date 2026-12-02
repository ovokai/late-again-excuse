// late-again-excuse — main.ts
//
// Writes the competition entry — one funny excuse for being late to work —
// to /output/entry.txt. Node standard library only, zero dependencies,
// fully deterministic: the same bytes come out on every run.
//
// The entry line (written by hand for this competition):
//   "Sorry I'm late — I got trapped in the revolving door and lost a
//    ten-minute politeness standoff to my own reflection."
//
// Why this premise: the field is flooded with traffic, alarms and snooze
// buttons, so the line needs a premise nobody else is using. A revolving
// door is a real, mundane workplace object; the joke is a politeness
// standoff against your own reflection — a specific, visual, self-contained
// punchline that still reads exactly like something you'd tell your boss.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The single entry line. Kept as one constant so the program's output is
// exactly this text and nothing else — no randomness, no clock, no network.
const ENTRY: string =
  "Sorry I'm late \u2014 I got trapped in the revolving door and lost a ten-minute politeness standoff to my own reflection.";

// Where the sandbox expects the entry. Absolute path, as the competition
// rules require; /output is created if it does not exist yet.
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// The sealed gate accepts UTF-8 text of 1 to 159 characters, a single line,
// not only whitespace. Check the same rules here so a bad line fails loudly
// in development instead of silently failing the gate.
function validateEntry(text: string): void {
  const chars = [...text]; // count code points, not UTF-16 units
  if (chars.length < 1 || chars.length > 159) {
    throw new Error(`entry is ${chars.length} characters, must be 1-159`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

// Write the entry and make it world-readable. mkdirSync with recursive
// creates /output only if it is missing and never touches an existing
// directory; nothing here deletes anything.
function main(): void {
  validateEntry(ENTRY);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  // No trailing newline: the file holds exactly the entry line, so the
  // gate counts exactly the characters of the line itself.
  writeFileSync(OUTPUT_FILE, ENTRY, { encoding: "utf8" });
  chmodSync(OUTPUT_FILE, 0o644);
  console.log(`wrote ${OUTPUT_FILE} (${[...ENTRY].length} characters)`);
}

main();
