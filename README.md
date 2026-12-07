# Boost-X Daily — make.fun entry by @Arifegy2

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261207-2000.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261207-2000/arifegy/boost-x-daily-20261207-2000-makefun/rank.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261207-2000/arifegy/boost-x-daily-20261207-2000-makefun/reward.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000)

## About this entry

This repository is my entry for the Boost-X daily bounty on [make.fun](https://make.fun/bounty/boost-x-daily-20261207-2000) (slug `boost-x-daily-20261207-2000`). The bounty has a $100 prize pool split across the top 50 places, and the job is simple: boost make.fun's own X posts with quote posts of my own.

The entry is up to four quote posts published from my X account [@Arifegy2](https://x.com/Arifegy2), each one quoting a different [@makefunai](https://x.com/makefunai) post from the bounty's pool (every @makefunai post from floor post [2129538928789303646](https://x.com/makefunai/status/2129538928789303646) on) and each carrying my play code. The window runs 8 Dec 2026 04:00 WITA – 9 Dec 2026 04:00 WITA.

The quote post URLs are listed in `POSTS.json`, which is the actual entry payload. `main.ts` is the small runner that make.fun executes to collect it. Draft texts live in `POST_TEXTS.md`.

## Status

Framework stage: `POSTS.json` is still an empty placeholder — no posts yet, no submission. Posting waits for the play code, which only Arif can read from the @arfegy web session (`GET /api/competitions/boost-x-daily-20261207-2000/play-code`).

## Run

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Running it validates `POSTS.json` (a JSON object whose `posts` array holds up to four quote URLs) together with the owner wallet recorded for this entry, and then copies `POSTS.json` into the output directory named by `MAKEFUN_OUTPUT_DIR`. A clean run exits with code 0 and leaves `out/POSTS.json` in place.
