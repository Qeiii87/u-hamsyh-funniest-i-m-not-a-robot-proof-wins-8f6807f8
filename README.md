# Funniest "I'm Not a Robot" Proof Wins

[![make.fun](https://make.fun/badge/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8.svg)](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)
[![rank](https://make.fun/badge/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/Qeiii87/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/rank.svg)](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)
[![reward](https://make.fun/badge/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/Qeiii87/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/reward.svg)](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)

Entry for the [Funniest "I'm Not a Robot" Proof Wins](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8) bounty on make.fun.

## The entry

> I once argued with a CAPTCHA for ten minutes, lost, and still typed my password wrong twice out of spite.

A single sentence (20 words, 105 characters) proving its writer is human: only a person argues with a CAPTCHA, loses, and then mistypes their own password twice out of pure spite.

## How it runs

```sh
node main.ts
```

`main.ts` reads `entry.txt` (resolved via `new URL('./entry.txt', import.meta.url)`, so it works from any working directory) and writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`.
