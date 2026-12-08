# One Line, Anyone: Advice for a Fresh Start

[![make.fun bounty](https://make.fun/badge/u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb.svg)](https://make.fun/bounty/u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb)
[![rank](https://make.fun/emasinves0-commits/u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb)
[![reward](https://make.fun/emasinves0-commits/u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb)

A single sentence of advice for someone starting over, written to be acted on today and kind enough to tape to a mirror.

## Entry

> Make today small: one drawer, one meal, one walk — a life is rebuilt at that size.

## How it works

`main.ts` writes the entry line to `/output/entry.txt` (UTF-8, 1–120 characters), after a deterministic gate check on length and control characters. Runs identically under Bun and Node (`node --experimental-strip-types`).

## Run

```sh
bun run main.ts
# or
node --experimental-strip-types main.ts
```
