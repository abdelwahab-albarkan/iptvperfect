import { SUBSCRIPTION_PLANS, accountLabel, formatUsd, type PlanAccounts, type PlanMonths } from "@/data/plans";

export const CONTACT_INFO = {
  email: "support@streamb4.com",
  whatsappE164: "+212625218443",
  whatsappDisplay: "+212 625-218443",
  whatsappDigits: "212625218443",
} as const;

export type OrderRequestKind = "FREE_TEST" | "ABONNEMENT";

export const CLIENT_DEVICES = [
  { id: "smart-tv", label: "Smart TV (Samsung / LG)" },
  { id: "smartphone", label: "Handy / Smartphone (iOS & Android)" },
  { id: "fire-tv", label: "Amazon Fire TV Stick" },
  { id: "android-box", label: "Android TV / IPTV Box" },
  { id: "apple-tv", label: "Apple TV 4K" },
  { id: "pc-tablet", label: "PC / Laptop / Tablet" },
] as const;

export type ClientDeviceId = (typeof CLIENT_DEVICES)[number]["id"];

export interface WhatsAppClientOrder {
  requestKind: OrderRequestKind;
  months: PlanMonths;
  accounts: PlanAccounts;
  deviceLabel: string;
  phone: string;
  email: string;
  customerName?: string;
}

export function buildWhatsAppOrderMessage(order: WhatsAppClientOrder): string {
  const plan = SUBSCRIPTION_PLANS.find(
    (p) => p.months === order.months && p.accounts === order.accounts
  );

  const lines: string[] = [
    order.requestKind === "FREE_TEST"
      ? "NEUE ANFRAGE: KOSTENLOSER TEST (FREE TEST)"
      : "NEUE BESTELLUNG: IPTV ABONNEMENT",
    "",
    `Anfrageart: ${order.requestKind === "FREE_TEST" ? "Kostenloser Test (Free Test)" : "Abonnement"}`,
  ];

  if (order.requestKind === "ABONNEMENT" && plan) {
    lines.push(`Laufzeit: ${plan.months} Monate`);
    lines.push(`Accounts: ${accountLabel(plan.accounts)}`);
    lines.push(`Preis: ${formatUsd(plan.priceUsd)} USD`);
  }

  lines.push(`Gerät: ${order.deviceLabel}`);
  if (order.customerName?.trim()) {
    lines.push(`Name: ${order.customerName.trim()}`);
  }
  lines.push(`Telefon / WhatsApp: ${order.phone.trim()}`);
  lines.push(`E-Mail: ${order.email.trim()}`);

  return lines.join("\n");
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT_INFO.whatsappDigits}?text=${encodeURIComponent(message)}`;
}
