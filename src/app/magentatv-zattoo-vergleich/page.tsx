import Link from "next/link";
import { Globe2, ShieldCheck, Zap } from "lucide-react";
import { buildPageMetadata, getSeoPage } from "@/data/seo-architecture";
import { PageShell } from "@/components/PageShell";

const PAGE = getSeoPage("/magentatv-zattoo-vergleich/");
export const metadata = buildPageMetadata(PAGE);

const COMPARISON_ROWS = [
  {
    criterion: "Ohne Telekom Internet buchbar?",
    magenta: "Ja (Smart, SmartStream & Flex über jeden Anbieter)",
    zattoo: "Ja (100 % anbieterunabhängig)",
    hdPlus: "Ja (100 % anbieterunabhängig)",
  },
  {
    criterion: "Monatspreis / 24M-Schnitt",
    magenta: "Flex 10 € (monatl.) / SmartStream effektiv ~15 € (24M = 360 €)",
    zattoo: "Smart HD 6,99 € / Ultimate 13,99 € (Free 0 €)",
    hdPlus: "HD+ IP 6,99 € / HD+ Stream 9,99 €",
  },
  {
    criterion: "Senderzahl & Mediatheken",
    magenta: "160–180+ HD-Sender inkl. MagentaTV+ Abruf-Archiv",
    zattoo: "250+ Sender inkl. eigener FAST-Themenkanäle",
    hdPlus: "100+ beliebte private & öffentliche HD-Sender",
  },
  {
    criterion: "EU-Urlaubsportabilität",
    magenta: "EU-weit voll nutzbar",
    zattoo: "Bis 90 Tage EU + Norwegen & Island (Premium/Ultimate)",
    hdPlus: "Erst ab HD+ Stream (9,99 €/Mon.) mobil in der EU",
  },
  {
    criterion: "Cloud-Aufnahme & Streams",
    magenta: "50–100 Std. Speicher · 3 parallele Streams",
    zattoo: "100 Aufnahmen (erst ab Ultimate!) · max. 2 RTL-Streams",
    hdPlus: "Keine Aufnahmen · 1 (IP) bis 2 mobile Streams (Stream)",
  },
  {
    criterion: "Enthaltene Streaming-Abos",
    magenta: "SmartStream inkl. RTL+ Premium, Netflix & Disney+ (mit Werbung)",
    zattoo: "Keine SVoD-Pakete (reines TV-Streaming)",
    hdPlus: "Keine SVoD-Pakete (Fokus auf lineares HD-TV)",
  },
];

export default function MagentaZattooVergleichPage() {
  return (
    <PageShell
      page={PAGE}
      primaryCtaHref="#direktvergleich"
      primaryCtaLabel="Vergleichstabelle öffnen"
      secondaryCtaHref="/waipu-tv-erfahrungen/"
      secondaryCtaLabel="Auch mit waipu.tv abgleichen"
    >
      <section id="direktvergleich" className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyanbeam-400">
            MagentaTV ohne Telekom vs. Zattoo vs. HD+ IP
          </p>
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
            Technik, Preise und EU-Reisekomfort direkt gegenübergestellt
          </h2>
          <p className="text-sm leading-relaxed text-slate-300">
            Viele Verbraucher glauben noch immer, MagentaTV setze zwingend einen Telekom-DSL- oder
            Glasfaseranschluss voraus. Tatsächlich konkurrieren die unabhängigen OTT-Tarife der
            Telekom direkt mit Zattoo und HD+ IP auf Smart TV, Apple TV und Streaming-Sticks.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-cyanbeam-400/20 bg-obsidian-900 shadow-card">
          <table className="w-full min-w-[760px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 bg-obsidian-800 text-[11px] uppercase tracking-wider text-cyanbeam-300">
                <th className="px-4 py-3.5 font-bold">Kriterium</th>
                <th className="px-4 py-3.5 font-bold">MagentaTV (Flex / SmartStream)</th>
                <th className="px-4 py-3.5 font-bold">Zattoo (Smart HD / Ultimate)</th>
                <th className="px-4 py-3.5 font-bold">HD+ IP / Stream</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.criterion} className="hover:bg-obsidian-800/50">
                  <td className="px-4 py-4 font-display font-bold text-white">{row.criterion}</td>
                  <td className="px-4 py-4 text-slate-300">{row.magenta}</td>
                  <td className="px-4 py-4 text-cyanbeam-300">{row.zattoo}</td>
                  <td className="px-4 py-4 text-slate-400">{row.hdPlus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        <div className="glass-panel rounded-2xl p-6">
          <Zap className="h-6 w-6 text-cyanbeam-400" />
          <h3 className="mt-3 font-display text-lg font-bold text-white">
            Wann MagentaTV Flex bzw. SmartStream gewinnt
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-400">
            SmartStream (6 Freimonate, ca. 360 € über 24M) ist rechnerisch unschlagbar, wenn Sie
            ohnehin RTL+ Premium, Netflix und Disney+ buchen möchten. MagentaTV Flex (10 €/Mon.)
            eignet sich für Turniere wie WM 2026 — Achtung: Im Flex fehlt RTL+ Premium!
          </p>
        </div>

        <div className="glass-panel rounded-2xl p-6">
          <Globe2 className="h-6 w-6 text-electric-400" />
          <h3 className="mt-3 font-display text-lg font-bold text-white">
            Warum Zattoo bei Reisenden und Fußballfans punktet
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-400">
            Zattoo liefert extrem kurze Verzögerungszeiten bei Live-Übertragungen und gilt mit bis
            zu 90 Tagen EU-Plus-Portabilität (inkl. Norwegen und Island) als sehr reisekomfortabel.
            Beachten Sie jedoch das 2-Stream-Limit auf Sendern der RTL-Gruppe.
          </p>
        </div>

        <div className="glass-panel rounded-2xl p-6">
          <ShieldCheck className="h-6 w-6 text-emerald-400" />
          <h3 className="mt-3 font-display text-lg font-bold text-white">
            Für wen HD+ IP der ideale Geheimtipp bleibt
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-400">
            Besitzen Sie einen Samsung- oder Panasonic-Fernseher ab Baujahr 2021? Dann startet die
            native HD+ App direkt ohne Zusatzbox ab 6,99 € monatlich — ideal für reine
            Linear-TV-Nutzer ohne Cloud-DVR-Bedarf.{" "}
            <Link href="/iptv-samsung-smart-tv/" className="text-cyanbeam-300 underline">
              Zum Smart-TV-Guide
            </Link>
            .
          </p>
        </div>
      </section>
    </PageShell>
  );
}
