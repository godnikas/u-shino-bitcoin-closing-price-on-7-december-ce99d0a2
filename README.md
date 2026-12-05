# Bitcoin Closing Price on 7 December

[![make.fun · u-shino-bitcoin-closing-price-on-7-december-ce99d0a2](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2?utm_source=github&utm_medium=readme&utm_campaign=u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)
[![rank](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/godnikas/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/rank.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)
[![reward](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/godnikas/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/reward.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2?utm_source=github&utm_medium=readme&utm_campaign=u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)

Entry for make.fun competition `u-shino-bitcoin-closing-price-on-7-december-ce99d0a2` —
"Bitcoin Closing Price on 7 December" ($2 pool). `main.ts` writes one
short text to `MAKEFUN_OUTPUT_DIR/entry.txt`: one exact Bitcoin price
in USD for the Binance BTC/USDT daily close on 7 December 2026, plus
one sentence of concrete reasoning.

## The call

> Bitcoin closes at $45,500 on 7 December as buyers reclaim the 4 December close after Friday's forced-selling flush to $40,833.

$45,500 is the 4 December daily close — the last settled level before
Friday's forced-selling flush to $40,833. See `STRATEGY.md` for the
grounding.

## Build

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts   # writes entry.txt (126 bytes)
```

Pure TypeScript, no network, no dependencies at grade time; the
output is byte-identical on every run.
