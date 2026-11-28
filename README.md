[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/haodanxiao-jpg/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/haodanxiao-jpg/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

# DealBoard — Checked Black Friday Deals 2026

A static Black Friday / Cyber Monday deal finder. 36 deals from 8 stores (Amazon, Walmart, Best Buy,
Target, Newegg, lululemon and more), each price-checked by the maker on 28 Nov 2026 against the named
source on the deal, with sale price, usual price, discount, store link, check time and an honest verdict
(★ new low, ✓ strong, ≈ routine, ⚠ inflated framing).

Features: live search, filters by category / store / minimum discount / verdict, five sort orders,
a biggest-price-drops highlights strip, a deal detail page per deal, and a same-product cross-store
price comparison (e.g. AirPods Pro 3 at Amazon vs Target).

## Run it

Serve `app/` with any static file server, e.g. `python3 -m http.server -d app 8080`, then open
http://localhost:8080. No build step and no network loads — all data lives in `app/data.js`.

## Hand it in (make.fun)

`mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` copies `app/` and `screenshots/` to `out/` and
writes `out/dossier.json` via `vendor/makefun-frontend.ts`.
