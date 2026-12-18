import Link from "next/link";
import { AlertTriangle, CheckCircle2, Globe2, Scale, ShieldAlert } from "lucide-react";
import { buildPageMetadata, getSeoPage } from "@/data/seo-architecture";
import { PageShell } from "@/components/PageShell";
import { LegalCheckClient } from "@/components/LegalCheckClient";

const PAGE = getSeoPage("/iptv-legal-illegal/");
export const metadata = buildPageMetadata(PAGE);

export default function IptvLegalIllegalPage() {
  return (
    <PageShell
      page={PAGE}
      primaryCtaHref="#vergleich"
      primaryCtaLabel="Legales-IPTV-Check starten"
      secondaryCtaHref="/iptv-anbieter/"
      secondaryCtaLabel="100 % legale Anbieter ansehen"
    >
      <LegalCheckClient />

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="glass-panel rounded-3xl p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
            <Scale className="h-4 w-4" />
            Rechtslage in Deutschland (§ 97 UrhG)
          </div>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-white">
            Welche Strafe droht bei illegalem IPTV in Deutschland?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Seit der EuGH-Rechtsprechung steht fest: Bereits das passive Betrachten eines
            offensichtlich rechtswidrigen Streams erzeugt vorübergehende Kopien im Arbeitsspeicher
            (RAM / Cache) Ihres Geräts — und fällt damit nicht mehr unter legale Privatkopien.
          </p>
          <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-slate-300">
            <li className="flex items-start gap-2">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              <span>
                <strong>Zivilrechtliche Abmahnungen (§ 97 UrhG):</strong> Schadensersatz und
                Anwaltskosten durch Rechteinhaber liegen oft bei mehreren Hundert bis über 1.000
                Euro.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              <span>
                <strong>Gewerblicher Verkauf &amp; Reselling:</strong> Betreiber illegaler Panels
                haften strafrechtlich (§§ 106, 108a UrhG) mit empfindlichen Geld- oder
                Freiheitsstrafen.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              <span>
                <strong>Aktuelle Razzien 2025/2026:</strong> Durch Europol- und Eurojust-Aktionen
                (u. a. Durchsuchungen in Bayern und Hamburg sowie Aushebung eines Netzwerks gegen 31
                Tatverdächtige im Februar 2026) rücken auch Zahlungsdaten von Endkunden verstärkt in
                Ermittlungsakten.
              </span>
            </li>
          </ul>
        </div>

        <div className="glass-panel rounded-3xl p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyanbeam-400">
            <ShieldAlert className="h-4 w-4" />
            M3U-Listen, Xtream Codes &amp; „VPN-Schutz“
          </div>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-white">
            Die 4 häufigsten Irrtümer rund um M3U IPTV &amp; Telegram-Angebote
          </h2>
          <div className="mt-4 space-y-4 text-xs leading-relaxed text-slate-300">
            <div className="rounded-2xl border border-white/10 bg-obsidian-950/75 p-4">
              <strong className="text-white">Irrtum 1: „Ein VPN macht graue Streams sicher.“</strong>
              <p className="mt-1 text-slate-400">
                Ein VPN verschlüsselt zwar Transportdaten, legitimiert aber keine urheberrechtlich
                verbotene Quelle — zumal Ermittler bei Beschlagnahmen primär über Konto-,
                PayPal- oder Krypto-Zahlungswege auswerten.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-obsidian-950/75 p-4">
              <strong className="text-white">Irrtum 2: „M3U-Listen sind grundsätzlich illegal.“</strong>
              <p className="mt-1 text-slate-400">
                Falsch: M3U ist lediglich ein Text-Playlistenformat. Frei zugängliche Listen Ihrer
                FRITZ!Box Cable oder öffentlich-rechtlicher Mediatheken sind absolut legal — nur
                gehackte Pay-TV-Links sind verboten.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="glass-panel rounded-3xl p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyanbeam-400">
              <Globe2 className="h-4 w-4" />
              EU-Portabilitätsverordnung
            </div>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-white">
              Deutsches Fernsehen legal im Urlaub schauen — wo gilt es und wo nicht?
            </h2>
          </div>
          <Link
            href="/magentatv-zattoo-vergleich/"
            className="shrink-0 rounded-xl border border-cyanbeam-400/35 bg-electric-600/20 px-4 py-2 text-xs font-bold text-cyanbeam-300"
          >
            Zattoo vs. MagentaTV Reisetest
          </Link>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5 text-xs">
            <h3 className="flex items-center gap-2 font-display text-sm font-bold text-emerald-300">
              <CheckCircle2 className="h-4 w-4" /> Legal im EU-Ausland (ohne VPN)
            </h3>
            <p className="mt-2 leading-relaxed text-slate-300">
              Bezahlte Abos (z. B. Zattoo Premium/Ultimate bis 90 Tage, MagentaTV, RTL+ Premium,
              Dyn) laufen bei vorübergehenden Reisen in allen 27 EU-Staaten sowie bei Anbietern wie
              Zattoo zusätzlich in Norwegen und Island komplett legal weiter.
            </p>
          </div>
          <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-5 text-xs">
            <h3 className="flex items-center gap-2 font-display text-sm font-bold text-amber-300">
              <AlertTriangle className="h-4 w-4" /> Ausgeschlossen (Free-Tarife &amp; Nicht-EU)
            </h3>
            <p className="mt-2 leading-relaxed text-slate-300">
              Kostenlose Tarife (Zattoo Free, Joyn Free) sowie Aufenthalte außerhalb des EWR (z. B.
              Schweiz, Großbritannien, Türkei, USA) fallen nicht unter die EU-Portabilität. Zudem
              buchen manche Anbieter wie waipu.tv private TV-Sender im EU-Urlaub nur mit
              Mobil-Option frei.
            </p>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
