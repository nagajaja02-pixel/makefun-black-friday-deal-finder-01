// Rendering: the deal list (receipt lines) and one deal's page, all as a
// thermal-paper receipt. No network, no images: every line is text, so the
// page renders the same offline. Data, prices, verdict logic, filters and
// hash routing are untouched — only the markup changed.

import {
  CHECKED, categories, cheapestNote, deals, discount, saving, sourceMeta, stores,
  topPickSaving, TOP_PICKS, TOP_PICK_REASON, verdict,
} from "./data.js";

export function fmt(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 });
}

export function checkedShort(iso) {
  const d = new Date(iso);
  return d.toUTCString().slice(0, 22) + " UTC";
}

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
function checkedReceipt(iso) {
  const d = new Date(iso);
  const hh = String(d.getUTCHours()).padStart(2, "0");
  const mm = String(d.getUTCMinutes()).padStart(2, "0");
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${hh}:${mm} UTC`;
}
function checkedHead() {
  const d = new Date(CHECKED);
  const hh = String(d.getUTCHours()).padStart(2, "0");
  const mm = String(d.getUTCMinutes()).padStart(2, "0");
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()} ${hh}:${mm} UTC`;
}

function verdictClass(v) {
  return v === "Verified low" ? "verified" : v === "Big markdown" ? "markdown" : v === "Good deal" ? "good" : "routine";
}

function srcLine(d) {
  const m = sourceMeta(d);
  return `<p class="l-src">Source: ${m.src} &middot; ${m.sources} source${m.sources > 1 ? "s" : ""}</p>`;
}

function buyLabel(d) {
  return `Search at ${d.store}`;
}

function stamp(v, i) {
  const rot = i % 2 === 0 ? "-2.5deg" : "2.5deg";
  const delay = Math.min(i, 10) * 15;
  return `<span class="stamp ${verdictClass(v)}" style="--r:${rot}; --d:${delay}ms">${v}</span>`;
}

function receiptHead() {
  return `<header class="r-head" style="--d:0ms">
    <h1>DEALHOUND</h1>
    <p class="sub">BLACK FRIDAY 2026 &middot; DEAL RECEIPT</p>
    <p class="meta">ITEMS ${deals.length} &middot; STORES ${stores.length} &middot; CHECKED ${checkedHead()}</p>
    <hr class="rule">
  </header>`;
}

export function card(d, i = 0) {
  const p = discount(d);
  const v = verdict(d);
  const m = sourceMeta(d);
  const delay = Math.min(i, 10) * 15;
  return `<article class="line" style="--d:${delay}ms">
    <div class="l-row">
      <a class="l-name" href="#/deal/${d.id}">[${d.store}] ${d.title}</a>
      <span class="l-dots" aria-hidden="true"></span>
      <span class="l-price">${fmt(d.price)}</span>
    </div>
    <p class="l-sub">WAS <s>${fmt(d.was)}</s> &nbsp;&middot;&nbsp; -${p}% &nbsp;&middot;&nbsp; <span class="save">SAVE ${fmt(saving(d))}</span></p>
    <p class="l-src">Source: ${m.src} &middot; ${m.sources} source${m.sources > 1 ? "s" : ""}</p>
    <p class="l-meta">Checked ${checkedReceipt(d.checked)}</p>
    <p class="l-ev">${d.evidence}</p>
    <div class="l-foot">
      ${stamp(v, i)}
      <a class="buy" href="${d.url}" target="_blank" rel="noopener">-&gt; GO TO STORE</a>
    </div>
  </article>`;
}

function topCard(d, i) {
  const p = discount(d);
  return `<div class="sp" style="--d:${Math.min(i, 10) * 15}ms">
    <div class="sp-row">
      <span class="sp-name"><a href="#/deal/${d.id}">${d.title}</a></span>
      <span class="sp-price">${fmt(d.price)}</span>
    </div>
    <p class="sp-why">${TOP_PICK_REASON[d.id] || d.evidence} <span class="sp-pct">(-${p}%)</span></p>
  </div>`;
}

function topPicks() {
  const picks = TOP_PICKS.map((id) => deals.find((d) => d.id === id)).filter(Boolean);
  if (picks.length === 0) return "";
  return `<section class="specials" aria-label="Manager's specials">
    <h2>MANAGER'S SPECIALS</h2>
    <div class="sp-wrap">${picks.map(topCard).join("")}</div>
  </section>`;
}

