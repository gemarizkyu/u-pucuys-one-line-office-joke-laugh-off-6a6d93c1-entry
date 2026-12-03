// One-Line Office Joke Laugh-Off — make.fun entry (program/v1).
// Writes one original office-life joke to /output/entry.txt.
//
// Deterministic: the same line, byte for byte, on every run.
// No randomness, no network, no clock, no input files, no secrets.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: the company's lofty values share wall space with the fire
// exit, and both turn out to serve the same purpose — an escape route.
// Office-centred, one tight line, and a twist no printer or Monday
// punchline has used before. 105 characters, one line, no setup.
const LINE =
  "Our company values hang on the wall beside the fire exit — both are there in case anyone needs to escape.";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function main(): void {
  // The gate measures the file as written, so validate the exact text
  // that lands in entry.txt (line plus its trailing newline): it must be
  // UTF-8 text of 1-200 characters, not only whitespace.
  const text = LINE + "\n";
  if (text.length < 1 || text.length > 200 || LINE.trim().length === 0) {
    throw new Error(`entry text must be 1-200 characters, got ${text.length}`);
  }
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(join(OUT_DIR, "entry.txt"), text, "utf8");
}

main();
