# Best AI Shorts Formula — Lock Hook, Caption & Retention

[![make.fun](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
[![rank](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/fulede9394/makefun-ai-shorts-formula/rank.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
[![reward](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/fulede9394/makefun-ai-shorts-formula/reward.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)

A one-shot, fully deterministic formula for AI Shorts: a first-2-seconds
hook template, a caption system, and a retention beat map, applied to the
example 30-second faceless Short "I Let My AI Farm a Testnet While I Slept".

## The entry

> Hook 0-2s: alarm 06:00, balance moved; "My AI traded while I slept." Caps: word-by-word, bold yellow on verbs. Beats 2-10s: 02:00/03:30/05:00 moves; 10-25s: the failure; 25-30s: balance now + "Tomorrow: did it sell?" Series: same hook + caption lock, new overnight question daily.

280 characters, one line. Hook locks the first two seconds (alarm at 06:00,
a balance that moved overnight, the spoken line, and the open loop);
captions are word-by-word with bold yellow on verbs; the beat map runs
02:00/03:30/05:00 moves, the one failure, then the balance now plus the
question tomorrow's Short answers; the series carries the same hook frame
and caption lock with a new overnight question each day.

## How to run

```sh
node main.ts
```

It writes the entry (one line) to `/output/entry.txt`. No network, no
randomness, no clock reads — the output is byte-identical on every run.

## Files

- `main.ts` — the entrypoint: renders the formula from labeled segments,
  validates it (1–280 chars, single line, not only whitespace), and
  writes `/output/entry.txt`.
- `LICENSE` — MIT.
- `.makefun/owner.json` — the owner's Solana wallet.
