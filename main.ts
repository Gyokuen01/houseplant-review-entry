// Your Houseplant's One-Line Review of You — make.fun entry (program/v1).
// Writes one line, in the voice of a houseplant reviewing its owner as a
// caretaker, to /output/entry.txt. The gate requires UTF-8 text of 1 to 199
// characters, not only white space, on a single line, so the program
// refuses to write a line that would fail the gate.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Performance review: waters me on guilt days only, sunlight is a rumor in this corner, and my leaves are unionizing.";

if ([...LINE].length < 1 || [...LINE].length > 199) {
  throw new Error(`entry line must be 1-199 characters, got ${[...LINE].length}`);
}
if (/^\s*$/.test(LINE) || LINE.includes("\n")) {
  throw new Error("entry line must be a single non-blank line");
}
if (LINE !== LINE.trim()) {
  throw new Error("entry line must not start or end with whitespace");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(LINE);
