import Link from "next/link";
import { CheckCircle2, MonitorPlay, ShieldAlert, Tv } from "lucide-react";
import { buildPageMetadata, getSeoPage } from "@/data/seo-architecture";
import { PageShell } from "@/components/PageShell";

const PAGE = getSeoPage("/iptv-samsung-smart-tv/");
export const metadata = buildPageMetadata(PAGE);

const PLATFORM_GUIDES = [
  {
    platform: "Samsung Smart TV (Tizen)",
    nativeApps: "waipu.tv, Zattoo, MagentaTV, Joyn, ARD/ZDF, DAZN, WOW, Samsung TV Plus",
    special: "Native HD+ IP TV-App ab Samsung Modelljahr 2021 ohne zusätzliche Hardware vorinstalliert.",
    sipNote: "Smart IPTV (SIPTV) App nicht mehr in allen Tizen-Store-Versionen enthalten.",
  },
  {
    platform: "LG Smart TV (webOS)",
    nativeApps: "waipu.tv, Zattoo, MagentaTV, Joyn, ARD/ZDF, Pluto TV, DAZN, WOW",
    special: "Sehr zügige Magic-Remote-Bedienung im LG Content Store.",
    sipNote: "Native Anbieter-Apps deutlich zuverlässiger als Dritt-Player mit MAC-Freischaltung.",
  },
  {
    platform: "Panasonic & Hisense Smart TVs",
    nativeApps: "Hisense VIDAA unterstützt seit Ende 2025 auch MagentaTV direkt; Panasonic bietet native HD+ IP App (ab 2021).",
    special: "Bei älteren Geräten vor 2020 einfach per HDMI-Stick modernisieren.",
    sipNote: "Alternative über Google TV Streamer oder waipu.tv 4K Stick.",
  },
];

export default function IptvSamsungSmartTvPage() {
  return (
    <PageShell
      page={PAGE}
      primaryCtaHref="#smart-tv-plattformen"
      primaryCtaLabel="TV-Systeme im Überblick"
      secondaryCtaHref="/iptv-app-player/"
      secondaryCtaLabel="IPTV Apps & Player ansehen"
    >
      <section id="smart-tv-plattformen" className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyanbeam-400">
            Samsung Tizen, LG webOS &amp; Panasonic / Hisense
          </p>
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
            IPTV direkt auf dem Smart TV ohne Receiver empfangen
          </h2>
          <p className="text-sm leading-relaxed text-slate-300">
            Rund 70 Prozent der deutschen Haushalte nutzen bereits einen Smart TV mit Internetzugang.
            Wer einen aktuellen Samsung- oder LG-Fernseher besitzt, lädt lizenzierte TV-Apps direkt
            aus dem herstellereigenen Store herunter und spart sich zusätzliche Kabel oder Set-Top-Boxen.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {PLATFORM_GUIDES.map((item) => (
            <div key={item.platform} className="glass-panel rounded-2xl p-6">
              <Tv className="h-6 w-6 text-cyanbeam-400" />
              <h3 className="mt-3 font-display text-lg font-extrabold text-white">
                {item.platform}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                <strong>Offizielle Apps:</strong> {item.nativeApps}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-emerald-300">{item.special}</p>
              <p className="mt-3 border-t border-white/10 pt-3 text-[11px] text-slate-400">
                {item.sipNote}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="glass-panel rounded-3xl p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
            <ShieldAlert className="h-4 w-4" />
            Smart IPTV (SIPTV) App: Häufige Probleme
          </div>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-white">
            Warum Smart IPTV (SIPTV) auf Samsung TVs oft nicht mehr rund läuft
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Viele ältere Online-Foren empfehlen noch die alte „Smart IPTV (SIPTV)“-App samt
            MAC-Aktivierung und externem Playlist-Upload. Mittlerweile wird SIPTV in vielen
            Samsung-Tizen-Regionen nicht mehr regulär im App Store angeboten und verlangt stets
            eigene legale M3U-Quellen.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Für normales deutsches Fernsehen bieten offizielle Plattform-Apps wie Zattoo, waipu.tv,
            MagentaTV oder HD+ IP eine deutlich stabilere Programmoberfläche, automatisches EPG
            und rechtssicheren Support.
          </p>
        </div>

        <div className="glass-panel rounded-3xl p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-300">
            <MonitorPlay className="h-4 w-4" />
            Lösung für ältere Samsung TVs (ohne Tizen)
          </div>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-white">
            So rüsten Sie ältere Smart-TV-Modelle günstig für 2026 nach
          </h2>
          <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-slate-300">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span>
                Bekommt Ihr Fernseher keine Zattoo-, waipu- oder ARD-Mediathek-Updates mehr, liegt
                das meist an einem eingestellten älteren Hersteller-OS.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span>
                Ein moderner HDMI-Stick (HD+ IP Stick, waipu.tv 4K Stick oder Fire TV Stick) macht
                jeden HD-/4K-Fernseher sofort wieder komplett tauglich für alle 2026er Apps.
              </span>
            </li>
          </ul>
          <div className="mt-5">
            <Link
              href="/iptv-android-tv-box/"
              className="inline-flex items-center rounded-xl border border-cyanbeam-400/35 bg-electric-600/20 px-4 py-2 text-xs font-bold text-cyanbeam-300"
            >
              Passende TV-Box &amp; Sticks vergleichen →
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
