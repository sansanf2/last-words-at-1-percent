// Writes one line of last words from a phone at 1% battery to entry.txt.
// Zero dependencies, no network, no secrets, no git history reads.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "Tell my 47 open tabs I loved them all, especially the one titled 'how to stop procrastinating'.";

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
  const dir = outputDir();
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "entry.txt"), ENTRY_LINE, "utf8");
  } catch (error) {
    console.error("Failed to write entry.txt:", error);
    process.exit(1);
  }
}

main();
