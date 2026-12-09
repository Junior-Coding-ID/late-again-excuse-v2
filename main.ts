// late-again-v3 — writes the one-line excuse to /output/entry.txt
// The judged artifact is /output/entry.txt, NOT stdout.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "entry.txt");
const outputPath = "/output/entry.txt";

const sha256 = (buf) => createHash("sha256").update(buf).digest("hex");

// 1. Read the source entry as raw bytes (byte-exact, no newline mangling).
const sourceBuf = readFileSync(sourcePath);
const text = sourceBuf.toString("utf8");

// 2. Validate: exactly one line, ASCII only, no leading/trailing whitespace.
if (text.includes("\n") || text.includes("\r")) {
  console.error("FAIL: entry.txt must be exactly one line");
  process.exit(1);
}
if (/[^\x00-\x7F]/.test(text)) {
  console.error("FAIL: entry.txt must be ASCII only");
  process.exit(1);
}
if (text !== text.trim()) {
  console.error("FAIL: entry.txt must not have leading/trailing whitespace");
  process.exit(1);
}
if (text.length === 0) {
  console.error("FAIL: entry.txt is empty");
  process.exit(1);
}

// 2b. Bounty gate: exactly one sentence, under 140 characters.
const terminators = (text.match(/[.!?]/g) || []).length;
if (terminators !== 1) {
  console.error(`FAIL: entry.txt must be exactly one sentence (found ${terminators} terminators)`);
  process.exit(1);
}
if (text.length >= 140) {
  console.error(`FAIL: entry.txt must be under 140 characters (found ${text.length})`);
  process.exit(1);
}
console.log(`GATE: 1 sentence, ${text.length} chars (< 140) — PASS`);

// 3. Write to /output/entry.txt (the file the grader reads).
mkdirSync("/output", { recursive: true });
writeFileSync(outputPath, sourceBuf);

// 4. Read back and verify: byte-for-byte equality AND matching sha256.
//    A hash mismatch is a hard failure even if the byte compare somehow passes.
const writtenBuf = readFileSync(outputPath);
if (!writtenBuf.equals(sourceBuf)) {
  console.error("FAIL: /output/entry.txt differs from entry.txt (byte mismatch)");
  process.exit(1);
}
const sourceHash = sha256(sourceBuf);
const writtenHash = sha256(writtenBuf);
if (sourceHash !== writtenHash) {
  console.error(`FAIL: sha256 mismatch (source ${sourceHash} vs output ${writtenHash})`);
  process.exit(1);
}
if (writtenBuf.length === 0 || writtenBuf[writtenBuf.length - 1] === 0x0a) {
  console.error("FAIL: /output/entry.txt is empty or ends with a trailing newline");
  process.exit(1);
}

console.log(`OK: /output/entry.txt written and verified byte-for-byte (${sourceBuf.length} bytes, 1 line)`);
console.log(`sha256: ${writtenHash}`);
