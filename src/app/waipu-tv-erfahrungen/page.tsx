import Link from "next/link";
import { Check, Layers, Tv, XCircle } from "lucide-react";
import { buildPageMetadata, getSeoPage } from "@/data/seo-architecture";
import { PageShell } from "@/components/PageShell";

const PAGE = getSeoPage("/waipu-tv-erfahrungen/");
export const metadata = buildPageMetadata(PAGE);

const WAIPU_TIERS = [
  {
    name: "waipu.tv Comfort / Start",
    price: "ab ca. 7,49 € / Monat*",
    channels: "200+ Sender (Basis-HD)",
    streams: "2 parallele Streams",
    cloud: "50 Std. Aufnahmespeicher",
    ideal: "Einsteiger & Einzelhaushalte mit Fokus auf Free-TV in HD",
  },
  {
    name: "waipu.tv Perfect Plus",
    price: "14,99 € / Monat (monatlich kündbar)",
    channels: "300+ Sender (inkl. 70+ Pay-TV-Kanäle)",
    streams: "4 parallele Streams im Heim-WLAN",
    cloud: "150 Std. Aufnahmespeicher",
    ideal: "Familien & Pay-TV-Nutzer ohne 24-Monats-Vertrag",
  },
  {
    name: "Perfect Plus + SVoD-Bundles",
    price: "Aktionspreis im 1. Jahr (Netflix, Disney+, WOW oder HBO Max)",
    channels: "300+ Live-Sender + gebuchtes Streaming-Abo",
    streams: "Je nach Bundle 2–4 Streams",
    cloud: "150 Std. Aufnahmespeicher",
    ideal: "Schnäppchenjäger — sofern Kündigung vor dem 13. Monat im Blick bleibt",
  },
];

export default function WaipuTvErfahrungenPage() {
  return (
    <PageShell
      page={PAGE}
      primaryCtaHref="#waipu-tarife"
      primaryCtaLabel="Tarife & Kosten prüfen"
      secondaryCtaHref="/magentatv-zattoo-vergleich/"
      secondaryCtaLabel="Gegen MagentaTV & Zattoo vergleichen"
    >
      <section id="waipu-tarife" className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyanbeam-400">
            Tarifstruktur &amp; waipu.tv Kosten 2026
          </p>
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
            Start, Comfort oder Perfect Plus: Was bietet waipu.tv wirklich?
          </h2>
          <p className="text-sm leading-relaxed text-slate-300">
            Über zwei Millionen zahlende Haushalte nutzen in Deutschland waipu.tv. Besonders stark
            ist das Angebot durch mehr als 70 Pay-TV-Kanäle (u. a. Serien, Filmklassiker, Doku und
            Sportdigital-Erweiterungen) sowie flexible 4K-Hardware mit Ziffern-Fernbedienung.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {WAIPU_TIERS.map((tier) => (
            <div key={tier.name} className="glass-panel rounded-2xl p-6">
              <Layers className="h-5 w-5 text-cyanbeam-400" />
              <h3 className="mt-3 font-display text-lg font-extrabold text-white">{tier.name}</h3>
              <p className="mt-1 font-mono text-xs font-bold text-cyanbeam-300">{tier.price}</p>
              <ul className="mt-4 space-y-2 border-t border-white/10 pt-3 text-xs text-slate-300">
                <li>• {tier.channels}</li>
                <li>• {tier.streams}</li>
                <li>• {tier.cloud}</li>
              </ul>
              <p className="mt-4 text-xs text-slate-400">
                <strong>Passend für:</strong> {tier.ideal}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="glass-panel rounded-3xl p-6 sm:p-8">
          <h2 className="font-display text-xl font-extrabold text-white">
            Stärken aus unseren waipu.tv Erfahrungen
          </h2>
          <ul className="mt-4 space-y-3 text-xs leading-relaxed text-slate-300">
            <li className="flex items-start gap-2.5">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span>
                <strong>Pay-TV-Tiefe &amp; Kanalwechsel:</strong> Im Perfect-Plus-Tarif erhalten
                Sie im Vergleich zu Zattoo oder HD+ die meisten Pay-TV-Sender zum Festpreis.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span>
                <strong>waipu.tv 4K Stick &amp; Box:</strong> Mit eigener Ziffern-Fernbedienung
                (Tasten 1–9) fühlen sich ehemalige Kabelkunden sofort zu Hause.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span>
                <strong>Monatlich kündbar:</strong> Kein langer Zwei-Jahres-Zwang wie bei klassischen
                Festnetz-TV-Paketen.
              </span>
            </li>
          </ul>
        </div>

        <div className="glass-panel rounded-3xl p-6 sm:p-8">
          <h2 className="font-display text-xl font-extrabold text-white">
            Nachteile &amp; Kleingedrucktes beachten
          </h2>
          <ul className="mt-4 space-y-3 text-xs leading-relaxed text-slate-300">
            <li className="flex items-start gap-2.5">
              <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
              <span>
                <strong>Mobil- &amp; EU-Auslands-Hürde:</strong> Unterwegs (Mobilfunk oder Hotel-WLAN
                im EU-Urlaub) sind Sender der RTL- und ProSiebenSat.1-Gruppe in vielen Paketen nur
                gegen eine Aufpreis-Option abspielbar.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
              <span>
                <strong>Preisanstieg nach 12 Monaten:</strong> Kombi-Angebote mit WOW, Netflix oder
                HBO Max verlängern sich nach dem Aktionsjahr meist zu deutlich höheren Listenpreisen.
              </span>
            </li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/iptv-kaufen/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-cyanbeam-400/35 bg-electric-600/20 px-4 py-2 text-xs font-bold text-cyanbeam-300"
            >
              <Tv className="h-3.5 w-3.5" /> 24-Monats-Kosten mit MagentaTV vergleichen
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
