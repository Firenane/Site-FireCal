export const PRICE_TABLE = {
  monthly: { full: 9.99, promo: 8.99 },
  "9mo": { full: 49.99, promo: 39.99 },
  year: { full: 89.99, promo: 74.99 }
} as const;

export function getPriceId(plan: "monthly" | "9mo" | "year", promoApplied: boolean) {
  if (plan === "monthly") return promoApplied ? process.env.STRIPE_PRICE_MONTHLY_PROMO : process.env.STRIPE_PRICE_MONTHLY_FULL;
  if (plan === "9mo") return promoApplied ? process.env.STRIPE_PRICE_9MO_PROMO : process.env.STRIPE_PRICE_9MO_FULL;
  return promoApplied ? process.env.STRIPE_PRICE_YEAR_PROMO : process.env.STRIPE_PRICE_YEAR_FULL;
}
