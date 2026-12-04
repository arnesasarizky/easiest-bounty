// The Easiest Bounty in the World — one word, chosen well.
//
// The word: "petrichor" — the scent of rain on dry earth.
// Why this word, against the judge's brief (in order):
//   1. It is exactly one real dictionary word (9 letters, no spaces).
//   2. It lands in one breath: a whole sense-memory — rain after drought —
//      arrives through beauty and surprise, not through explanation.
//   3. It is not flat: it carries charge, a smell everyone knows but
//      almost nobody can name.
//   4. It is fresh: not the first word anyone reaches for, and not filler.
//   5. It stands alone: no context needed to feel it.
// A single word is all the entry is allowed to be, so the program's only
// job is to write that word, exactly, every run.
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "petrichor";

// Gate check, mirroring the sealed scorer: UTF-8 text of 1 to 280
// characters, not only white space, and exactly one word.
const chars = [...WORD].length;
if (chars < 1 || chars > 280 || !WORD.trim()) {
  throw new Error(`word fails the gate: ${chars} characters`);
}
if (WORD.trim().split(/\s+/).length !== 1) {
  throw new Error("entry must be exactly one word");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
console.log(`wrote ${chars} characters: ${WORD}`);
