"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Calculator, CheckCircle2, Info, Sparkles } from "lucide-react";

interface TcoScenario {
  id: string;
  label: string;
  tvBase24m: number;
  svodBundleIncluded: boolean;
  flexNote: string;
  href: string;
}

const BASE_SCENARIOS: TcoScenario[] = [
  {
    id: "magentatv-smartstream",
    label: "MagentaTV SmartStream (24M)",
    tvBase24m: 360.0, // 6 Freimonate + 18 x 20 € = 360 € (verifizierte Telekom-Rechnung)
    svodBundleIncluded: true,
    flexNote: "24M-Tarif · inkl. RTL+, Netflix & Disney+ (mit Werbung)",
    href: "/magentatv-zattoo-vergleich/",
  },
  {
    id: "waipu-perfect-plus",
    label: "waipu.tv Perfect Plus (monatlich)",
    tvBase24m: 359.76, // 24 x 14,99 €
    svodBundleIncluded: false,
    flexNote: "Monatlich kündbar · 300+ Sender & 70+ Pay-TV-Kanäle",
    href: "/waipu-tv-erfahrungen/",
  },
  {
    id: "zattoo-ultimate",
    label: "Zattoo Ultimate (monatlich)",
    tvBase24m: 335.76, // 24 x 13,99 €
    svodBundleIncluded: false,
    flexNote: "Monatlich kündbar · beste EU-Portabilität (90 Tage) & Low-Latency",
    href: "/magentatv-zattoo-vergleich/",
  },
  {
    id: "hd-plus-ip",
    label: "HD+ IP Basis (monatlich)",
    tvBase24m: 167.76, // 24 x 6,99 €
    svodBundleIncluded: false,
    flexNote: "Monatlich kündbar · 100+ HD-Sender ohne Cloud-DVR",
    href: "/fernsehen-ohne-kabel/",
  },
  {
    id: "magentatv-flex",
    label: "MagentaTV Flex (monatlich)",
    tvBase24m: 240.0, // 24 x 10,00 €
    svodBundleIncluded: false,
    flexNote: "Monatlich kündbar · ohne RTL+ Premium",
    href: "/magentatv-zattoo-vergleich/",
  },
];

