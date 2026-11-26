// Make the Judge Laugh in One Line — entry program.
//
// Writes a single funny line (<= 200 characters) to /output/entry.txt.
// The judge compares one-liners head to head on surprise, tightness,
// freshness and clean readability, so the line is built to land its
// punchline on the very last word.
//
// The joke: a smartwatch praises the wearer for 10,000 steps — the
// setup promises a fitness win — then the last word reveals the wearer
// never walked at all. Every word earns its place; nothing is explained.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_CHARS = 200;

const LINE =
  "My smartwatch congratulated me on 10,000 steps. I spent all day in a taxi.";

function validateLine(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(
      `entry line must be 1-${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }
  // One line only: no embedded newline that would split the joke.
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
}

function main(): void {
  const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  validateLine(LINE);
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, LINE, "utf8");
  console.log(`wrote ${LINE.length} characters to ${outPath}`);
}

main();
