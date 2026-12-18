"use client";

import { useEffect, useState } from "react";
import {
  CheckCircle2,
  ExternalLink,
  Mail,
  MessageCircle,
  Phone,
  Smartphone,
  Sparkles,
  Tv,
  Users,
} from "lucide-react";
import {
  CLIENT_DEVICES,
  CONTACT_INFO,
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
  type OrderRequestKind,
} from "@/data/contact";
import {
  PLAN_MONTHS,
  SUBSCRIPTION_PLANS,
  accountLabel,
  formatUsd,
  type PlanAccounts,
  type PlanMonths,
} from "@/data/plans";

export interface WhatsAppOrderInitialState {
  requestKind?: OrderRequestKind;
  months?: PlanMonths;
  accounts?: PlanAccounts;
}

export function WhatsAppOrderForm({
  initialState,
  compact = false,
}: {
  initialState?: WhatsAppOrderInitialState;
  compact?: boolean;
}) {
  const [requestKind, setRequestKind] = useState<OrderRequestKind>(
    initialState?.requestKind ?? "ABONNEMENT"
  );
  const [months, setMonths] = useState<PlanMonths>(initialState?.months ?? 12);
  const [accounts, setAccounts] = useState<PlanAccounts>(initialState?.accounts ?? 1);
  const [deviceId, setDeviceId] = useState<string>(CLIENT_DEVICES[0].id);
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [generatedUrl, setGeneratedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (initialState?.requestKind) setRequestKind(initialState.requestKind);
    if (initialState?.months) setMonths(initialState.months);
    if (initialState?.accounts) setAccounts(initialState.accounts);
    setGeneratedUrl(null);
    setError(null);
  }, [initialState?.requestKind, initialState?.months, initialState?.accounts]);

  const activePlan = SUBSCRIPTION_PLANS.find(
    (p) => p.months === months && p.accounts === accounts
  )!;

  const activeDevice =
    CLIENT_DEVICES.find((d) => d.id === deviceId) ?? CLIENT_DEVICES[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = phone.trim();
    const cleanEmail = email.trim();

    if (cleanPhone.length < 6) {
      setError("Bitte geben Sie eine gültige Telefon- oder WhatsApp-Nummer ein.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError("Bitte geben Sie eine gültige E-Mail-Adresse ein.");
      return;
    }

    setError(null);
    const message = buildWhatsAppOrderMessage({
      requestKind,
      months,
      accounts,
      deviceLabel: activeDevice.label,
      phone: cleanPhone,
      email: cleanEmail,
      customerName,
    });
    const url = buildWhatsAppUrl(message);
    setGeneratedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`space-y-5 ${
        compact ? "" : "glass-panel rounded-3xl p-6 shadow-card sm:p-8"
      }`}
    >
      {!compact && (
        <div className="space-y-1.5 border-b border-white/10 pb-5">
          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-emerald-400">
            <MessageCircle className="h-4 w-4" />
            Direkt per WhatsApp anfragen
          </p>
          <h3 className="font-display text-xl font-extrabold text-white sm:text-2xl">
            Gratis-Test oder Abonnement in 30 Sekunden anfordern
          </h3>
          <p className="text-xs leading-relaxed text-slate-400">
            Wählen Sie Free Test oder Abonnement, Ihr Gerät (TV oder Handy) und tragen Sie Ihre
            Nummer sowie E-Mail ein — Ihre Nachricht wird automatisch für WhatsApp vorbereitet.
          </p>
        </div>
      )}

      {/* 1. Anfrageart: Free Test vs. Abonnement */}
      <div className="space-y-2">
        <label className="block text-xs font-bold uppercase tracking-wider text-cyanbeam-300">
          1. Was möchten Sie anfragen?
        </label>
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => {
              setRequestKind("FREE_TEST");
              setGeneratedUrl(null);
            }}
            className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-xs font-bold transition ${
              requestKind === "FREE_TEST"
                ? "border-emerald-400 bg-emerald-500/20 text-emerald-200 shadow-glow"
                : "border-white/10 bg-obsidian-950 text-slate-300 hover:border-white/25"
            }`}
          >
            <Sparkles className="h-4 w-4 shrink-0" />
            Free Test (Gratis)
          </button>
          <button
            type="button"
            onClick={() => {
              setRequestKind("ABONNEMENT");
              setGeneratedUrl(null);
            }}
            className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-xs font-bold transition ${
              requestKind === "ABONNEMENT"
                ? "border-cyanbeam-400 bg-electric-600/25 text-white shadow-glow"
                : "border-white/10 bg-obsidian-950 text-slate-300 hover:border-white/25"
            }`}
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-cyanbeam-400" />
            Abonnement (3 / 6 / 12 Mon.)
          </button>
        </div>
      </div>

      {/* 2. Laufzeit & Accounts (nur bei Abonnement) */}
      {requestKind === "ABONNEMENT" && (
        <div className="space-y-3 rounded-2xl border border-cyanbeam-400/20 bg-obsidian-950/75 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-cyanbeam-300">
              Laufzeit &amp; Accounts wählen
            </span>
            <span className="rounded-lg border border-cyanbeam-400/35 bg-electric-600/20 px-2.5 py-1 font-mono text-xs font-extrabold text-white">
              {activePlan.months} Monate · {accountLabel(activePlan.accounts)} —{" "}
              {formatUsd(activePlan.priceUsd)}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {PLAN_MONTHS.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  setMonths(m);
                  setGeneratedUrl(null);
                }}
                className={`rounded-xl border py-2 text-xs font-bold transition ${
                  months === m
                    ? "border-cyanbeam-400 bg-electric-600/30 text-white"
                    : "border-white/10 bg-obsidian-900 text-slate-300 hover:border-white/25"
                }`}
              >
                {m} Monate
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {([1, 2, 3, 4] as PlanAccounts[]).map((acc) => {
              const tier = SUBSCRIPTION_PLANS.find(
                (p) => p.months === months && p.accounts === acc
              )!;
              return (
                <button
                  key={acc}
                  type="button"
                  onClick={() => {
                    setAccounts(acc);
                    setGeneratedUrl(null);
                  }}
                  className={`flex flex-col items-center rounded-xl border px-2 py-2 text-xs transition ${
                    accounts === acc
                      ? "border-cyanbeam-400 bg-cyanbeam-500/20 text-white"
                      : "border-white/10 bg-obsidian-900 text-slate-300 hover:border-white/25"
                  }`}
                >
                  <span className="inline-flex items-center gap-1 font-bold">
                    <Users className="h-3 w-3 text-cyanbeam-400" />
                    {accountLabel(acc)}
                  </span>
                  <span className="mt-0.5 font-mono text-[11px] text-cyanbeam-300">
                    {formatUsd(tier.priceUsd)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. Gerät (TV oder Handy) */}
      <div className="space-y-2">
        <label className="block text-xs font-bold uppercase tracking-wider text-cyanbeam-300">
          2. Ihr Gerät (TV, Stick oder Handy)
        </label>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {CLIENT_DEVICES.map((dev) => {
            const isMobile = dev.id === "smartphone" || dev.id === "pc-tablet";
            return (
              <button
                key={dev.id}
                type="button"
                onClick={() => {
                  setDeviceId(dev.id);
                  setGeneratedUrl(null);
                }}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition ${
                  deviceId === dev.id
                    ? "border-cyanbeam-400 bg-electric-600/25 text-white"
                    : "border-white/10 bg-obsidian-950 text-slate-300 hover:border-white/25"
                }`}
              >
                {isMobile ? (
                  <Smartphone className="h-3.5 w-3.5 shrink-0 text-cyanbeam-400" />
                ) : (
                  <Tv className="h-3.5 w-3.5 shrink-0 text-cyanbeam-400" />
                )}
                <span className="leading-tight">{dev.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Kundendaten: Telefonnummer, E-Mail & optional Name */}
      <div className="grid gap-3.5 sm:grid-cols-2">
        <div>
          <label
            htmlFor={compact ? "wa-phone-modal" : "wa-phone-inline"}
            className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-200"
          >
            <Phone className="h-3.5 w-3.5 text-cyanbeam-400" />
            Ihre Telefon- / WhatsApp-Nummer *
          </label>
          <input
            id={compact ? "wa-phone-modal" : "wa-phone-inline"}
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+49 151 23456789"
            className="w-full rounded-xl border border-white/15 bg-obsidian-950 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyanbeam-400 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor={compact ? "wa-email-modal" : "wa-email-inline"}
            className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-200"
          >
            <Mail className="h-3.5 w-3.5 text-cyanbeam-400" />
            Ihre E-Mail-Adresse *
          </label>
          <input
            id={compact ? "wa-email-modal" : "wa-email-inline"}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@beispiel.de"
            className="w-full rounded-xl border border-white/15 bg-obsidian-950 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyanbeam-400 focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor={compact ? "wa-name-modal" : "wa-name-inline"}
            className="mb-1.5 block text-xs font-semibold text-slate-300"
          >
            Ihr Name (optional)
          </label>
          <input
            id={compact ? "wa-name-modal" : "wa-name-inline"}
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="z. B. Lukas Weber"
            className="w-full rounded-xl border border-white/15 bg-obsidian-950 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyanbeam-400 focus:outline-none"
          />
        </div>
      </div>

      {error && (
        <p className="rounded-xl border border-rose-500/40 bg-rose-500/15 px-3.5 py-2 text-xs font-semibold text-rose-200">
          {error}
        </p>
      )}

      {/* Submit */}
      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyanbeam-500 px-5 py-3.5 text-sm font-extrabold text-obsidian-950 shadow-glow transition hover:brightness-110"
      >
        <MessageCircle className="h-4.5 w-4.5 stroke-[2.3]" />
        {requestKind === "FREE_TEST"
          ? "Kostenlosen Test per WhatsApp anfordern"
          : `Abonnement (${formatUsd(activePlan.priceUsd)}) per WhatsApp senden`}
      </button>

      {generatedUrl && (
        <div className="rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-xs text-emerald-200">
          <p className="font-bold">WhatsApp-Nachricht bereit!</p>
          <p className="mt-1 text-slate-300">
            Falls sich WhatsApp nicht automatisch geöffnet hat, klicken Sie hier direkt:
          </p>
          <a
            href={generatedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1.5 font-bold text-emerald-300 underline hover:text-white"
          >
            WhatsApp Chat mit {CONTACT_INFO.whatsappDisplay} öffnen
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      )}

      {/* Direct Support Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-[11px] text-slate-400">
        <span>
          Support E-Mail:{" "}
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="font-semibold text-cyanbeam-300 hover:underline"
          >
            {CONTACT_INFO.email}
          </a>
        </span>
        <span>
          WhatsApp:{" "}
          <a
            href={`https://wa.me/${CONTACT_INFO.whatsappDigits}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono font-semibold text-emerald-300 hover:underline"
          >
            {CONTACT_INFO.whatsappDisplay}
          </a>
        </span>
      </div>
    </form>
  );
}
