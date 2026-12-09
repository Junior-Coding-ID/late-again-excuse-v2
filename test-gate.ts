import { readFileSync, existsSync } from "node:fs";

const target = process.argv[2] ?? "/output/entry.txt";
let passed = 0;
let failed = 0;
function check(name: string, ok: boolean, detail = ""): void {
  if (ok) {
    passed++;
    console.log(`PASS: ${name}`);
  } else {
    failed++;
    console.log(`FAIL: ${name}${detail ? ` — ${detail}` : ""}`);
  }
}

check("output file exists", existsSync(target));
const text = existsSync(target) ? readFileSync(target, "utf8") : "";
check("is valid UTF-8 text", typeof text === "string");
check("length 1-140 characters", text.length >= 1 && text.length <= 140, `got ${text.length}`);
check("not only white space", text.trim().length > 0);
check("no trailing newline", !text.endsWith("\n"));
check("no leading/trailing whitespace", text === text.trim());
check("single line", !text.includes("\n") && !text.includes("\r"));
const terminators = (text.match(/[.!?]/g) ?? []).length;
check("exactly one sentence", terminators === 1 && /[.!?]$/.test(text), `terminators=${terminators}`);
check(
  "matches source entry.txt byte-for-byte",
  existsSync("entry.txt") && readFileSync("entry.txt", "utf8") === text,
);

console.log(`\ntest-gate: ${passed} passed, ${failed} failed`);
if (failed > 0) process.exit(1);
