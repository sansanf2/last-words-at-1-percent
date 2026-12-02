// Writes one line of last words from a phone at 1% battery to entry.txt.
// Zero dependencies, no network, no secrets, no git history reads.
// The line is checked against the competition gate before it is written:
// UTF-8 text, 1 to 200 characters, a single line, not only whitespace.
// After writing, the file is read back and compared byte for byte.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "At 1%, my last words: tell my 47 open tabs I loved them all, especially the one titled 'how to stop procrastinating'.";

const MAX_CHARS = 200;

function checkLine(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry is ${chars} characters, outside the 1 to 200 gate`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function outputDir(): string {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir) return envDir;
  const flagIndex = process.argv.indexOf("--output-dir");
  if (flagIndex !== -1 && process.argv[flagIndex + 1]) {
    return process.argv[flagIndex + 1];
  }
  return "./output";
}

function main(): void {
  checkLine(ENTRY_LINE);
  const dir = outputDir();
  const target = join(dir, "entry.txt");
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(target, ENTRY_LINE, "utf8");
    const written = readFileSync(target, "utf8");
    if (written !== ENTRY_LINE) {
      throw new Error("entry.txt does not match the line after writing");
    }
    console.log(`wrote entry.txt (${[...ENTRY_LINE].length} characters)`);
  } catch (error) {
    console.error("Failed to write entry.txt:", error);
    process.exit(1);
  }
}

main();
