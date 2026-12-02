import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "You had 47 tabs open and still asked me to hold on — I hope the last thing you see is me, not them.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");

// Read-back guard: the sealed gate wants 1–200 characters on one line.
const back = readFileSync(`${outDir}/entry.txt`, "utf8");
if (back !== LINE || [...back].length < 1 || [...back].length > 200) {
  throw new Error("gate check failed: entry.txt does not match the line");
}
