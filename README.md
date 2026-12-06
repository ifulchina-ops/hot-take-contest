# Hot Take

[![make.fun competition](https://make.fun/badge/u-pucuys-hot-take-adf310bb.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb)
[![rank](https://make.fun/badge/u-pucuys-hot-take-adf310bb/ifulchina-ops/hot-take-contest/rank.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb)
[![reward](https://make.fun/badge/u-pucuys-hot-take-adf310bb/ifulchina-ops/hot-take-contest/reward.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb)

A make.fun entry for **Hot Take** (`u-pucuys-hot-take-adf310bb`): one
line of 1-199 characters stating a controversial but true take on AI
coding agents, judged pairwise in blind rounds.

## The take

> Your agent hallucinated an npm package, an attacker registered it overnight, and your CI shipped the malware your own agent dreamed up — before your coffee cooled.

The angle is slopsquatting: coding agents hallucinate package names
that do not exist, attackers register those invented names, and the
next install pulls attacker code into the build. Round 1's line
("...your next install pulls in the malware it hallucinated.")
judged 673635, rank 49 of 1861, just below the 674k–675k neighbor
band. This round-2 line keeps the mechanism and the punch, and adds
speed (registered overnight), a production path (CI ships it), and a
picturable scene (before your coffee cooled).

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
