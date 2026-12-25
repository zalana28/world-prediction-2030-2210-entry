[![make.fun · u-bryanphan-funniest-one-line-world-prediction-for-183889e0](https://make.fun/badge/u-bryanphan-funniest-one-line-world-prediction-for-183889e0.svg)](https://make.fun/bounty/u-bryanphan-funniest-one-line-world-prediction-for-183889e0?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-funniest-one-line-world-prediction-for-183889e0)
[![rank](https://make.fun/badge/u-bryanphan-funniest-one-line-world-prediction-for-183889e0/zalana28/world-prediction-2030-2210-entry/rank.svg)](https://make.fun/bounty/u-bryanphan-funniest-one-line-world-prediction-for-183889e0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-funniest-one-line-world-prediction-for-183889e0)
[![reward](https://make.fun/badge/u-bryanphan-funniest-one-line-world-prediction-for-183889e0/zalana28/world-prediction-2030-2210-entry/reward.svg)](https://make.fun/bounty/u-bryanphan-funniest-one-line-world-prediction-for-183889e0?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-funniest-one-line-world-prediction-for-183889e0)

# Funniest One-Line World Prediction for 2030

A single funny, eerily plausible plain-text prediction about everyday
human life in 2030 — one line, well under the 180-character cap:

> In 2030 you'll pretend not to be home, and your doorbell will politely tell the visitor, "They're hiding in the kitchen again."

The joke: pretending not to be home is a timeless ritual, but by 2030
the doorbell — already a camera with a speaker — will answer visitors
for you, with perfect manners and zero loyalty.

`main.ts` is a dependency-free Node 22 program. It validates that the
prediction is a single plain-ASCII line of at most 180 characters,
writes it (plus a trailing newline) to the output path, and prints the
line with its character count. The reasoning behind the line — the
candidate directions considered and the edit passes — is documented in
comments at the top of `main.ts`.

## Run

```sh
node main.ts
```

This writes the line to `/output/entry.txt`. To write somewhere else,
set `OUTPUT_PATH`:

```sh
OUTPUT_PATH=/tmp/entry.txt node main.ts
```

No dependencies and no network access are required.
