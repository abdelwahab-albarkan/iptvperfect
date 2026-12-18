import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Timer, Trophy } from "lucide-react";
import { buildPageMetadata, getSeoPage } from "@/data/seo-architecture";
import { SPORTS_RIGHTS_2026 } from "@/data/market-data-de";
import { PageShell } from "@/components/PageShell";
import { SportsFinderClient } from "@/components/SportsFinderClient";

const PAGE = getSeoPage("/sport-streaming-bundesliga/");
export const metadata = buildPageMetadata(PAGE);

const SPORT_CARDS = [
  {
    src: "/images/magentatv-zattoo-vergleich-sport.jpg",
    title: "Bundesliga & UEFA Champions League",
    desc: "DAZN Unlimited + WOW Live-Sport (+ Dienstags-Spiel auf Amazon Prime Video) sichern nahezu komplette Live-Abdeckung.",
  },
  {
    src: "/images/sport-streaming-basketball-dyn.jpg",
    title: "Dyn: Handball (HBL) & Basketball (BBL)",
    desc: "Die Heimat für deutschen Hallensport — inklusive neuer 2026/27 Einzelsport-Optionen ab 14,50 €/Monat.",
  },
  {
    src: "/images/sport-streaming-tennis-live.jpg",
    title: "Tennis, Motorsport & 3. Liga / DEL",
    desc: "Formel 1 bei Sky / WOW; alle 3.-Liga- & Eishockey-Spiele bei MagentaSport auch ohne Telekom-Vertrag.",
  },
];

export default function SportStreamingBundesligaPage() {
  return (
    <PageShell
      page={PAGE}
      primaryCtaHref="#vergleich"
      primaryCtaLabel="Sport-Rechte-Finder starten"
      secondaryCtaHref="/iptv-test/"
      secondaryCtaLabel="Live-Latenz beim Fußball prüfen"
    >
      <SportsFinderClient />

      <section className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyanbeam-400">
            Rechte-Matrix Deutschland 2026/27
          </p>
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
            Wer überträgt welche Sportart im legalen Live-Stream?
          </h2>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-cyanbeam-400/20 bg-obsidian-900 shadow-card">
          <table className="w-full min-w-[780px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 bg-obsidian-800 text-[11px] uppercase tracking-wider text-cyanbeam-300">
                <th className="px-4 py-3.5 font-bold">Wettbewerb / Liga</th>
                <th className="px-4 py-3.5 font-bold">Live-Rechteinhaber</th>
                <th className="px-4 py-3.5 font-bold">Free-TV-Anteil</th>
                <th className="px-4 py-3.5 font-bold">Preis- &amp; Sparhinweis</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {SPORTS_RIGHTS_2026.map((row) => (
                <tr key={row.id} className="hover:bg-obsidian-800/50">
                  <td className="px-4 py-4 font-display font-bold text-white">
                    {row.competition}
                  </td>
                  <td className="px-4 py-4 text-cyanbeam-300">{row.primaryPlatforms}</td>
                  <td className="px-4 py-4 text-emerald-300">{row.freeTvShare}</td>
                  <td className="px-4 py-4 text-slate-400">{row.monthlyStackCostNote}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {SPORT_CARDS.map((card) => (
          <div key={card.title} className="glass-panel overflow-hidden rounded-2xl">
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={card.src}
                alt={card.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
            <div className="p-5">
              <h3 className="font-display text-base font-bold text-white">{card.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">{card.desc}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="glass-panel grid gap-6 rounded-3xl p-6 sm:p-8 lg:grid-cols-2">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyanbeam-400">
            <Timer className="h-4 w-4" />
            Tor-Verzögerung &amp; 50fps Technik
          </div>
          <h2 className="font-display text-xl font-extrabold text-white">
            Damit die Push-Nachricht auf dem Handy nicht vor dem Stream jubelt
          </h2>
          <p className="text-sm leading-relaxed text-slate-300">
            Verbinden Sie Ihren Smart TV oder Streaming-Client für Bundesliga-Abende möglichst über
            LAN-Kabel oder ein starkes 5-GHz-WLAN. Deaktivieren Sie zudem Live-Tor-Meldungen in
            Sport-Apps oder nutzen Sie geringe Latenz-Plattformen —{" "}
            <Link href="/iptv-test/" className="text-cyanbeam-300 underline">
              mehr dazu in unserem Latenz-Test
            </Link>
            .
          </p>
        </div>

        <div className="space-y-3 rounded-2xl border border-emerald-500/25 bg-emerald-500/5 p-5">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-300">
            <ShieldCheck className="h-4 w-4" />
            Warum „Alle Sport-Sender für 10 €“ Abmahnrisiken bergen
          </div>
          <p className="text-xs leading-relaxed text-slate-300">
            Vermeintliche IPTV-Pakete mit Sky Bundesliga, DAZN und internationalen Ligen für unter
            10 Euro im Monat sind ausnahmslos illegal. Gerade bei Großturnieren wie Bundesliga,
            Champions League oder der Fußball-WM greifen Ermittler konsequent gegen Betreiber und
            Zahlungsströme durch.
          </p>
          <div className="pt-1">
            <Link
              href="/iptv-legal-illegal/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-300 underline"
            >
              <Trophy className="h-3.5 w-3.5" /> Rechtssichere Alternativen &amp; § 97 UrhG prüfen
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
