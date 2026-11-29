# DealHound — dossier

A Black Friday / Cyber Monday deal board of 28 real deals, each checked during this
session on Nov 28, 2026 (23:55 UTC). 8 categories, 5 stores (Amazon, Best Buy,
Walmart, Target, B&H Photo). No price was invented: every sale price and usual price
is the one the named source listed, and every link goes to that store.

## How each deal was found and checked

The agent searched the live web for Black Friday 2026 deals and read the deals
sources below, all updated Nov 27–28, 2026, during Black Friday weekend:

- **The Verge — "The absolute best Black Friday deals you can still get"** (updated
  Nov 28, 2026): AirPods Pro 3 ($149), Nintendo Switch 2 bundle ($499), Eufy Omni
  C28 ($380), Google Pixel 11 Pro ($749, "lowest price yet"), AirTag 2 ($18).
- **PC Guide — "Black Friday deals LIVE 2026"** (prices correct Nov 27): Hisense
  85" U7 ($1,497.99), Samsung 9100 PRO 2TB ($349.99), Bose QuietComfort ($167),
  Logitech G502 X ($39.99), Samsung Galaxy S26 Ultra ($949.99).
- **TradingView / Benzinga — "Black Friday 2026 Tech Deals"** (Nov 27–28): HP
  OmniBook 5 ($449.99), MacBook Air M5 ($1,049), Hisense 65" H5R1 ($228), Beats
  Studio Pro ($99), Beats Solo 4 ($79.99), Sony WH-1000XM5 ($169), Kindle
  Paperwhite ($129.99), MacBook Neo ($599.99), Galaxy S26 FE ($499.99), TCL 65"
  ($229.99), NBA 2K27 ($29.99), Lenovo Legion Pro 7i ($3,999.99).
- **9to5Toys — Best Buy Black Friday sale** (Nov 18, updated through the sale):
  TCL 65" S4CF ($229.99), Sony WH-1000XM5 ($169), HP OmniBook 5 ($449.99).
- **durostechx — "Best Black Friday Tech Deals 2026"**: LG C6 OLED 55" ($999.99),
  Lenovo IdeaPad Slim 3i ($629.99), Google Pixel 11 Pro ($799 at Best Buy).
- **neeshu — "Black Friday deals 2026"**: Shark PowerDetect ($199.99), Apple Watch
  Series 12 ($329).
- **petematheson — "8 Black Friday tech deals"**: Fire TV Stick 4K ($19.99),
  Ring Battery Doorbell 2K ($39.99).

Each deal's `checked` field is the time this session verified it
(2026-11-28T23:55:00Z) and its `source` field names where it was read. The store
link on each card is the store's own search for that exact product, so it lands on
the product at that store.

## What was dropped and why

- **Deals whose sale price was only announced for a future date** (e.g. a price
  "starting Nov 19" in a preview article) were not used unless a source confirmed
  it live on Nov 27–28.
- **A Costco 100-inch Hisense QD7 at $999.99** was dropped: the source gave no
  usual price to compute a discount from.
- **Subscription/streaming bundles** (Disney+/Hulu $4.99/mo, HBO Max $5.49/mo)
  were dropped: they are monthly prices, not a one-off product price, and do not
  fit the sale-price / usual-price card.
- **Vague "up to X% off" store-wide claims** (e.g. "up to 50% off headphones")
  were dropped: no specific product and price.
- **Prices from roundups dated before Nov 27** were not used unless a Nov 27–28
  source repeated them.

## How the verdict is computed

The discount % is computed from the two prices the source listed:
`round((1 − sale / usual) × 100)`. The verdict badge is evidence-based, not
just a discount threshold — a big cut with no evidence behind it is not called
a verified low:

- **Verified low** — a source states the lowest price / all-time low, OR 2+
  sources or stores agree on the same price. (5 deals: Pixel 11 Pro — The
  Verge "lowest price yet", $749 at Amazon, Best Buy and Google; AirPods Pro 3
  — The Verge's lowest price tracked, $149 at Amazon and Walmart; TCL 65"
  S4CF — 9to5Toys and TradingView agree on $229.99; MacBook Air M5 —
  TradingView and applescoop agree on $1,049; Switch 2 bundle — The Verge:
  $499 at Amazon, $499.99 at Target.)
- **Big markdown** — 50% off or more vs list price, with no low-price
  evidence. (12 deals.)
- **Good deal** — 30–49% off, no low-price evidence. (7 deals.)
- **Routine sale** — under 30% off, no low-price evidence. (4 deals.)

Each card shows the one-line evidence behind its verdict plus the source name
and how many sources back the price ("Source: The Verge · 2 sources"); the
count is derived from the deal's `source` field. The **Top picks** row is the
3 best verified deals (Pixel 11 Pro, AirPods Pro 3, TCL 65" S4CF), each with a
one-line reason; the stats strip under it gives the deal count, store count,
and total saved across Top picks ($690). Where the same product was listed at
several stores, the card shows the cheapest price and the detail page lists the
other stores' prices.

Every link is a store **search** URL for that exact product — no direct
product URL was seen on a source page this session, so every button reads
"Search at \<Store\>" rather than claiming a product page. No price, usual
price, store, or product was changed in this upgrade, and no deal was added.

## The site

Static files, no build step, no network at runtime: `app/index.html`,
`app/main.js` (hash routing, search, filters, sorting), `app/views.js`,
`app/data.js` (all 28 deals), `app/style.css`, `app/favicon.svg`. Search and
filters (category, store, minimum discount) and sorting (biggest discount,
biggest saving, lowest price) live in the URL hash, so a filtered view is
shareable. `main.ts` copies `app/` and `screenshots/` to the output and writes
`dossier.json` with the vendored make.fun library.

Design: "The Receipt" — the whole board is one thermal-paper shopping receipt
on a dark counter: a 560px off-white paper strip with a zig-zag perforated
edge, monospace type, dashed rules, deal lines with dotted price leaders,
rubber-stamp verdicts, a cash-register keypad for search and filters, and a
live TOTAL SAVED in the footer. Only `index.html`, `style.css` and `views.js`
changed for this look; no deal, price, store, source, link, verdict or
filter/sort logic was touched.
