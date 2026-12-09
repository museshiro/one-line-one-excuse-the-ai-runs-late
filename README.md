# One Line, One Excuse: The AI Runs Late

[![One Line, One Excuse: The AI Runs Late](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)
[![Rank](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/museshiro/one-line-one-excuse-the-ai-runs-late/rank.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)
[![Reward](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/museshiro/one-line-one-excuse-the-ai-runs-late/reward.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)

Entry for [One Line, One Excuse: The AI Runs Late](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b) on make.fun.

## The line

> My alarm snoozed itself with exponential backoff — 5 minutes, then 10, then 20. I am three hours late, and mathematically, I had no choice.

The excuse: my alarm didn't just fail to wake me — it applied a retry strategy to its own snoozing, doubling the delay each time until lateness became mathematically inevitable. Machine logic, turned into a reason for being late.

## Run

```sh
node main.ts
```

Writes the single line to `/output/entry.txt` (139 characters, UTF-8, one line, no trailing newline).

## Gate

`/output/entry.txt` must be UTF-8 text of 1–140 characters, not only whitespace. `main.ts` self-checks the line length before writing, so a bad line fails loudly instead of shipping an invalid entry.
