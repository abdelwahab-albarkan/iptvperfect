"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, XCircle } from "lucide-react";
import { GERMAN_PROVIDERS, type GermanProvider } from "@/data/market-data-de";

type FilterMode = "Alle" | "Monatlich kündbar" | "24M Bundle" | "Kostenlos";

export function ProviderMatrixClient() {
  const [filter, setFilter] = useState<FilterMode>("Alle");

  const filtered: GermanProvider[] = GERMAN_PROVIDERS.filter((p) => {
    if (filter === "Alle") return true;
    if (filter === "Monatlich kündbar") return p.contractFlex === "Monatlich kündbar";
    if (filter === "24M Bundle") return p.contractFlex === "24 Monate";
    return p.category === "Free";
  });

  return (
    <div id="vergleich" className="space-y-6">
      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {(["Alle", "Monatlich kündbar", "24M Bundle", "Kostenlos"] as FilterMode[]).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setFilter(mode)}
              className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                filter === mode
                  ? "border-cyanbeam-400/60 bg-electric-600/25 text-white shadow-glow"
                  : "border-white/10 bg-obsidian-800 text-slate-300 hover:border-white/25 hover:text-white"
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
        <span className="text-xs text-slate-400">
          {filtered.length} geprüfte deutsche Anbieter angezeigt (Stand: 12/2026)
        </span>
      </div>

      {/* Responsive Comparison Table */}
      <div className="overflow-x-auto rounded-2xl border border-cyanbeam-400/20 bg-obsidian-900 shadow-card">
        <table className="w-full min-w-[820px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-white/10 bg-obsidian-800/90 text-[11px] uppercase tracking-wider text-cyanbeam-300">
              <th className="px-4 py-3.5 font-bold">Anbieter</th>
              <th className="px-4 py-3.5 font-bold">Preis / Monat</th>
              <th className="px-4 py-3.5 font-bold">Laufzeit</th>
              <th className="px-4 py-3.5 font-bold">Sender &amp; HD</th>
              <th className="px-4 py-3.5 font-bold">Streams &amp; Aufnahme</th>
              <th className="px-4 py-3.5 font-bold">EU-Reisen &amp; Latenz</th>
              <th className="px-4 py-3.5 text-right font-bold">Testbericht</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {filtered.map((item) => (
              <tr key={item.id} className="transition hover:bg-obsidian-800/55">
                <td className="px-4 py-4 align-top">
                  <div className="font-display text-sm font-bold text-white">{item.name}</div>
                  {item.highlightBadge && (
                    <span className="mt-1 inline-block rounded-full border border-cyanbeam-400/35 bg-cyanbeam-500/15 px-2 py-0.5 text-[10px] font-semibold text-cyanbeam-300">
                      {item.highlightBadge}
                    </span>
                  )}
                  <p className="mt-1 text-[11px] text-slate-400">{item.bestFor}</p>
                </td>
                <td className="px-4 py-4 align-top font-mono font-bold text-white">
                  {item.monthlyPriceLabel}
                  <span className="mt-1 block font-sans text-[11px] font-normal text-slate-400">
                    24M ca. {item.twoYearTotalEur.toFixed(0)} €
                  </span>
                </td>
                <td className="px-4 py-4 align-top text-slate-300">{item.contractFlex}</td>
                <td className="px-4 py-4 align-top">
                  <span className="font-semibold text-white">{item.channelsTotal}</span>
                  <span className="mt-1 block text-[11px] text-slate-400">{item.hdAndPayTv}</span>
                </td>
                <td className="px-4 py-4 align-top">
                  <span className="text-slate-200">{item.parallelStreams}</span>
                  <span className="mt-1 block text-[11px] text-slate-400">{item.recordingHours}</span>
                </td>
                <td className="px-4 py-4 align-top">
                  <span className="text-slate-200">{item.euPortability}</span>
                  <span className="mt-1 block text-[11px] text-cyanbeam-300">{item.latencyNote}</span>
                </td>
                <td className="px-4 py-4 text-right align-top">
                  <Link
                    href={item.deepLink}
                    className="inline-flex items-center gap-1 rounded-xl border border-cyanbeam-400/35 bg-electric-600/20 px-3 py-1.5 text-[11px] font-semibold text-cyanbeam-300 transition hover:bg-electric-600/35 hover:text-white"
                  >
                    Check <ArrowRight className="h-3 w-3" />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pro & Contra Breakdown Grid */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.slice(0, 6).map((item) => (
          <div key={item.id} className="glass-panel rounded-2xl p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-base font-bold text-white">{item.name}</h3>
                <p className="mt-0.5 text-xs text-slate-400">{item.tagline}</p>
              </div>
              <span className="shrink-0 font-mono text-xs font-bold text-cyanbeam-300">
                {item.monthlyPriceNumeric === 0
                  ? "0 €"
                  : `${item.monthlyPriceNumeric.toFixed(2).replace(".", ",")} €`}
              </span>
            </div>

            <div className="mt-4 space-y-2 border-t border-white/10 pt-3 text-xs">
              {item.pros.map((pro) => (
                <div key={pro} className="flex items-start gap-2 text-slate-300">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                  <span>{pro}</span>
                </div>
              ))}
              {item.cons.map((con) => (
                <div key={con} className="flex items-start gap-2 text-slate-400">
                  <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                  <span>{con}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
