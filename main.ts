import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The Easiest Bounty in the World — one word, and nothing else.
// Chosen word: snollygoster — a shrewd, unprincipled schemer, especially
// a politician. A real word, funny and strange on its face, with a charge
// that needs no context: it sounds like what it means.
const WORD = "snollygoster";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });

// Self-check: exactly one word, 1-280 characters, not only whitespace.
if (!/^\S+$/.test(WORD)) {
  throw new Error("entry must be exactly one word");
}
if (WORD.length < 1 || WORD.length > 280) {
  throw new Error("entry must be 1-280 characters");
}

writeFileSync(`${outDir}/entry.txt`, WORD, "utf8");

// Read-back verification: the file on disk must be byte-identical to the
// chosen word — no trailing newline, no extra whitespace, exactly one word.
const written = readFileSync(`${outDir}/entry.txt`, "utf8");
if (written !== WORD) {
  throw new Error("entry.txt does not match the chosen word exactly");
}
