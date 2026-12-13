// One line about working with an AI coworker: the colleague who
// is always on, always confident, and always somehow in the loop.
// Gate: 1 to 120 characters, one line, non-empty.

import * as files from "node:fs";
import * as paths from "node:path";

const line =
  "My AI coworker replies at 3am, never eats my lunch, and still gets 'great teamwork!' credit for work it hallucinated.";

const shapeRules: Array<[string, boolean]> = [
  ["line must hold some text", line.trim().length > 0],
  ["line must stay within 120 characters", line.length <= 120],
  ["line must stay on one line", !line.includes("\n")],
];

for (const [complaint, passed] of shapeRules) {
  if (!passed) {
    throw new Error(`AI coworker line failed its shape check: ${complaint}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
files.mkdirSync(outDir, { recursive: true });
files.writeFileSync(paths.join(outDir, "entry.txt"), line, { encoding: "utf8" });
