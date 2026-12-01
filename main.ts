// The Friday Afternoon Alibi — v3 entrypoint
// Writes the one-line excuse from line.txt to $MAKEFUN_OUTPUT_DIR/entry.txt.
// All paths resolve relative to this script file, never process.cwd().
// The only write target is $MAKEFUN_OUTPUT_DIR; it is created if
// missing and never removed.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));

function loadExcuse(): string {
  const raw = readFileSync(join(scriptDir, "line.txt"), "utf8");
  // Strip one trailing newline, then trailing whitespace; what is
  // counted is exactly what lands in entry.txt.
  const line = raw.replace(/\r?\n$/, "").trimEnd();
  if (line.length < 1 || line.length > 160) {
    throw new Error(`entry line must be 1-160 characters, got ${line.length}`);
  }
  if (/\n/.test(line)) {
    throw new Error("entry line must be a single line");
  }
  return line;
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  const line = loadExcuse();
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
}

main();