function totalBlock(list) {
  const total = list.reduce((s, d) => s + saving(d), 0);
  return `<div class="total">
    <div class="t-row"><span>TOTAL SAVED</span><span>${fmt(total)}</span></div>
    <div class="t-row"><span>ITEMS SHOWN</span><span>${list.length}</span></div>
  </div>`;
}

export function rows(list) {
  if (list.length === 0) {
    return `<p class="empty">NO ITEMS MATCH <a class="buy" href="#/">CLEAR FILTERS</a></p>${totalBlock(list)}`;
  }
  return list.map((d, i) => card(d, i)).join("") + totalBlock(list);
}

export function list(list, state) {
  const opts = (arr, cur, allLabel) =>
    `<option value="">${allLabel}</option>` +
    arr.map((x) => `<option value="${x}"${x === cur ? " selected" : ""}>${x}</option>`).join("");
  const chips = [`<button type="button" class="chip${!state.cat ? " on" : ""}" data-cat="">All</button>`]
    .concat(categories.map((c) => `<button type="button" class="chip${state.cat === c ? " on" : ""}" data-cat="${c}">${c}</button>`))
    .join("");
  return `${receiptHead()}
  ${topPicks()}
  <p class="stats-line">${deals.length} deals &middot; ${stores.length} stores &middot; ${fmt(topPickSaving())} saved on Top picks</p>
  <section class="keypad" aria-label="Filters">
    <div class="key-row">
      <input id="q" type="search" placeholder="SCAN ITEM — SEARCH DEALS..." value="${state.q}" aria-label="Search deals">
      <button id="f-toggle" type="button" aria-expanded="false" aria-controls="f-panel">FILTERS</button>
    </div>
    <div class="keys" id="f-chips" role="group" aria-label="Category">${chips}</div>
    <div class="key-panel" id="f-panel">
      <label>Category
        <select id="f-cat">${opts(categories, state.cat, "All categories")}</select>
      </label>
      <label>Store
        <select id="f-store">${opts(stores, state.store, "All stores")}</select>
      </label>
      <label>Min. off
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
  const all = [{ store: d.store, price: d.price }, ...(d.alsoAt || [])]
    .sort((a, b) => a.price - b.price);
  const low = all.length ? Math.min(...all.map((o) => o.price)) : null;
  const others = all
    .map((o) => `<li>${o.store.toUpperCase()}: <strong>${fmt(o.price)}</strong>${o.price === low ? ` <span class="low">&lt;&lt; LOWEST</span>` : ""}${o.store === d.store ? " (THIS DEAL)" : ""}</li>`)
    .join("");
  return `${receiptHead()}
  <article class="detail">
    <p class="back"><a href="#/">&larr; BACK TO RECEIPT</a></p>
    <h2>ITEM DETAIL</h2>
    <h3 class="d-title">${d.title}</h3>
    <div class="d-prices">
      <span class="price">${fmt(d.price)}</span>
      <span class="was"><s>${fmt(d.was)}</s></span>
      <span class="pct">-${p}%</span>
      <span class="save">SAVE ${fmt(saving(d))}</span>
    </div>
    <div class="d-stamp">${stamp(v, 0)}</div>
    ${srcLine(d)}
    <p class="l-ev">${d.evidence}</p>
    ${note ? `<p class="l-ev">${note}</p>` : ""}
    <p class="l-meta">Checked ${checkedReceipt(d.checked)}</p>
    ${others ? `<h3>SAME ITEM ELSEWHERE</h3><ul class="also">${others}</ul>` : ""}
    <h3>HOW THIS WAS CHECKED</h3>
    <p>Price checked <strong>${checkedShort(d.checked)}</strong>. Usual price and sale price are the ones the source listed. Source: ${d.source} (${m.sources} source${m.sources > 1 ? "s" : ""}).</p>
    <p><a class="buy" href="${d.url}" target="_blank" rel="noopener">-&gt; GO TO STORE</a></p>
  </article>`;
}

export function missing() {
  return `${receiptHead()}<p class="empty">ITEM NOT FOUND <a class="buy" href="#/">BACK TO RECEIPT</a></p>`;
}
