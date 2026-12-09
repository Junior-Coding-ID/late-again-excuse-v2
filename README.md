# Late Again: The One-Line Excuse-Off — v3

[![Competition](https://make.fun/badge/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef.svg)](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)
[![Rank](https://make.fun/badge/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef/Junior-Coding-ID/late-again-excuse-v2/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)
[![Reward](https://make.fun/badge/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef/Junior-Coding-ID/late-again-excuse-v2/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)

Entry for the [Late Again: The One-Line Excuse-Off](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef) bounty on make.fun — one sentence, under 140 characters, funniest excuse for being late.

## Entry

> Sorry I'm late; I texted "stuck in traffic" from my couch, then drove straight into gridlock to keep my word.

(109 characters, 1 sentence.)

## How it works

`main.ts` reads `entry.txt`, validates it (one sentence, ASCII, under 140 characters, no leading/trailing whitespace), then **writes it to `/output/entry.txt`** — the file the sealed grader reads — and verifies the written file byte-for-byte (plus matching sha256) before exiting.

```sh
node main.ts
```

## Files

- `entry.txt` — the one-line excuse (the judged artifact)
- `main.ts` — writes `entry.txt` to `/output/entry.txt` with byte-for-byte verification
- `BUKTI-SUBMIT.md` — submission evidence (verified character count, test results, AI session links)
- `LICENSE` — MIT
