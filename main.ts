// main.ts — entrypoint for "The One Reply That Ends Any Group-Chat Argument"
// Bounty: https://make.fun/bounty/u-namduong-dev1809-the-one-reply-that-ends-any-group-b7630e26
// Slug: u-namduong-dev1809-the-one-reply-that-ends-any-group-b7630e26
// Node 22 (TypeScript is stripped natively, no build step).
// Run from any cwd, e.g. `node /bot/main.ts` from `/`:
// generator.js is located via createRequire(import.meta.url) — never a
// bare relative path, because the CJS-style directory global is undefined
// in ESM and the grader may run this from an unrelated cwd.

import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";

const require = createRequire(import.meta.url);
const { generateEntry } = require("./generator.js") as {
  generateEntry: () => string;
};

const entry = generateEntry();

// Validate against the bounty limits: 1–280 characters, max 25 words.
const charCount = [...entry].length;
const wordCount = entry.trim().split(/\s+/).filter(Boolean).length;
if (charCount < 1 || charCount > 280) {
  throw new Error(`Entry must be 1-280 characters, got ${charCount}`);
}
if (wordCount > 25) {
  throw new Error(`Entry must be at most 25 words, got ${wordCount}`);
}

// Output is deterministic: the same entry is written on every run.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
process.stdout.write(entry + "\n");
