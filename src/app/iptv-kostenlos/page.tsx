import Link from "next/link";
import { CheckCircle2, PlayCircle, Sparkles } from "lucide-react";
import { buildPageMetadata, getSeoPage } from "@/data/seo-architecture";
import { FREE_STREAMING_SERVICES } from "@/data/market-data-de";
import { PageShell } from "@/components/PageShell";

const PAGE = getSeoPage("/iptv-kostenlos/");
export const metadata = buildPageMetadata(PAGE);

export default function IptvKostenlosPage() {
  return (
    <PageShell
      page={PAGE}
      primaryCtaHref="#gratis-dienste"
      primaryCtaLabel="Gratis-Plattformen ansehen"
      secondaryCtaHref="/iptv-anbieter/"
      secondaryCtaLabel="Ab 6,99 € mit Privatsendern"
    >
      <section id="gratis-dienste" className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyanbeam-400">
            100 % gratis &amp; lizenziert
          </p>
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
            Kostenlos fernsehen über Internet: Beste Gratis-Apps im Vergleich
          </h2>
          <p className="text-sm leading-relaxed text-slate-300">
            Wer kein teures Pay-TV benötigt, nutzt in Deutschland legal fünf starke 0-Euro-Angebote
            — von werbefinanzierten Live-TV-Apps bis zu den HD-Mediatheken von ARD und ZDF.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FREE_STREAMING_SERVICES.map((svc) => (
            <div key={svc.name} className="glass-panel flex flex-col justify-between rounded-2xl p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-300">
                    <PlayCircle className="h-4 w-4" /> 0,00 € / Monat
                  </span>
                  <span className="rounded-lg border border-cyanbeam-400/25 bg-electric-600/15 px-2.5 py-0.5 text-[11px] font-semibold text-cyanbeam-300">
                    {svc.channels}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-lg font-extrabold text-white">{svc.name}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  <strong>Highlights:</strong> {svc.highlights}
                </p>
              </div>
              <div className="mt-4 border-t border-white/10 pt-3 text-[11px] leading-relaxed text-slate-400">
                <strong>Einschränkungen:</strong> {svc.limits}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="glass-panel rounded-3xl p-6 sm:p-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyanbeam-400">
              <Sparkles className="h-4 w-4" />
              Was sind FAST Channels?
            </div>
            <h2 className="font-display text-2xl font-extrabold text-white">
              Pluto TV, Rakuten TV Free &amp; Samsung TV Plus erklärt
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              FAST Channels (Free Ad-Supported Streaming Television) funktionieren wie klassische
              Fernsehsender für ein spezielles Thema — etwa Krimi-Serien rund um die Uhr,
              Dokumentationen, Comedy oder Sport-Rückblicke. Eine Anmeldung ist bei Pluto TV oder
              auf Samsung TVs meist nicht einmal nötig.
            </p>
          </div>

          <div className="space-y-3 rounded-2xl border border-cyanbeam-400/25 bg-obsidian-950/75 p-5">
            <h3 className="font-display text-base font-bold text-white">
              Wann lohnt sich der Wechsel von Gratis-IPTV zu 6,99 €?
            </h3>
            <ul className="space-y-2 text-xs leading-relaxed text-slate-300">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyanbeam-400" />
                <span>
                  Sie möchten RTL, VOX, ProSieben und Sat.1 dauerhaft in Full HD ohne 30-Stunden-Limit
                  am Fernseher schauen.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyanbeam-400" />
                <span>
                  Sie brauchen Cloud-Aufnahmen, laufende Sendungen neu starten (Restart) oder
                  schnelle Live-Latenz bei Fußballspielen.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyanbeam-400" />
                <span>
                  Sie möchten Ihr deutsches Fernsehprogramm legal mit in den EU-Urlaub nehmen.
                </span>
              </li>
            </ul>
            <div className="pt-2">
              <Link
                href="/iptv-anbieter/"
                className="text-xs font-bold text-cyanbeam-300 underline hover:text-white"
              >
                Ab 6,99 € mit privaten HD-Sendern vergleichen →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
