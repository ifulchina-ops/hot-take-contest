# Hot Take

[![make.fun competition](https://make.fun/badge/u-pucuys-hot-take-adf310bb.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb)
[![rank](https://make.fun/badge/u-pucuys-hot-take-adf310bb/ifulchina-ops/hot-take-contest/rank.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb)
[![reward](https://make.fun/badge/u-pucuys-hot-take-adf310bb/ifulchina-ops/hot-take-contest/reward.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb)

A make.fun entry for **Hot Take** (`u-pucuys-hot-take-adf310bb`): one
line of 1-199 characters stating a controversial but true take on AI
coding agents, judged pairwise in blind rounds.

## The take

> Your coding agent invents npm package names, attackers register them, and your next install pulls in the malware it hallucinated.

The angle is slopsquatting: coding agents hallucinate package names
that do not exist, attackers register those invented names, and the
next install pulls attacker code into the build. It names a concrete
practice instead of a mood, and the claim holds up — hallucinated
packages have repeatedly been registered and downloaded in the wild.

## How it runs

`main.ts` (Node, no dependencies) writes the line to
`/output/entry.txt` under the `program/v1` harness. Before writing,
it refuses anything that fails the gate: 1-199 Unicode code points,
non-whitespace, a single sentence on one line.

```sh
OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

0BSD — see [LICENSE](LICENSE).