export function TcoCalculatorClient() {
  const [needsNetflixAndDisney, setNeedsNetflixAndDisney] = useState(true);
  const [onlyTemporaryMonths, setOnlyTemporaryMonths] = useState(false);

  // Bei separater Buchung zweier günstiger Werbe-SVoD-Tarife (~4,99 € Netflix + ~5,99 € Disney+ + ~6,99 € RTL+ ≈ 17,97 €/Monat * 24 = 431,28 €)
  // Bei SmartStream bereits inklusive!
  const separateSvod24m = 431.28;

  const computed = useMemo(() => {
    const activeMonths = onlyTemporaryMonths ? 12 : 24;
    const ratio = activeMonths / 24;

    return BASE_SCENARIOS.map((item) => {
      // MagentaTV SmartStream bleibt 24-Monats-Vertrag, daher nicht auf 12 Monate kürzbar
      const tvCost =
        item.id === "magentatv-smartstream"
          ? item.tvBase24m
          : Number((item.tvBase24m * ratio).toFixed(2));
      const extraSvod =
        needsNetflixAndDisney && !item.svodBundleIncluded
          ? Number((separateSvod24m * ratio).toFixed(2))
          : 0;
      const total = Number((tvCost + extraSvod).toFixed(2));
      const perActiveMonth = Number((total / activeMonths).toFixed(2));

      return {
        ...item,
        activeMonths,
        tvCost,
        extraSvod,
        total,
        perActiveMonth,
      };
    }).sort((a, b) => a.total - b.total);
  }, [needsNetflixAndDisney, onlyTemporaryMonths]);

  const bestOption = computed[0];

  return (
    <div className="glass-panel rounded-3xl p-6 shadow-card sm:p-8">
      <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 lg:flex-row lg:items-center">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyanbeam-400">
            <Calculator className="h-4 w-4" />
            24-Monats-IPTV-Kostenrechner (TCO)
          </div>
          <h3 className="mt-1 font-display text-xl font-extrabold text-white sm:text-2xl">
            Was kostet legales IPTV über 24 Monate wirklich?
          </h3>
          <p className="mt-1 text-xs text-slate-400">
            Vergleicht Lockangebote mit echten Gesamtkosten in Euro — inkl. „Abo-Hopping“-Effekt.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setNeedsNetflixAndDisney((v) => !v)}
            className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
              needsNetflixAndDisney
                ? "border-cyanbeam-400/50 bg-electric-600/20 text-cyanbeam-300"
                : "border-white/15 bg-obsidian-900 text-slate-300 hover:border-white/30"
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            Netflix + Disney+ + RTL+ gewünscht
          </button>

          <button
            type="button"
            onClick={() => setOnlyTemporaryMonths((v) => !v)}
            className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
              onlyTemporaryMonths
                ? "border-cyanbeam-400/50 bg-cyanbeam-500/20 text-cyanbeam-300"
                : "border-white/15 bg-obsidian-900 text-slate-300 hover:border-white/30"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            Nur 12 aktive Monate („Abo-Hopping“)
          </button>
        </div>
      </div>

      {/* Results List */}
      <div className="mt-6 grid gap-3">
        {computed.map((row, idx) => {
          const isWinner = idx === 0;
          return (
            <div
              key={row.id}
              className={`flex flex-col justify-between gap-4 rounded-2xl border p-4 sm:flex-row sm:items-center ${
                isWinner
                  ? "border-cyanbeam-400/55 bg-gradient-to-r from-electric-600/20 via-obsidian-800 to-cyanbeam-500/10"
                  : "border-white/10 bg-obsidian-900/80"
              }`}
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-display text-sm font-bold text-white sm:text-base">
                    {row.label}
                  </span>
                  {isWinner && (
                    <span className="rounded-full border border-cyanbeam-400/40 bg-cyanbeam-500/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-cyanbeam-300">
                      Günstigste Gesamtrechnung
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-400">{row.flexNote}</p>
              </div>

              <div className="flex items-center justify-between gap-6 sm:justify-end">
                <div className="text-left sm:text-right">
                  <p className="font-mono text-lg font-extrabold text-white">
                    {row.total.toFixed(2).replace(".", ",")} €
                  </p>
                  <p className="text-[11px] text-slate-400">
                    effektiv {row.perActiveMonth.toFixed(2).replace(".", ",")} € / aktiver Monat
                  </p>
                </div>
                <Link
                  href={row.href}
                  className="shrink-0 rounded-xl border border-white/15 bg-obsidian-800 px-3 py-2 text-xs font-semibold text-cyanbeam-300 transition hover:border-cyanbeam-400/50 hover:text-white"
                >
                  Details
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-white/10 bg-obsidian-950/80 p-4 text-xs leading-relaxed text-slate-400">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyanbeam-400" />
        <p>
          <strong className="text-slate-200">Rechenergebnis:</strong> Mit Ihrer aktuellen Auswahl liegt{" "}
          <strong className="text-cyanbeam-300">{bestOption.label}</strong> bei rechnerisch{" "}
          <strong className="text-white">{bestOption.total.toFixed(2).replace(".", ",")} €</strong>.
          Ohne separate SVoD-Pakete schneiden HD+ IP (167,76 €/24M) und Zattoo/waipu-Flex-Tarife am
          besten ab; sobald Netflix, Disney+ und RTL+ parallel laufen sollen, schlägt MagentaTV
          SmartStream (360 € / 24M dank 6 Freimonaten) Einzelbuchungen deutlich.
        </p>
      </div>
    </div>
  );
}
