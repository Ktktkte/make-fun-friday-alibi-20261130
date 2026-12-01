// The Friday Afternoon Alibi — v2 entrypoint
// Writes the one-line excuse to $MAKEFUN_OUTPUT_DIR/entry.txt.
//
// The excuse itself lives in line.txt next to this script. Every entry
// file is resolved relative to the script file (never process.cwd()),
// and the only write goes to $MAKEFUN_OUTPUT_DIR, created if needed
// and never deleted.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_LINE_CHARS = 160;
const LINE_FILE = "line.txt";
const OUT_FILE = "entry.txt";

const scriptDir: string = dirname(fileURLToPath(import.meta.url));

function resolveEntryFile(name: string): string {
  return join(scriptDir, name);
}

function loadLine(): string {
  const raw: string = readFileSync(resolveEntryFile(LINE_FILE), "utf8");
  // Strip one trailing newline, then any trailing whitespace; the
  // counted text is exactly what lands in entry.txt.
  const line: string = raw.replace(/\r?\n$/, "").trimEnd();
  if (line.length < 1 || line.length > MAX_LINE_CHARS) {
    throw new Error(
      `entry line must be 1-${MAX_LINE_CHARS} characters, got ${line.length}`,
    );
  }
  if (/\n/.test(line)) {
    throw new Error("entry line must be a single line");
  }
  return line;
}

function outputPath(outDir: string): string {
  return join(outDir, OUT_FILE);
}

function main(): void {
  const outDir: string | undefined = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  const line: string = loadLine();
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outputPath(outDir), line + "\n", "utf8");
}

main();
