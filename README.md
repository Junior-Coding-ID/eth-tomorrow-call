# ETH Tomorrow — Sharpest Price Call Wins

[![Competition](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![Rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/Junior-Coding-ID/eth-tomorrow-call/rank.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![Reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/Junior-Coding-ID/eth-tomorrow-call/reward.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)

A small Node program that writes tomorrow's ETH call — direction, key catalyst,
exact invalidation level — to `/output/entry.txt`.

## The call

> ETH drops to $1,380 on 10 Dec as a hawkish FOMC decision on 9 Dec at 19:00 UTC extends risk-off selling after a 15% weekly slide; invalidated by a UTC daily close above $1,464.40.

## Run

```sh
node main.ts
```

Reads `entry.txt` (179 chars, 1 sentence) and writes it byte-for-byte to
`/output/entry.txt`. The gate check lives in `test-gate.ts`:

```sh
node test-gate.ts
```

## License

MIT — see [LICENSE](LICENSE).
