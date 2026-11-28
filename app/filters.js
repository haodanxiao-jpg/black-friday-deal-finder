// Search, filtering and sorting for the deal board. Pure functions over the deals array.

import { discountPct, dealScore, savings } from "./format.js";

export const SORTS = {
  score: { label: "Best deals first", compare: (a, b) => dealScore(b) - dealScore(a) },
  discount: { label: "Biggest discount %", compare: (a, b) => discountPct(b) - discountPct(a) },
  savings: { label: "Biggest saving $", compare: (a, b) => savings(b) - savings(a) },
  priceAsc: { label: "Price: low to high", compare: (a, b) => a.price - b.price },
  priceDesc: { label: "Price: high to low", compare: (a, b) => b.price - a.price },
};

export function filterDeals(deals, state) {
  const q = state.query.trim().toLowerCase();
  return deals.filter((deal) => {
    if (state.category !== "All" && deal.category !== state.category) return false;
    if (state.store !== "All stores" && deal.store !== state.store) return false;
    if (state.minDiscount > 0 && discountPct(deal) < state.minDiscount) return false;
    if (state.verdictOnly && deal.verdict !== state.verdictOnly) return false;
    if (q && !(deal.title + " " + deal.store + " " + deal.category).toLowerCase().includes(q)) return false;
    return true;
  });
}

export function sortDeals(deals, sortKey) {
  const sort = SORTS[sortKey] ?? SORTS.score;
  return [...deals].sort(sort.compare);
}

export function applyBoard(deals, state) {
  return sortDeals(filterDeals(deals, state), state.sort);
}

// Same product at more than one store (title match), cheapest first — for the detail view's compare strip.
export function sameProductElsewhere(deals, deal) {
  return deals
    .filter((other) => other.id !== deal.id && other.title === deal.title)
    .sort((a, b) => a.price - b.price);
}
