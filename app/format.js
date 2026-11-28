// Formatting and deal maths: money, discount percentages, savings and verdict labels.

export function money(value) {
  const cents = Math.round(value * 100) / 100;
  return "$" + cents.toLocaleString("en-US", { minimumFractionDigits: cents % 1 ? 2 : 0, maximumFractionDigits: 2 });
}

export function discountPct(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function savings(deal) {
  return deal.was - deal.price;
}

// A simple shopper score: deep discounts and honest verdicts rank first.
export function dealScore(deal) {
  const verdictBonus = { "new-low": 30, strong: 18, routine: 4, inflated: -14 }[deal.verdict] ?? 0;
  return discountPct(deal) + verdictBonus;
}

export const VERDICTS = {
  "new-low": { label: "★ New low", cls: "v-newlow" },
  strong: { label: "✓ Strong deal", cls: "v-strong" },
  routine: { label: "≈ Routine sale", cls: "v-routine" },
  inflated: { label: "⚠ Inflated framing", cls: "v-inflated" },
};

export function verdictOf(deal) {
  return VERDICTS[deal.verdict] ?? VERDICTS.routine;
}

export function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
