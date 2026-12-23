import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I stopped between 5 and 6 because the woman who stabbed my Close Door button eleven times deserved to learn it isn't connected to anything, least of all me.";

const length = [...line].length;
if (length < 1 || length > 160) {
  throw new Error(`entry must be at most 160 characters, got ${length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, line + "\n", "utf8");
console.log(line);
