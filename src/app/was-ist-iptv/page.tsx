import Link from "next/link";
import { Cable, Cpu, Satellite, Tv, Wifi } from "lucide-react";
import { buildPageMetadata, getSeoPage } from "@/data/seo-architecture";
import { PageShell } from "@/components/PageShell";

const PAGE = getSeoPage("/was-ist-iptv/");
export const metadata = buildPageMetadata(PAGE);

const RECEPTION_COMPARE = [
  {
    path: "IPTV / OTT-Streaming",
    infra: "Vorhandener DSL-, Kabel- oder Glasfaser-Router + WLAN/LAN",
    costs: "0 € (Free) bis 6,99–14,99 €/Monat",
    flexibility: "Überall im Haus ohne TV-Dose, Handy & EU-Urlaub",
    highlight: true,
  },
  {
    path: "Kabelfernsehen (DVB-C)",
    infra: "Koax-Hausverteilnetz & Antennendose im Zimmer nötig",
    costs: "Oft ca. 9–13 €/Monat Einzelvertrag (+ ggf. HD-Modul)",
    flexibility: "Ortsgebunden an verkabelte TV-Anschlüsse",
    highlight: false,
  },
  {
    path: "Satellit (DVB-S2)",
    infra: "Schüssel + LNB + Koaxkabel (Vermieter-Genehmigung oft nötig)",
    costs: "0 € Basis, ca. 6,99 € für private HD-Sender (HD+)",
    flexibility: "Sehr witterungsabhängig, nicht mobil mitnehmbar",
    highlight: false,
  },
  {
    path: "DVB-T2 HD (Antenne)",
    infra: "Zimmer- oder Dachantenne",
    costs: "Öffentlich-rechtlich 0 €, Private über freenet TV kostenpflichtig",
    flexibility: "Ca. 40 Sender, kein Cloud-DVR oder Mediatheken-Komfort",
    highlight: false,
  },
];

export default function WasIstIptvPage() {
  return (
    <PageShell
      page={PAGE}
      primaryCtaHref="#empfangswege"
      primaryCtaLabel="Empfangswege vergleichen"
      secondaryCtaHref="/iptv-anbieter/"
      secondaryCtaLabel="Anbieter auswählen"
    >
      <section className="grid gap-6 md:grid-cols-3">
        <div className="glass-panel rounded-2xl p-6">
          <Tv className="h-6 w-6 text-cyanbeam-400" />
          <h2 className="mt-3 font-display text-lg font-bold text-white">
            1. Geschlossenes Telco-IPTV
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-slate-300">
            TV-Signale werden priorisiert über die Leitung eines Telekommunikationsanbieters
            (Telekom, 1&amp;1, Vodafone, NetCologne) geliefert — häufig kombiniert mit einer
            gemieteten Receiver-Box.
          </p>
        </div>

        <div className="glass-panel rounded-2xl p-6">
          <Wifi className="h-6 w-6 text-electric-400" />
          <h2 className="mt-3 font-display text-lg font-bold text-white">
            2. Offenes IPTV / OTT-Streaming
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-slate-300">
            Dienste wie waipu.tv, Zattoo, HD+ IP und MagentaTV Flex senden Live-TV einfach über das
            offene Internet. Sie bleiben unabhängig vom DSL- oder Glasfaserprovider und buchen
            bequem monatlich.
          </p>
        </div>

        <div className="glass-panel rounded-2xl p-6">
          <Cpu className="h-6 w-6 text-emerald-400" />
          <h2 className="mt-3 font-display text-lg font-bold text-white">
            3. Mediatheken &amp; FAST Channels
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-slate-300">
            Neben klassischen TV-Programmen wächst die Nutzung von Video-on-Demand (ARD/ZDF
            Mediathek) sowie werbefinanzierten Themen-Streams (Pluto TV, Samsung TV Plus).
          </p>
        </div>
      </section>

      <section id="empfangswege" className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyanbeam-400">
            IPTV vs. Kabel vs. Satellit vs. Antenne
          </p>
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
            Alle deutschen TV-Empfangswege 2026 im sachlichen Vergleich
          </h2>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-cyanbeam-400/20 bg-obsidian-900">
          <table className="w-full min-w-[740px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 bg-obsidian-800 text-[11px] uppercase tracking-wider text-cyanbeam-300">
                <th className="px-4 py-3.5 font-bold">Empfangsweg</th>
                <th className="px-4 py-3.5 font-bold">Technik &amp; Voraussetzung</th>
                <th className="px-4 py-3.5 font-bold">Typische Kosten</th>
                <th className="px-4 py-3.5 font-bold">Flexibilität im Alltag</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {RECEPTION_COMPARE.map((r) => (
                <tr
                  key={r.path}
                  className={r.highlight ? "bg-electric-600/10" : "hover:bg-obsidian-800/50"}
                >
                  <td className="px-4 py-4 font-display font-bold text-white">{r.path}</td>
                  <td className="px-4 py-4 text-slate-300">{r.infra}</td>
                  <td className="px-4 py-4 font-mono text-cyanbeam-300">{r.costs}</td>
                  <td className="px-4 py-4 text-slate-400">{r.flexibility}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="glass-panel rounded-3xl p-6 sm:p-8">
        <div className="grid items-center gap-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-7">
            <h2 className="font-display text-2xl font-extrabold text-white">
              Welche Bandbreite für 4K Streaming und HD-IPTV nötig ist
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              Viele Haushalte überschätzen den Datenbedarf für normales Internet-Fernsehen: Bereits
              ein solider 16- oder 50-Mbit/s-Anschluss liefert problemloses Full HD (ca. 8–10
              Mbit/s pro Stream). Erst bei zwei gleichzeitigen Ultra-HD-Streams plus parallelen
              Downloads empfiehlt sich ein 100-Mbit/s-Tarif.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/fernsehen-ohne-kabel/"
                className="inline-flex items-center gap-1.5 rounded-xl bg-electric-600/20 px-4 py-2 text-xs font-bold text-cyanbeam-300 ring-1 ring-cyanbeam-400/35"
              >
                <Cable className="h-3.5 w-3.5" /> Kabelfernsehen ersetzen
              </Link>
              <Link
                href="/iptv-samsung-smart-tv/"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-4 py-2 text-xs font-semibold text-slate-200 hover:text-white"
              >
                <Satellite className="h-3.5 w-3.5" /> Auf Smart TV einrichten
              </Link>
            </div>
          </div>

          <div className="space-y-2.5 lg:col-span-5">
            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-xs">
              <span className="text-slate-300">Full HD Live-TV (1080p50)</span>
              <span className="font-mono font-bold text-cyanbeam-300">ca. 10 Mbit/s</span>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-xs">
              <span className="text-slate-300">4K Ultra HD Stream (1 Gerät)</span>
              <span className="font-mono font-bold text-electric-400">ca. 25 Mbit/s</span>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-xs">
              <span className="text-slate-300">Familienhaushalt (2x 4K + Work)</span>
              <span className="font-mono font-bold text-emerald-400">100 Mbit/s+</span>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-xs">
              <span className="text-slate-300">Mobiler Verbrauch (unterwegs)</span>
              <span className="font-mono font-bold text-amber-300">1 GB (SD) – 3,7 GB (HD)/Std.</span>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
