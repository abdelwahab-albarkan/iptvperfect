import Image from "next/image";
import Link from "next/link";
import { AlertTriangle, AppWindow, CheckCircle2, Smartphone } from "lucide-react";
import { buildPageMetadata, getSeoPage } from "@/data/seo-architecture";
import { PageShell } from "@/components/PageShell";

const PAGE = getSeoPage("/iptv-app-player/");
export const metadata = buildPageMetadata(PAGE);

const PLAYER_MATRIX = [
  {
    name: "Offizielle Anbieter-Apps (waipu, Zattoo, Magenta, HD+)",
    model: "Direkt im Abo enthalten (0 € App-Preis)",
    formats: "Geschützte Streams, automatischer EPG, Cloud-Aufnahme & Restart",
    safety: "Maximal — zertifiziert im Samsung, LG, Apple & Amazon Store",
  },
  {
    name: "IPTV Smarters Pro",
    model: "Kostenlose Basis-App / optionale Pro-Features",
    formats: "M3U Plus, Xtream API, XMLTV EPG (leerer Player)",
    safety: "Legal als Werkzeug — nur über offizielle App-Stores laden, niemals graue Listen nutzen",
  },
  {
    name: "TiviMate IPTV Player",
    model: "Free-Test / Einmal- oder Jahreslizenz (Android TV)",
    formats: "Polierte EPG-Oberfläche für eigene legale Heimnetzwerk-/M3U-Quellen",
    safety: "Legal als Software — ideal mit FRITZ!Box Cable TV oder öffentlichen Streams",
  },
  {
    name: "IBO Player / SET IPTV",
    model: "Kurz-Testphase, danach geringe Einmal-Geräteaktivierung",
    formats: "Smart-TV-M3U-Player über MAC-Geräteverwaltung",
    safety: "Enthält keinerlei Sender; Achtung vor Betrügern, die Aktivierung + illegale Listen bundlen",
  },
];

export default function IptvAppPlayerPage() {
  return (
    <PageShell
      page={PAGE}
      primaryCtaHref="#player-vergleich"
      primaryCtaLabel="IPTV Player vergleichen"
      secondaryCtaHref="/iptv-legal-illegal/"
      secondaryCtaLabel="M3U-Rechtslage prüfen"
    >
      <section id="player-vergleich" className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyanbeam-400">
            IPTV Smarters Pro, TiviMate, IBO Player &amp; Co.
          </p>
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
            Neutrale IPTV Player vs. native deutsche Anbieter-Apps
          </h2>
          <p className="text-sm leading-relaxed text-slate-300">
            Monatlich suchen zehntausende Nutzer in Deutschland nach <strong>IPTV Smarters Pro</strong>,{" "}
            <strong>TiviMate</strong>, <strong>IBO Player</strong> oder <strong>SET IPTV</strong>.
            Entscheidend für Ihre Sicherheit ist ein Grundprinzip: Alle genannten Programme sind
            reine Video-Player ohne eigenes Fernsehprogramm.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-cyanbeam-400/20 bg-obsidian-900">
          <table className="w-full min-w-[740px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 bg-obsidian-800 text-[11px] uppercase tracking-wider text-cyanbeam-300">
                <th className="px-4 py-3.5 font-bold">IPTV App / Player</th>
                <th className="px-4 py-3.5 font-bold">Kostenmodell</th>
                <th className="px-4 py-3.5 font-bold">Unterstützte Formate / Funktion</th>
                <th className="px-4 py-3.5 font-bold">Rechts- &amp; Sicherheitshinweis</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {PLAYER_MATRIX.map((p) => (
                <tr key={p.name} className="hover:bg-obsidian-800/50">
                  <td className="px-4 py-4 font-display font-bold text-white">{p.name}</td>
                  <td className="px-4 py-4 font-mono text-cyanbeam-300">{p.model}</td>
                  <td className="px-4 py-4 text-slate-300">{p.formats}</td>
                  <td className="px-4 py-4 text-slate-400">{p.safety}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="glass-panel grid items-center gap-8 rounded-3xl p-6 sm:p-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyanbeam-400">
            <Smartphone className="h-4 w-4" />
            Wofür Sie M3U-Playlists legal nutzen können
          </div>
          <h2 className="font-display text-2xl font-extrabold text-white">
            Mobile Steuerung, lokales Kabel-Streaming &amp; öffentlich-rechtliche Listen
          </h2>
          <ul className="space-y-2.5 text-xs leading-relaxed text-slate-300">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span>
                <strong>Heimnetzwerk (AVM FRITZ!Box Cable / Sat-to-IP):</strong> Exportieren Sie
                Ihre eigenen lokalen DVB-C/Sat-Sender als M3U-Datei und spielen Sie diese in
                TiviMate, VLC oder Smarters Pro im gesamten Haus ab.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span>
                <strong>Freie Open-Source-Listen (ARD/ZDF/Arte):</strong> Offizielle Livestreams der
                deutschen öffentlich-rechtlichen Sender dürfen legal in kompatiblen Mediaplayern
                eingebunden werden.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
              <span>
                <strong>Warnung vor APK-Downloads aus Foren:</strong> Installieren Sie niemals
                modifizierte „Smarters Pro Cracked APK“ Dateien außerhalb offizieller Stores — hier
                lauern Schadsoftware und abmahnfähige Pay-TV-Listen.
              </span>
            </li>
          </ul>
          <div className="pt-2">
            <Link
              href="/iptv-anbieter/"
              className="inline-flex items-center gap-1.5 rounded-xl bg-electric-600/20 px-4 py-2 text-xs font-bold text-cyanbeam-300 ring-1 ring-cyanbeam-400/35"
            >
              <AppWindow className="h-3.5 w-3.5" /> Bequemere All-in-One-Anbieter vergleichen
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-white/10">
            <Image
              src="/images/iptv-fire-tv-stick-mobil-app.jpg"
              alt="Smartphone mit offizieller deutscher Live-TV-Streaming-App in der Hand"
              width={1376}
              height={768}
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
