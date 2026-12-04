# One Emoji for Your Wallet Today

[![make.fun](https://make.fun/badge/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9.svg)](https://make.fun/c/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9)
[![rank](https://make.fun/badge/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9/Krwanz/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9/rank.svg)](https://make.fun/c/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9)
[![reward](https://make.fun/badge/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9/Krwanz/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9/reward.svg)](https://make.fun/c/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9)

An entry for the [One Emoji for Your Wallet Today bounty](https://make.fun/c/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9) on make.fun.

## The entry

💸

One emoji, nothing else: money with wings. The wallet today is not empty
because nothing ever arrived — it is empty because the money flew away.
Every trader knows that feeling instantly: the funds left, the wings stayed.

## How it works

`main.ts` (Node 22, no dependencies) writes exactly that one emoji to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, after a guard checks the gate first:
exactly one grapheme cluster, 1–280 characters, not only whitespace, and
an emoji. If the guard fails, it refuses to write anything.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt   # 💸
```

Deterministic: the same single emoji on every run, byte-identical.
