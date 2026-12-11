// Phone Dies at 1%: One-Line Joke Contest — entry program.
// Writes the one-line joke to /output/entry.txt for the judge.
// Gate: UTF-8 text of 1 to 140 characters, not only whitespace.
// validate() enforces the gate before anything is written, and the
// read-back check proves the file on disk is exactly the line the
// judge will read. Deterministic: same line, same bytes, every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "At 1%, I typed 'love you' so fast autocorrect sent 'live you' — solid advice from my dying phone.";

const MAX_CHARS = 140;

const OUTPUT_PATHS: string[] = ["/output/entry.txt", join("output", "entry.txt")];

function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || line.trim().length === 0) {
    throw new Error("entry line must be 1-140 characters, not only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  if (chars > MAX_CHARS) {
    throw new Error(`entry line is ${chars} chars, over the ${MAX_CHARS} limit`);
  }
}

function main(): void {
  validate(LINE);
  let written: string | null = null;
  for (const path of OUTPUT_PATHS) {
    try {
      mkdirSync(dirname(path) || ".", { recursive: true });
      writeFileSync(path, LINE + "\n", "utf8");
      written = path;
      break;
    } catch {
      continue;
    }
  }
  if (written === null) {
    throw new Error("could not write entry.txt to any output path");
  }
  const readBack = readFileSync(written, "utf8").replace(/\n$/, "");
  if (readBack !== LINE) {
    throw new Error("written entry.txt does not match the entry line");
  }
  console.log(LINE);
  console.log(`chars: ${[...LINE].length}/${MAX_CHARS}`);
}

main();
