import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

// Fortune cookie line for a trader who has just been liquidated.
// Revised: sharper turn, warmer close. The lost fortune was only ever
// borrowed, so the market pays it back "with interest" — and the last
// word hands the laugh to the trader who laughs last.
const FORTUNE =
  "The fortune you lost was only ever borrowed: the market returns it, with interest, to traders who laugh last.";

const words = FORTUNE.trim().split(/\s+/);
const chars = [...FORTUNE].length;

if (words.length < 1 || words.length > 20) {
  console.error(`Fortune has ${words.length} words; the cap is 20.`);
  process.exit(1);
}
if (chars < 1 || chars > 160 || FORTUNE.trim().length === 0) {
  console.error(`Fortune is ${chars} characters; the gate allows 1-160.`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(`${outDir}/${name}`, { recursive: true, force: true });
}
writeFileSync(`${outDir}/entry.txt`, FORTUNE, "utf8");
console.log(`Wrote ${words.length} words, ${chars} characters to ${outDir}/entry.txt`);
