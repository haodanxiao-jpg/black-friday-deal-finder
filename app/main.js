// DealBoard wiring: fills the filter controls, routes between the board and deal detail pages on the hash,
// and re-renders whenever a control changes. All data is local (data.js); nothing is fetched.

import { deals, categories, stores, CHECKED_LABEL } from "./data.js";
import { applyBoard } from "./filters.js";
import { discountPct } from "./format.js";
import { boardView, detailView, highlightsStrip } from "./render.js";

const state = { query: "", category: "All", store: "All stores", minDiscount: 0, verdictOnly: "", sort: "score" };
const app = document.getElementById("app");
const controls = document.getElementById("controls");

function fillSelect(id, options) {
  const el = document.getElementById(id);
  el.innerHTML = options.map((o) => `<option>${o}</option>`).join("");
}

fillSelect("cat", categories);
fillSelect("store", stores);

function counts() {
  return {
    total: deals.length,
    newLow: deals.filter((d) => d.verdict === "new-low").length,
    maxPct: Math.max(...deals.map(discountPct)),
  };
}

function renderBoard() {
  controls.style.display = "";
  const top = [...deals].sort((a, b) => discountPct(b) - discountPct(a)).slice(0, 3);
  const hero = `<section class="hero"><h1>Black Friday 2026, checked.</h1>
    <p>${deals.length} deals from ${stores.length - 1} stores, each with its usual price, its discount and an honest verdict. ${CHECKED_LABEL}.</p></section>`;
  app.innerHTML = hero + highlightsStrip(top) + boardView(applyBoard(deals, state), state, counts());
}

function renderDetail(id) {
  const deal = deals.find((d) => d.id === id);
  controls.style.display = "none";
  app.innerHTML = deal ? detailView(deal, deals) : `<p class="empty">That deal is no longer listed. <a href="#/">Back to the board</a></p>`;
  window.scrollTo(0, 0);
}

function route() {
  const match = location.hash.match(/^#\/deal\/(.+)$/);
  if (match) renderDetail(decodeURIComponent(match[1]));
  else renderBoard();
}

function bind(id, event, apply) {
  document.getElementById(id).addEventListener(event, (e) => { apply(e.target); route(); });
}

bind("q", "input", (el) => { state.query = el.value; });
bind("cat", "change", (el) => { state.category = el.value; });
bind("store", "change", (el) => { state.store = el.value; });
bind("mindisc", "change", (el) => { state.minDiscount = Number(el.value); });
bind("verdict", "change", (el) => { state.verdictOnly = el.value; });
bind("sort", "change", (el) => { state.sort = el.value; });
document.getElementById("clear").addEventListener("click", () => {
  Object.assign(state, { query: "", category: "All", store: "All stores", minDiscount: 0, verdictOnly: "", sort: "score" });
  document.getElementById("q").value = "";
  document.getElementById("cat").value = "All";
  document.getElementById("store").value = "All stores";
  document.getElementById("mindisc").value = "0";
  document.getElementById("verdict").value = "";
  document.getElementById("sort").value = "score";
  route();
});

window.addEventListener("hashchange", route);
route();
