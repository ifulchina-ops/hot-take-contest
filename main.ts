// Hot Take — make.fun u-pucuys-hot-take-adf310bb
// One line of 1-199 characters: a controversial but true take on AI
// coding agents, written to /output/entry.txt for the blind judge.
//
// The angle: slopsquatting. Coding agents hallucinate npm package
// names that do not exist; attackers register those invented names,
// and the next install pulls the attacker's code into the build.
// It is specific (a named practice, not a mood), defensibly true
// (documented hallucinated-package incidents), and it ends on the
// punch: the malware was hallucinated by the agent itself.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Your coding agent invents npm package names, attackers register them, and your next install pulls in the malware it hallucinated.";

// The gate accepts 1-199 characters of non-whitespace UTF-8, and the
// brief demands a single unhedged sentence. Count Unicode code points
// (not UTF-16 units) so the guard matches the gate exactly, and refuse
// to write anything that is not one sentence on one line. The byte
// count matters too: an exact tie on judge win rate goes to the
// smaller text, so the log reports both numbers.
const charCount = [...LINE].length;
const byteCount = new TextEncoder().encode(LINE).length;
const sentenceEnds = LINE.match(/[.!?]/g)?.length ?? 0;
if (charCount < 1 || charCount > 199 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${charCount} chars, must be 1-199`);
}
if (LINE.includes("\n") || sentenceEnds !== 1 || !LINE.endsWith(".")) {
  throw new Error("entry must be a single sentence on one line");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(LINE);
console.log(`(${charCount} chars, ${byteCount} bytes)`);
