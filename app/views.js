// Rendering: the deal list (with filters, top picks, stats) and one deal's page.
// No network, no images: every card is text, prices and badges, so the page
// renders the same offline.

import {
  categories, cheapestNote, deals, discount, saving, sourceMeta, stores,
  topPickSaving, TOP_PICKS, TOP_PICK_REASON, verdict,
} from "./data.js";

export function fmt(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 });
}

export function checkedShort(iso) {
  const d = new Date(iso);
  return d.toUTCString().slice(0, 22) + " UTC";
}

function verdictClass(v) {
  return v === "Verified low" ? "verified" : v === "Big markdown" ? "markdown" : v === "Good deal" ? "good" : "routine";
}

function srcLine(d) {
  const m = sourceMeta(d);
  return `<p class="src">Source: ${m.src} &middot; ${m.sources} source${m.sources > 1 ? "s" : ""}</p>`;
}

function buyLabel(d) {
  // Every link in data.js is a store search URL, not a product page we saw.
  return `Search at ${d.store}`;
}

export function card(d) {
  const p = discount(d);
  const v = verdict(d);
  const note = cheapestNote(d);
  return `<article class="card">
    <div class="card-top">
      <span class="store">${d.store}</span>
      <span class="cat">${d.category}</span>
    </div>
    <h3><a href="#/deal/${d.id}">${d.title}</a></h3>
    <div class="prices">
      <span class="price">${fmt(d.price)}</span>
      <span class="was">${fmt(d.was)}</span>
      <span class="pct">-${p}%</span>
    </div>
    ${srcLine(d)}
    <div class="badges">
      <span class="verdict ${verdictClass(v)}">${v}</span>
      <span class="save">Save ${fmt(saving(d))}</span>
    </div>
    <p class="evidence">${d.evidence}</p>
    ${note ? `<p class="cheapest">${note}</p>` : ""}
    <p class="checked">Checked ${checkedShort(d.checked)}</p>
    <a class="buy" href="${d.url}" target="_blank" rel="noopener">${buyLabel(d)} &rarr;</a>
  </article>`;
}

function topCard(d) {
  const p = discount(d);
  return `<article class="topcard">
    <div class="card-top">
      <span class="store">${d.store}</span>
      <span class="cat">${d.category}</span>
    </div>
    <h3><a href="#/deal/${d.id}">${d.title}</a></h3>
    <div class="prices">
      <span class="price">${fmt(d.price)}</span>
      <span class="was">${fmt(d.was)}</span>
      <span class="pct">-${p}%</span>
    </div>
    <div class="badges">
      <span class="verdict ${verdictClass(verdict(d))}">${verdict(d)}</span>
      <span class="save">Save ${fmt(saving(d))}</span>
    </div>
    <p class="evidence">${TOP_PICK_REASON[d.id] || d.evidence}</p>
  </article>`;
}

function topPicks() {
  const picks = TOP_PICKS.map((id) => deals.find((d) => d.id === id)).filter(Boolean);
  if (picks.length === 0) return "";
  return `<section class="toppicks" aria-label="Top picks">
    <h2>Top picks — best verified deals</h2>
    <div class="toprow">${picks.map(topCard).join("")}</div>
  </section>
  <p class="stats">${deals.length} deals &middot; ${stores.length} stores &middot; ${fmt(topPickSaving())} saved across Top picks</p>`;
}

export function rows(list) {
  if (list.length === 0) {
    return `<p class="empty">No deals match these filters. <a href="#/">Clear filters</a>.</p>`;
  }
  return list.map(card).join("");
}

export function list(list, state) {
  const opts = (arr, cur, allLabel) =>
    `<option value="">${allLabel}</option>` +
    arr.map((x) => `<option value="${x}"${x === cur ? " selected" : ""}>${x}</option>`).join("");
  const chips = [`<button type="button" class="chip${!state.cat ? " on" : ""}" data-cat="">All</button>`]
    .concat(categories.map((c) => `<button type="button" class="chip${state.cat === c ? " on" : ""}" data-cat="${c}">${c}</button>`))
    .join("");
  return `${topPicks()}
  <section class="filters">
    <div class="filter-row">
      <input id="q" type="search" placeholder="Search deals, products, stores..." value="${state.q}" aria-label="Search deals">
      <button id="f-toggle" type="button" aria-expanded="false" aria-controls="f-panel">Filters</button>
    </div>
    <div class="chips" id="f-chips" role="group" aria-label="Category">${chips}</div>
    <div class="filter-panel" id="f-panel">
      <label>Category
        <select id="f-cat">${opts(categories, state.cat, "All categories")}</select>
      </label>
      <label>Store
        <select id="f-store">${opts(stores, state.store, "All stores")}</select>
      </label>
      <label>Min. discount
        <select id="f-min">
          <option value="0"${state.min === 0 ? " selected" : ""}>Any discount</option>
          <option value="30"${state.min === 30 ? " selected" : ""}>30% off or more</option>
          <option value="40"${state.min === 40 ? " selected" : ""}>40% off or more</option>
          <option value="50"${state.min === 50 ? " selected" : ""}>50% off or more</option>
        </select>
      </label>
      <label>Sort by
        <select id="f-sort">
          <option value="discount"${state.sort === "discount" ? " selected" : ""}>Biggest discount</option>
          <option value="saving"${state.sort === "saving" ? " selected" : ""}>Biggest saving</option>
          <option value="price"${state.sort === "price" ? " selected" : ""}>Lowest price</option>
        </select>
      </label>
    </div>
  </section>
  <p class="count">${list.length} of ${deals.length} deals &middot; ${categories.length} categories &middot; ${stores.length} stores</p>
  <div class="deals">${rows(list)}</div>`;
}

export function deal(d) {
  const p = discount(d);
  const v = verdict(d);
  const note = cheapestNote(d);
  const m = sourceMeta(d);
  const others = (d.alsoAt || [])
    .map((o) => `<li>${o.store}: <strong>${fmt(o.price)}</strong>${o.price > d.price ? ` ($${(o.price - d.price).toFixed(2)} more)` : " (same price)"}</li>`)
    .join("");
  return `<article class="detail">
    <p class="back"><a href="#/">&larr; All deals</a></p>
    <div class="card-top">
      <span class="store">${d.store}</span>
      <span class="cat">${d.category}</span>
    </div>
    <h2>${d.title}</h2>
    <div class="prices big">
      <span class="price">${fmt(d.price)}</span>
      <span class="was">${fmt(d.was)}</span>
      <span class="pct">-${p}%</span>
    </div>
    ${srcLine(d)}
    <div class="badges">
      <span class="verdict ${verdictClass(v)}">${v}</span>
      <span class="save">Save ${fmt(saving(d))}</span>
    </div>
    <p class="evidence">${d.evidence}</p>
    ${note ? `<p class="cheapest">${note}</p>` : ""}
    ${others ? `<h3>Same product elsewhere</h3><ul class="also">${others}</ul>` : ""}
    <h3>How this was checked</h3>
    <p>Price checked <strong>${checkedShort(d.checked)}</strong>. Usual price and sale price are the ones the source listed. Source: ${d.source} (${m.sources} source${m.sources > 1 ? "s" : ""}).</p>
    <p><a class="buy" href="${d.url}" target="_blank" rel="noopener">${buyLabel(d)} &rarr;</a></p>
  </article>`;
}

export function missing() {
  return `<p class="empty">That deal is not on this board. <a href="#/">Back to all deals</a>.</p>`;
}
