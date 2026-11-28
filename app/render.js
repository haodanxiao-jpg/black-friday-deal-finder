// Rendering: deal cards for the board, the price-drop highlights strip and the deal detail view.

import { money, discountPct, savings, verdictOf, escapeHtml } from "./format.js";
import { sameProductElsewhere } from "./filters.js";

export function dealCard(deal) {
  const v = verdictOf(deal);
  return `<article class="card">
    <div class="card-top"><span class="store">${escapeHtml(deal.store)}</span><span class="pct">-${discountPct(deal)}%</span></div>
    <h3><a href="#/deal/${deal.id}">${escapeHtml(deal.title)}</a></h3>
    <p class="prices"><strong>${money(deal.price)}</strong> <s>${money(deal.was)}</s> <span class="save">save ${money(savings(deal))}</span></p>
    <p class="verdict ${v.cls}">${v.label}</p>
    <p class="meta">Checked ${escapeHtml(deal.checked)} · Source: ${escapeHtml(deal.source)}</p>
    <p class="card-actions"><a class="btn" href="${deal.url}" target="_blank" rel="noopener">View at ${escapeHtml(deal.store)} →</a>
    <a class="btn ghost" href="#/deal/${deal.id}">Details</a></p>
  </article>`;
}

export function highlightsStrip(topDeals) {
  const items = topDeals.map((deal) => `<a class="hl" href="#/deal/${deal.id}">
    <span class="hl-pct">-${discountPct(deal)}%</span>
    <span class="hl-title">${escapeHtml(deal.title)}</span>
    <span class="hl-price">${money(deal.price)} <s>${money(deal.was)}</s> at ${escapeHtml(deal.store)}</span>
  </a>`).join("");
  return `<section class="highlights"><h2>🔥 Biggest price drops</h2><div class="hl-row">${items}</div></section>`;
}

export function boardView(deals, state, counts) {
  if (deals.length === 0) {
    return `<p class="empty">No deals match that search. Clear a filter or try a product name like “AirPods”.</p>`;
  }
  return `<p class="count">Showing ${deals.length} of ${counts.total} checked deals · ${counts.newLow} new lows · up to ${counts.maxPct}% off</p>
  <div class="grid">${deals.map(dealCard).join("")}</div>`;
}

export function detailView(deal, allDeals) {
  const v = verdictOf(deal);
  const others = sameProductElsewhere(allDeals, deal);
  const compare = others.length ? `<section class="compare"><h3>Same product, other stores</h3>
    ${others.map((o) => `<p><a href="#/deal/${o.id}">${escapeHtml(o.store)}</a> — ${money(o.price)} (was ${money(o.was)}, -${discountPct(o)}%) · checked ${escapeHtml(o.checked)}</p>`).join("")}
    <p class="best-note">${deal.price <= Math.min(...others.map((o) => o.price)) ? "This is the cheapest checked price for this product." : "A cheaper checked price is listed above."}</p></section>` : "";
  return `<article class="detail">
    <p><a href="#/">← Back to all deals</a></p>
    <div class="card-top"><span class="store">${escapeHtml(deal.store)}</span><span class="pct">-${discountPct(deal)}%</span></div>
    <h2>${escapeHtml(deal.title)}</h2>
    <p class="prices big"><strong>${money(deal.price)}</strong> <s>${money(deal.was)}</s> <span class="save">you save ${money(savings(deal))} (${discountPct(deal)}% off)</span></p>
    <p class="verdict ${v.cls}">${v.label}</p>
    <p class="note">${escapeHtml(deal.note)}</p>
    <dl class="facts">
      <div><dt>Store</dt><dd>${escapeHtml(deal.store)}</dd></div>
      <div><dt>Category</dt><dd>${escapeHtml(deal.category)}</dd></div>
      <div><dt>Price checked</dt><dd>${escapeHtml(deal.checked)}</dd></div>
      <div><dt>Price read at</dt><dd>${escapeHtml(deal.source)}</dd></div>
      <div><dt>Sale runs</dt><dd>Black Friday–Cyber Monday 2026 (most stores end Nov 29–30)</dd></div>
    </dl>
    <p><a class="btn big-btn" href="${deal.url}" target="_blank" rel="noopener">Buy at ${escapeHtml(deal.store)} →</a></p>
    ${compare}
  </article>`;
}
