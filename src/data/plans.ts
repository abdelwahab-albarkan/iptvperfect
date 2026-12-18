/**
 * Abo-Pläne (Preise in US-Dollar, exakt wie vom Betreiber vorgegeben).
 * Es werden bewusst keine weiteren Leistungsmerkmale (Senderzahl, Qualität usw.) behauptet.
 */
export type PlanMonths = 3 | 6 | 12;
export type PlanAccounts = 1 | 2 | 3 | 4;

export interface SubscriptionPlan {
  months: PlanMonths;
  accounts: PlanAccounts;
  priceUsd: number;
}

export const PLAN_MONTHS: readonly PlanMonths[] = [3, 6, 12] as const;

export const SUBSCRIPTION_PLANS: readonly SubscriptionPlan[] = [
  { months: 3, accounts: 1, priceUsd: 39.99 },
  { months: 3, accounts: 2, priceUsd: 59.99 },
  { months: 3, accounts: 3, priceUsd: 79.99 },
  { months: 3, accounts: 4, priceUsd: 99.99 },
  { months: 6, accounts: 1, priceUsd: 56.99 },
  { months: 6, accounts: 2, priceUsd: 84.99 },
  { months: 6, accounts: 3, priceUsd: 109.99 },
  { months: 6, accounts: 4, priceUsd: 134.99 },
  { months: 12, accounts: 1, priceUsd: 79.99 },
  { months: 12, accounts: 2, priceUsd: 119.99 },
  { months: 12, accounts: 3, priceUsd: 149.99 },
  { months: 12, accounts: 4, priceUsd: 179.99 },
];

export const PLAN_PRICE_MIN = Math.min(...SUBSCRIPTION_PLANS.map((p) => p.priceUsd));
export const PLAN_PRICE_MAX = Math.max(...SUBSCRIPTION_PLANS.map((p) => p.priceUsd));

export function formatUsd(value: number): string {
  return `$${value.toFixed(2)}`;
}

export function plansForMonths(months: PlanMonths): SubscriptionPlan[] {
  return SUBSCRIPTION_PLANS.filter((p) => p.months === months);
}

export function pricePerMonth(plan: SubscriptionPlan): number {
  return Number((plan.priceUsd / plan.months).toFixed(2));
}

/** Ersparnis pro Monat gegenüber dem 3-Monats-Plan mit gleicher Account-Zahl (in %). */
export function savingsVsThreeMonths(plan: SubscriptionPlan): number {
  const base = SUBSCRIPTION_PLANS.find((p) => p.months === 3 && p.accounts === plan.accounts);
  if (!base || plan.months === 3) return 0;
  return Math.round((1 - pricePerMonth(plan) / pricePerMonth(base)) * 100);
}

export function accountLabel(accounts: number): string {
  return `${accounts} ${accounts === 1 ? "Account" : "Accounts"}`;
}
