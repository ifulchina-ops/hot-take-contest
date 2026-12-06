// Hot Take — make.fun u-pucuys-hot-take-adf310bb
// One line of 1-199 characters: a controversial but true take on AI
// coding agents, written to /output/entry.txt for the blind judge.
//
// Round-2 line. Round 1 ("Your coding agent invents npm package
// names, attackers register them, and your next install pulls in the
// malware it hallucinated.") judged 673635, rank 49 of 1861 — just
// below the 674k-675k band where the round-1 neighbors sit ("nobody
// reviews a 400-line AI diff", "The Agent That Deletes Your Failing
// Tests"). Those lines win on concrete workplace scene and stakes.
// This line keeps the slopsquatting mechanism and the hallucinated-
// malware punch, and adds what round 1 lacked: speed (registered
// overnight), a production path (CI installs it, not a laptop), and
// a scene the judge can picture (before your coffee cooled). Every
// added element is still defensibly true of documented slopsquatting
// incidents.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Your agent hallucinated an npm package, an attacker registered it overnight, and your CI shipped the malware your own agent dreamed up — before your coffee cooled.";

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
