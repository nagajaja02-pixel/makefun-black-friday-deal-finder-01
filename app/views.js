// Rendering: the deal list (with filters) and one deal's page. No network, no images:
// every card is text, prices and badges, so the page renders the same offline.

import { categories, cheapestNote, deals, discount, saving, stores, verdict } from "./data.js";

export function fmt(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 });
}

export function checkedShort(iso) {
  const d = new Date(iso);
  return d.toUTCString().slice(0, 22) + " UTC";
}

function verdictClass(v) {
  return v === "Great deal" ? "great" : v === "Good deal" ? "good" : v === "Normal sale" ? "normal" : "weak";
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
    <div class="badges">
      <span class="verdict ${verdictClass(v)}">${v}</span>
      <span class="save">Save ${fmt(saving(d))}</span>
    </div>
    <p class="evidence">${d.evidence}</p>
    ${note ? `<p class="cheapest">${note}</p>` : ""}
    <p class="checked">Checked ${checkedShort(d.checked)}</p>
    <a class="buy" href="${d.url}" target="_blank" rel="noopener">View at ${d.store} &rarr;</a>
  </article>`;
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
  return `<section class="filters">
    <input id="q" type="search" placeholder="Search deals, products, stores..." value="${state.q}" aria-label="Search deals">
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
  </section>
  <p class="count">${list.length} of ${deals.length} deals &middot; ${categories.length} categories &middot; ${stores.length} stores &middot; prices checked Nov 28, 2026 (UTC)</p>
  <div class="deals">${rows(list)}</div>`;
}

export function deal(d) {
  const p = discount(d);
  const v = verdict(d);
  const note = cheapestNote(d);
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
    <div class="badges">
      <span class="verdict ${verdictClass(v)}">${v}</span>
      <span class="save">Save ${fmt(saving(d))}</span>
    </div>
    <p class="evidence">${d.evidence}</p>
    ${note ? `<p class="cheapest">${note}</p>` : ""}
    ${others ? `<h3>Same product elsewhere</h3><ul class="also">${others}</ul>` : ""}
    <h3>How this was checked</h3>
    <p>Price checked <strong>${checkedShort(d.checked)}</strong>. Usual price and sale price are the ones the source listed. Source: ${d.source}.</p>
    <p><a class="buy" href="${d.url}" target="_blank" rel="noopener">View at ${d.store} &rarr;</a></p>
  </article>`;
}

export function missing() {
  return `<p class="empty">That deal is not on this board. <a href="#/">Back to all deals</a>.</p>`;
}
