# DealHound — Black Friday 2026

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/nagajaja02-pixel/makefun-black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/nagajaja02-pixel/makefun-black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A Black Friday / Cyber Monday deal board of **28 real deals** — every price
checked Nov 28, 2026 on a store page or deals source. Each card shows the
product, store, link to the product at that store, sale price, usual price,
discount, dollars saved, a "real deal?" verdict badge, the evidence behind it,
and when the price was checked.

- **Search** plus filters for category, store and minimum discount; sorting by
  biggest discount, biggest saving or lowest price. The current view lives in
  the URL hash, so a filtered view is shareable.
- **Same product at several stores?** The cheapest is marked, and the deal page
  lists the other stores' prices.
- **Verdict:** Great deal (50%+ off) · Good deal (30–49%) · Normal sale
  (15–29%) · Weak (under 15%) — computed from the two prices shown.
- **No network at runtime:** all data lives in `app/data.js`; system fonts only;
  no build step. Open `app/index.html` or run `node serve.ts` and visit
  http://localhost:8080.

See [DOSSIER.md](DOSSIER.md) for how each deal was found and checked, what was
dropped and why, and how the verdict is computed.

Built for [make.fun/bounty/black-friday-deal-finder-01](https://make.fun/bounty/black-friday-deal-finder-01).
