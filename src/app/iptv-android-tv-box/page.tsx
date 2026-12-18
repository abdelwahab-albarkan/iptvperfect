import Link from "next/link";
import { Box, CheckCircle2, Cpu } from "lucide-react";
import { buildPageMetadata, getSeoPage } from "@/data/seo-architecture";
import { HARDWARE_DEVICES_2026 } from "@/data/market-data-de";
import { PageShell } from "@/components/PageShell";

const PAGE = getSeoPage("/iptv-android-tv-box/");
export const metadata = buildPageMetadata(PAGE);

export default function IptvAndroidTvBoxPage() {
  return (
    <PageShell
      page={PAGE}
      primaryCtaHref="#hardware-matrix"
      primaryCtaLabel="Boxen & Sticks vergleichen"
      secondaryCtaHref="/iptv-fire-tv-stick/"
      secondaryCtaLabel="Speziell zum Fire TV Stick"
    >
      <section id="hardware-matrix" className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyanbeam-400">
            Hardware Vergleich 2026
          </p>
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
            IPTV Box, Streaming-Stick &amp; Android TV Player im Praxis-Überblick
          </h2>
          <p className="text-sm leading-relaxed text-slate-300">
            Ob klassischer Kabel-Umsteiger mit Wunsch nach einer 10er-Ziffern-Fernbedienung oder
            Heimkino-Fan auf der Suche nach Gigabit-LAN und 50fps-Präzision — diese Matrix zeigt alle
            wichtigen Hardware-Optionen für Deutschland.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-cyanbeam-400/20 bg-obsidian-900 shadow-card">
          <table className="w-full min-w-[820px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 bg-obsidian-800 text-[11px] uppercase tracking-wider text-cyanbeam-300">
                <th className="px-4 py-3.5 font-bold">Gerät / IPTV Box</th>
                <th className="px-4 py-3.5 font-bold">System</th>
                <th className="px-4 py-3.5 font-bold">Richtpreis</th>
                <th className="px-4 py-3.5 font-bold">Fernbedienung</th>
                <th className="px-4 py-3.5 font-bold">LAN / Sideload</th>
                <th className="px-4 py-3.5 font-bold">Praxis-Fazit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {HARDWARE_DEVICES_2026.map((hw) => (
                <tr key={hw.name} className="hover:bg-obsidian-800/50">
                  <td className="px-4 py-4 font-display font-bold text-white">{hw.name}</td>
                  <td className="px-4 py-4 text-cyanbeam-300">{hw.osSystem}</td>
                  <td className="px-4 py-4 font-mono text-white">{hw.priceGuide}</td>
                  <td className="px-4 py-4 text-slate-300">{hw.remoteType}</td>
                  <td className="px-4 py-4 text-slate-400">
                    {hw.lanPort} · {hw.sideloadingAllowed}
                  </td>
                  <td className="px-4 py-4 text-slate-300">{hw.verdict}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="glass-panel rounded-3xl p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyanbeam-400">
            <Box className="h-4 w-4" />
            Kaufberatung für Senioren &amp; Gewohnheits-Zapper
          </div>
          <h2 className="mt-2 font-display text-xl font-extrabold text-white">
            TV Box mit Zifferntasten (10er-Tastatur) bevorzugen
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Viele reine Streaming-Sticks verzichten auf Zahlentasten (1–9). Gerade für Haushalte,
            die direkt Kanal „1“ für ARD oder „2“ für ZDF tippen möchten, sind die{" "}
            <strong>MagentaTV One (2. Gen)</strong>, die <strong>waipu.tv Box</strong> oder der
            preiswerte <strong>HD+ IP TV-Stick</strong> die angenehmsten Lösungen.
          </p>
        </div>

        <div className="glass-panel rounded-3xl p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-300">
            <Cpu className="h-4 w-4" />
            Android TV Player &amp; Altgeräte retten
          </div>
          <h2 className="mt-2 font-display text-xl font-extrabold text-white">
            Alten Fernseher per Google TV Streamer oder Android Box internetfähig machen
          </h2>
          <ul className="mt-4 space-y-2 text-xs leading-relaxed text-slate-300">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span>
                Jeder Fernseher mit HDMI-Port lässt sich sofort mit Android TV / Google TV auf
                dem Stand von 2026 betreiben.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span>
                Für legale lokale Streams (z. B. AVM FRITZ!Box Cable) empfehlen sich TiviMate, Kodi
                oder VLC aus dem Google Play Store.
              </span>
            </li>
          </ul>
          <div className="mt-4">
            <Link
              href="/iptv-app-player/"
              className="text-xs font-bold text-cyanbeam-300 underline hover:text-white"
            >
              Mehr über Android TV Player &amp; Smarters Pro →
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
