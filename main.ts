import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const text = readFileSync(join(here, "entry.txt"), "utf8");

// Gate (RULES.txt): UTF-8 text of 1 to 140 characters, not only white space.
if (text.length < 1 || text.length > 140) {
  throw new Error(`entry length ${text.length} outside 1-140 characters`);
}
if (text.trim().length === 0) {
  throw new Error("entry is only white space");
}
if (text.endsWith("\n")) {
  throw new Error("entry must not end with a trailing newline");
}
// One sentence: exactly one sentence-terminating mark at the end.
const terminators = (text.match(/[.!?]/g) ?? []).length;
if (terminators !== 1 || !/[.!?]$/.test(text)) {
  throw new Error("entry must be exactly one sentence");
}
// Write byte-for-byte to /output/entry.txt (no trailing newline added).
const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
// Verify the write: read back and compare byte-for-byte.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== text) {
  throw new Error("verify failed: /output/entry.txt differs from entry.txt");
}
console.log(`wrote ${text.length} characters to /output/entry.txt`);
