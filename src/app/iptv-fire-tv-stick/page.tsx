import Link from "next/link";
import { AlertTriangle, CheckCircle2, Cpu, DownloadCloud } from "lucide-react";
import { buildPageMetadata, getSeoPage } from "@/data/seo-architecture";
import { PageShell } from "@/components/PageShell";

const PAGE = getSeoPage("/iptv-fire-tv-stick/");
export const metadata = buildPageMetadata(PAGE);

export default function IptvFireTvStickPage() {
  return (
    <PageShell
      page={PAGE}
      primaryCtaHref="#einrichtung"
      primaryCtaLabel="Zur 4-Schritte-Anleitung"
      secondaryCtaHref="/iptv-android-tv-box/"
      secondaryCtaLabel="Andere TV-Boxen & Sticks ansehen"
    >
      {/* Wichtigster 2026 Technik-Hinweis: Vega OS vs Fire OS */}
      <section className="glass-panel rounded-3xl p-6 sm:p-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
              <AlertTriangle className="h-4 w-4" />
              Wichtiger Hardware-Unterschied 2026
            </div>
            <h2 className="font-display text-2xl font-extrabold text-white">
              Fire OS vs. Amazon Vega OS: Was beim IPTV Fire TV Stick zu beachten ist
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              Amazon unterscheidet aktuell zwei völlig verschiedene Betriebssysteme auf neuen
              Fire-TV-Modellen. Prüfen Sie vor dem Kauf genau, welche Apps Sie später nutzen wollen:
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs">
              <span className="font-bold text-emerald-300">Fire OS 8 (z. B. 4K Max, Cube)</span>
              <p className="mt-2 leading-relaxed text-slate-300">
                Basiert auf Android. Unterstützt sowohl sämtliche offiziellen deutschen TV-Apps aus
                dem Amazon Appstore als auch lokale Heimnetzwerk-Player wie TiviMate oder Kodi.
              </p>
            </div>
            <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs">
              <span className="font-bold text-amber-300">Vega OS (4K Select / HD 2026)</span>
              <p className="mt-2 leading-relaxed text-slate-300">
                Neues Linux-basiertes Amazon OS. Blockiert Android-APKs („Sideloading“) dauerhaft —
                funktioniert nur mit offiziellen Store-Apps wie waipu.tv, Zattoo, MagentaTV, Joyn
                oder Prime Video.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="einrichtung" className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyanbeam-400">
            Schritt-für-Schritt (ohne Umwege)
          </p>
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
            waipu.tv, Zattoo oder MagentaTV auf dem Fire TV Stick installieren
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              step: "Schritt 1",
              title: "Stick anschließen & WLAN verbinden",
              desc: "Fire TV Stick in einen freien HDMI-Eingang stecken, beiliegendes Netzteil nutzen (kein schwacher TV-USB-Port!) und im 5-GHz-WLAN anmelden.",
            },
            {
              step: "Schritt 2",
              title: "Offizielle App im Amazon Appstore suchen",
              desc: "Auf dem Startbildschirm die Lupe öffnen und exakt „waipu.tv“, „Zattoo“, „MagentaTV“, „HD+“ oder „Joyn“ eingeben.",
            },
            {
              step: "Schritt 3",
              title: "Herunterladen & QR-Code scannen",
              desc: "Offizielle App laden und öffnen. Statt mühsam Passwörter per Fernbedienung einzugeben, einfach per Smartphone-Kamera den QR-Code am TV koppeln.",
            },
            {
              step: "Schritt 4",
              title: "Bildrate auf 50Hz / Automatisch prüfen",
              desc: "Unter Einstellungen → Töne & Bildschirm „An Originalbildrate anpassen“ aktivieren, damit Sport-Streams in 50fps butterweich laufen.",
            },
          ].map((item) => (
            <div key={item.step} className="glass-panel rounded-2xl p-5">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-cyanbeam-300">
                <DownloadCloud className="h-3.5 w-3.5" /> {item.step}
              </span>
              <h3 className="mt-2 font-display text-base font-bold text-white">{item.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="glass-panel flex flex-col justify-between gap-4 rounded-3xl p-6 sm:flex-row sm:items-center sm:p-8">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-bold text-cyanbeam-400">
            <Cpu className="h-4 w-4" />
            Alternative mit Zifferntasten gewünscht?
          </div>
          <h2 className="font-display text-xl font-extrabold text-white">
            Vergleich: Fire TV Stick vs. waipu.tv Stick, HD+ IP Stick &amp; MagentaTV One
          </h2>
          <p className="text-xs text-slate-400">
            <CheckCircle2 className="mr-1 inline h-3.5 w-3.5 text-emerald-400" />
            Für ältere TV-Nutzer sind Sticks mit echter 10er-Zifferntastatur oft komfortabler als die Amazon-Sprachfernbedienung.
          </p>
        </div>
        <Link
          href="/iptv-android-tv-box/"
          className="shrink-0 rounded-xl bg-gradient-to-r from-electric-600 to-cyanbeam-500 px-5 py-3 text-xs font-bold text-white"
        >
          Alle TV-Boxen &amp; Sticks vergleichen
        </Link>
      </section>
    </PageShell>
  );
}
