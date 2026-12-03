# One-Line Office Joke Laugh-Off

[![make.fun](https://make.fun/badge.svg)](https://make.fun/c/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)
[![competition](https://make.fun/c/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/badge.svg)](https://make.fun/c/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)
[![license](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Ref: j11gmnzr — https://make.fun/r/j11gmnzr

One original one-line joke about office life, written for the
[make.fun](https://make.fun) bounty
`u-pucuys-one-line-office-joke-laugh-off-6a6d93c1` ($2, winner takes all).

## The joke

> I asked IT for a second monitor and got a second manager instead — now two people watch me do nothing on one screen.

116 characters, one line. A manager sits at the centre; the twist is fresh
(asked for hardware, got supervision instead) — no printer, Monday or meeting
cliché, no setup to explain, nothing spelled out afterwards.

## How it is built

`main.ts` (Node standard library only) writes the fixed joke string to
`/output/entry.txt`, as the program/v1 harness requires. The output is a
constant, so every run is byte-for-byte identical.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # harness entry point
cat out/entry.txt
```

Gate: `/output/entry.txt` must be UTF-8 text of 1 to 200 characters, not only
white space — this entry is 116 characters, one line, no trailing newline.
