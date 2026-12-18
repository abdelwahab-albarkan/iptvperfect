"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertTriangle, CheckCircle2, ShieldAlert, ShieldCheck } from "lucide-react";

const CRITERIA = [
  {
    id: "impressum",
    label: "Vollständiges deutsches/EU-Impressum (§ 5 DDG) inkl. Firma & Adresse vorhanden",
  },
  {
    id: "appstore",
    label: "Offizielle App direkt im Samsung Tizen, LG webOS, Apple oder Amazon Appstore verfügbar",
  },
  {
    id: "price",
    label: "Realistischer Preis (ab 6,99 € / Mon., kein „All-Sky-DAZN-Netflix für 5 €“)",
  },
  {
    id: "payment",
    label: "Reguläre Zahlung (SEPA-Lastschrift, Kreditkarte, reguläres PayPal statt Krypto / Freunde)",
  },
  {
    id: "nom3u",
    label: "Kein anonymes WhatsApp-/Telegram-M3U oder Xtream-Code-Paket ohne Sendelizenz",
  },
];

export function LegalCheckClient() {
  const [checked, setChecked] = useState<string[]>(["impressum", "appstore", "price", "payment", "nom3u"]);

  const toggle = (id: string) => {
    setChecked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const score = checked.length;
  const isSafe = score === CRITERIA.length;

  return (
    <div id="vergleich" className="glass-panel rounded-3xl p-6 shadow-card sm:p-8">
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-cyanbeam-400">
            Interaktiver Selbsttest (§ 97 UrhG &amp; § 5 DDG)
          </span>
          <h3 className="mt-1 font-display text-xl font-extrabold text-white sm:text-2xl">
            Legales-IPTV-Check: Ist ein Angebot seriös?
          </h3>
        </div>
        <div
          className={`inline-flex items-center gap-2 rounded-2xl border px-4 py-2 text-xs font-bold ${
            isSafe
              ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
              : "border-rose-500/45 bg-rose-500/15 text-rose-300"
          }`}
        >
          {isSafe ? <ShieldCheck className="h-4 w-4" /> : <ShieldAlert className="h-4 w-4" />}
          {score} / {CRITERIA.length} Kriterien erfüllt
        </div>
      </div>

      <div className="space-y-2.5">
        {CRITERIA.map((crit) => {
          const active = checked.includes(crit.id);
          return (
            <button
              key={crit.id}
              type="button"
              onClick={() => toggle(crit.id)}
              className={`flex w-full items-center gap-3 rounded-2xl border p-4 text-left text-xs transition sm:text-sm ${
                active
                  ? "border-emerald-500/35 bg-emerald-500/10 text-white"
                  : "border-rose-500/35 bg-rose-500/10 text-rose-200"
              }`}
            >
              {active ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
              ) : (
                <AlertTriangle className="h-4 w-4 shrink-0 text-rose-400" />
              )}
              <span>{crit.label}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 rounded-2xl border border-white/10 bg-obsidian-950/90 p-5 text-xs leading-relaxed">
        {isSafe ? (
          <p className="text-emerald-300">
            <strong>Einschätzung: Lizenziertes Angebot.</strong> Alle fünf deutschen Rechtssicherheits-Merkmale
            sind erfüllt (z. B. waipu.tv, Zattoo, MagentaTV, HD+ IP, Joyn, WOW).{" "}
            <Link href="/iptv-anbieter/" className="underline hover:text-white">
              Direkt zum Anbieter-Vergleich
            </Link>
            .
          </p>
        ) : (
          <p className="text-rose-200">
            <strong>Warnung vor illegalem IPTV (§ 97 UrhG):</strong> Sobald auch nur eines dieser Kriterien fehlt,
            handelt es sich sehr wahrscheinlich um einen nicht lizenzierten Grauzonen- oder Piraterie-Stream. Neben
            plötzlicher Serverabschaltung drohen Abmahnungen und Ermittlungen bei Zahlungsströmen. Nutzen Sie
            stattdessen geprüfte legale Anbieter ab 0 bis 6,99 €/Monat.
          </p>
        )}
      </div>
    </div>
  );
}
