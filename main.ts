// The Friday Afternoon Alibi — main.ts
// Writes the one-line excuse to $MAKEFUN_OUTPUT_DIR/entry.txt.
//
// The excuse itself lives in line.txt next to this script, so the program
// never depends on the working directory: every entry file is resolved
// relative to the script file, and the only write goes to
// $MAKEFUN_OUTPUT_DIR (which is created if needed, never deleted).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir: string = dirname(fileURLToPath(import.meta.url));

function loadLine(): string {
  const raw: string = readFileSync(join(scriptDir, "line.txt"), "utf8");
  // One line, no trailing newline in the counted text.
  const line: string = raw.replace(/\r?\n$/, "").trimEnd();
  if (line.length < 1 || line.length > 160) {
    throw new Error(`entry line must be 1-160 characters, got ${line.length}`);
  }
  if (/\n/.test(line)) {
    throw new Error("entry line must be a single line");
  }
  return line;
}

function main(): void {
  const outDir: string | undefined = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  const line: string = loadLine();
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
}

main();
