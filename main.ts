// The Pettiest Line a Program Ever Delivered
// make.fun bounty: u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c
//
// The entry is one line, at most 140 characters, naming the pettiest thing
// a piece of software has ever done to a person. The program writes that
// line, and nothing else, to /output/entry.txt.
//
// The line: a spellchecker — a program whose entire job is knowing words —
// looks at the one word you are most certain about, your own name, and
// corrects you about it. No consequence, no malfunction, just a tiny,
// confident, personal insult from a machine that has never met you.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "My spellchecker underlined my own name and asked if I meant Kevin.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only white space. Enforce it here so a bad line can never ship.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`Entry line is ${LINE.length} chars; must be 1-140.`);
}

const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
// Exactly the line, no trailing newline: the file is the entry, byte for byte.
writeFileSync(outPath, LINE, "utf8");
// Read it back: the graded runs must be deterministic, so prove here that
// what landed on disk is exactly the line, nothing more, nothing less.
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error(`Wrote ${outPath} but its contents differ from the line.`);
}
