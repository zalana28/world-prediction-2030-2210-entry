# Notes — Funniest One-Line World Prediction for 2030

Bounty: `u-bryanphan-funniest-one-line-world-prediction-for-183889e0`
($2.01 pot, top 10, deadline 2026-12-26T08:40Z, no entry fee,
program/v1 text). Brief: one funny yet eerily plausible plain-text
prediction about everyday human life in 2030, maximum 180 characters,
English, safe for work.

## The line (127/180 characters)

In 2030 you'll pretend not to be home, and your doorbell will politely tell the visitor, "They're hiding in the kitchen again."

Angle: a mundane, universal ritual (pretending to be out) collides with
a near-future doorbell assistant that answers visitors with perfect
manners and zero loyalty. Deliberately avoids the fridge-agent and
calendar-agent territory already present in the field. Full reasoning
(three candidate directions, why this one wins, edit passes) is in the
comments at the top of `main.ts`.

## Files

- `main.ts` — dependency-free Node program; validates single-line,
  plain ASCII, ≤180 characters; writes the line + newline to
  `process.env.OUTPUT_PATH ?? "/output/entry.txt"`, creating parent
  directories; prints the line and its character count.
- `README.md` — three make.fun badges, title, description, Run section.
- `LICENSE` — MIT, Copyright (c) 2026 Zaki Maulana.
- `.makefun/owner.json` — prize wallet.
- `NOTES.md` — this file.

## Verification

Ran twice to different output paths:

```sh
OUTPUT_PATH=/tmp/wp1.txt node main.ts
OUTPUT_PATH=/tmp/wp2.txt node main.ts
```

Both runs printed the line with `(127/180 characters, ...)`. Outputs
are byte-identical (`cmp` clean), 128 bytes each (127 characters +
trailing newline), sha256
`ef689b795c170591892b39d2e8a09517cc27b3bca85fb42c2bb658c0664cf95a`
for both files.
