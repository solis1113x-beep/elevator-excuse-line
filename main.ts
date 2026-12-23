import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I'm not stuck between 5 and 6: she stabbed my Close Door button eleven times in four seconds. Lesson: it's connected to nothing. Least of all me.";

const length = [...line].length;
if (length < 1 || length > 160) {
  throw new Error(`entry must be at most 160 characters, got ${length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, line + "\n", "utf8");
console.log(line);
