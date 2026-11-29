// DealHound: the deal list, one deal per page, on hash routes. Search, filters and
// sorting live in the URL hash, so a filtered view is shareable: copy the address bar.
//
//   #/                                          the list
//   #/?q=airpods&cat=Audio&store=Amazon&min=30&sort=discount
//   #/deal/<id>                                  one deal
//
// window.__shotReady is false while a page renders and true once it is on screen,
// so a screenshot script knows when to capture.

import { categories, deals, discount, saving, stores } from "./data.js";
import { deal, list, missing, rows } from "./views.js";

const app = document.getElementById("app");

function readState() {
  const params = new URLSearchParams((location.hash.split("?")[1] || "").replace(/^#/, ""));
  return {
    q: params.get("q") || "",
    cat: params.get("cat") || "",
    store: params.get("store") || "",
    min: Number(params.get("min") || 0) || 0,
    sort: params.get("sort") || "discount",
  };
}

function writeState(state, replace) {
  const params = new URLSearchParams();
  if (state.q) params.set("q", state.q);
  if (state.cat) params.set("cat", state.cat);
  if (state.store) params.set("store", state.store);
  if (state.min) params.set("min", String(state.min));
  if (state.sort !== "discount") params.set("sort", state.sort);
  const qs = params.toString();
  const hash = "#/" + (qs ? "?" + qs : "");
  if (replace) history.replaceState(null, "", hash);
  else if (location.hash !== hash) history.pushState(null, "", hash);
}

function applyFilters(state) {
  const q = state.q.trim().toLowerCase();
  let out = deals.filter((d) => {
    if (state.cat && d.category !== state.cat) return false;
    if (state.store && d.store !== state.store) return false;
    if (discount(d) < state.min) return false;
    if (q && !(d.title + " " + d.store + " " + d.category).toLowerCase().includes(q)) return false;
    return true;
  });
  if (state.sort === "saving") out = [...out].sort((a, b) => saving(b) - saving(a));
  else if (state.sort === "price") out = [...out].sort((a, b) => a.price - b.price);
  else out = [...out].sort((a, b) => discount(b) - discount(a));
  return out;
}

function bindFilters(state) {
  const q = app.querySelector("#q");
  const cat = app.querySelector("#f-cat");
  const store = app.querySelector("#f-store");
  const min = app.querySelector("#f-min");
  const sort = app.querySelector("#f-sort");
  const toggle = app.querySelector("#f-toggle");
  const panel = app.querySelector("#f-panel");
  const chips = [...app.querySelectorAll("#f-chips .chip")];
  const shown = app.querySelector(".deals");
  const count = app.querySelector(".count");
  const syncChips = (value) => {
    chips.forEach((c) => c.classList.toggle("on", c.dataset.cat === value));
  };
  const refresh = () => {
    const s = { q: q.value, cat: cat.value, store: store.value, min: Number(min.value), sort: sort.value };
    const filtered = applyFilters(s);
    shown.innerHTML = rows(filtered);
    count.textContent = `${filtered.length} of ${deals.length} deals · ${categories.length} categories · ${stores.length} stores`;
    syncChips(s.cat);
    writeState(s, true);
  };
  q.addEventListener("input", refresh);
  cat.addEventListener("change", refresh);
  store.addEventListener("change", refresh);
  min.addEventListener("change", refresh);
  sort.addEventListener("change", refresh);
  if (toggle && panel) {
    toggle.addEventListener("click", () => {
      const open = panel.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "Hide filters" : "Filters";
    });
  }
  chips.forEach((c) => {
    c.addEventListener("click", () => {
      cat.value = c.dataset.cat;
      refresh();
    });
  });
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | DealHound`;
    app.innerHTML = found ? deal(found) : missing();
  } else {
    const state = readState();
    document.title = "DealHound — Real Black Friday deals, checked";
    const filtered = applyFilters(state);
    app.innerHTML = list(filtered, state);
    bindFilters(state);
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
window.addEventListener("popstate", render);
render();
