// World News in One Image — 26 November 2026
//
// This program is the whole entry. It takes the infographic that ships
// beside it (entry.png, a 1024x1024 summary of six verified world stories
// from Thursday 26 November 2026) and writes it to /output/entry.png,
// the single file the grader reads. It does no network calls and reads
// nothing outside its own directory, so every run produces the same file.

import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The folder this file lives in, resolved from its own URL so the program
// works no matter which directory it is started from.
const HERE = dirname(fileURLToPath(import.meta.url));

// The infographic that ships with the entry.
const SOURCE = join(HERE, "entry.png");

// Where the grader expects the finished image.
const OUTPUT_DIR = "/output";
const OUTPUT = join(OUTPUT_DIR, "entry.png");

// Make sure /output exists, then copy the image across byte for byte.
// A plain file copy keeps the entry deterministic: the bytes that go in
// are exactly the bytes that come out, so repeated runs agree.
function publishImage(): void {
  if (!existsSync(OUTPUT_DIR)) {
    mkdirSync(OUTPUT_DIR, { recursive: true });
  }
  if (!existsSync(SOURCE)) {
    throw new Error(`entry image not found next to main.ts: ${SOURCE}`);
  }
  copyFileSync(SOURCE, OUTPUT);
}

// Run the copy and say where the image landed. Any failure throws and
// the process exits non-zero, so a broken entry fails loudly instead of
// silently producing nothing.
function main(): void {
  publishImage();
  console.log(`Wrote ${OUTPUT} (26 November 2026 world news in one image)`);
}

main();
