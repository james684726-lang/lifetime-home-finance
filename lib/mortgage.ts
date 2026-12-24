// Loan math used by the calculator.

/** Monthly payment: M = P * r / (1 - (1 + r)^-n) */
export function monthlyPayment(loan: number, ratePercent: number, years: number) {
  const r = ratePercent / 1200;
  const n = years * 12;
  if (loan <= 0) return 0;
  return r === 0 ? loan / n : (loan * r) / (1 - Math.pow(1 + r, -n));
}

/** The same formula solved for the loan amount. */
export function loanFromPayment(payment: number, ratePercent: number, years: number) {
  const r = ratePercent / 1200;
  const n = years * 12;
  if (payment <= 0) return 0;
  return r === 0 ? payment * n : (payment * (1 - Math.pow(1 + r, -n))) / r;
}

export type VaUse = "first" | "again" | "none";

/**
 * VA funding fee (%) for purchase loans, by down payment.
 * Source: va.gov "VA funding fee and loan closing costs", checked December 2026.
 * Update this table if VA changes the fees.
 */
export function vaFundingFee(use: VaUse, downPercent: number) {
  const table = { first: [2.15, 1.5, 1.25], again: [3.3, 1.5, 1.25], none: [0, 0, 0] };
  const p = downPercent + 1e-9;
  return table[use][p >= 10 ? 2 : p >= 5 ? 1 : 0];
}

export const usd = (n: number) => `${n < 0 ? "-" : ""}$${Math.abs(Math.round(n)).toLocaleString("en-US")}`;

export const formatNumber = (n: number) => n.toLocaleString("en-US", { maximumFractionDigits: 3 });

/** Reads what a person typed ("500,000") as a number inside safe limits. */
export function parseNumber(text: string, min = 0, max = 50_000_000) {
  const n = parseFloat(text.replace(/[^0-9.]/g, ""));
  return Math.min(max, Math.max(min, Number.isFinite(n) ? n : 0));
}
