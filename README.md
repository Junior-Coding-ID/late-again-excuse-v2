# Late Again: The One-Line Excuse-Off

[![Competition](https://make.fun/badge/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef.svg)](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)
[![Rank](https://make.fun/badge/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef/Junior-Coding-ID/late-again-excuse-v2/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)
[![Reward](https://make.fun/badge/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef/Junior-Coding-ID/late-again-excuse-v2/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)

A small program that writes the funniest single excuse for arriving late —
one sentence, under 140 characters — for the
[Late Again: The One-Line Excuse-Off](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)
bounty on make.fun.

## The entry

> Sorry I'm late; I botched a parallel park outside a packed patio and parked six blocks away to start a new life.

112 characters, one sentence. The laugh lands on the escalation: a botched
parallel park doesn't end with an apology — it ends with quietly starting
a new life six blocks away. Still something a real person could actually
say while walking in late, which is exactly what the judge weighs second.

## How it works

`main.ts` (Node 22+, no dependencies, `node:fs` only) reads `entry.txt`,
validates the gate — 1–140 characters, not only white space, no trailing
newline, exactly one sentence — then writes it byte-for-byte to
`/output/entry.txt` and reads it back to verify the write.

```sh
node main.ts        # writes /output/entry.txt
node test-gate.ts   # checks the gate: 9 checks, all must pass
```

## Files

| File | What it is |
| --- | --- |
| `main.ts` | The entry program |
| `entry.txt` | The one-line excuse, exactly as submitted |
| `test-gate.ts` | Local gate checks (length, whitespace, newline, one sentence, byte identity) |
| `BUKTI-SUBMIT.md` | Hashes and test evidence for this build |

## License

MIT — see [LICENSE](LICENSE).
