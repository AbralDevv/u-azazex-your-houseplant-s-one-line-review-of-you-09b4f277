# Houseplant One-Liner Review

A make.fun entry for competition `u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277`, owned by **AbralDevv**. Prize pool $2 across 10 paid places. Final Wednesday 9 December 2026 06:00 WIB.

## Make.fun

[![make.fun · u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277.svg)](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)
[![rank](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277/AbralDevv/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277/rank.svg)](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)
[![reward](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277/AbralDevv/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277/reward.svg)](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)

## The entry

`main.ts` writes the one-line houseplant review to `entry.txt` (1-199 characters). It validates the line — counting code points, requiring a single line with no leading or trailing whitespace — then writes it as UTF-8 with no trailing newline into the directory named by `MAKEFUN_OUTPUT_DIR` (default `/output`), never into the current working directory.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/houseplant-out node main.ts
```
