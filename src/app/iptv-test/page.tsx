import Link from "next/link";
import { Activity, Gauge, Headphones, ShieldCheck } from "lucide-react";
import { buildPageMetadata, getSeoPage } from "@/data/seo-architecture";
import { PageShell } from "@/components/PageShell";

const PAGE = getSeoPage("/iptv-test/");
export const metadata = buildPageMetadata(PAGE);

const TEST_METRICS = [
  {
    provider: "Zattoo (Premium / Ultimate)",
    latency: "Niedrigste Live-Latenz (Kategoriesieger)",
    pictureAudio: "1080p50 HD · Dolby Digital 5.1 ab Ultimate",
    trialOption: "Zattoo Free dauerhaft 0 € + Testphasen",
    note: "Bestnote bei CHIP (1,25 „sehr gut“) dank geringer Live-Verzögerung.",
  },
  {
    provider: "MagentaTV (Flex / SmartStream)",
    latency: "Sehr geringe Verzögerung bei Live-Spielen",
    pictureAudio: "Full HD 1080p50 + ausgewählte 4K-Turnierfeeds · 5.1 Ton",
    trialOption: "Aktionsmonate & MagentaTV Free-Test-Clips",
    note: "Testsieger u. a. bei Computer Bild (1,8) & DSLWEB (1,2) in Pakettests.",
  },
  {
    provider: "waipu.tv Perfect Plus",
    latency: "Schnelles Zapping, geringe Verzögerung",
    pictureAudio: "Full HD · Dolby Digital 5.1 Unterstützung · 150h DVR",
    trialOption: "Häufig 1 Monat kostenlos testen (monatlich kündbar)",
    note: "Starke Alltagsstabilität im Heim-WLAN; Computer Bild Note 1,9.",
  },
  {
    provider: "HD+ IP / HD+ TV-App",
    latency: "Konstante Linear-Ausspielung",
    pictureAudio: "100+ HD-Sender, schlanke Oberfläche",
    trialOption: "3 Testmonate beim Kauf des HD+ IP Sticks (69 €)",
    note: "Stiftung Warentest bewertete den Stick mit Note 1,8.",
  },
  {
    provider: "Joyn Free / Plus+",
    latency: "Deutlicher Versatz (28,19–36,84 Sek. im CHIP-Test)",
    pictureAudio: "SD (Free) / HD (Plus+) mit Werbeeinblendung",
    trialOption: "Joyn Free komplett gratis ohne Konto",
    note: "Top für Abruf-Shows, beim parallelen Tor-Jubel am Spieltag aber spürbar langsamer.",
  },
];

export default function IptvTestPage() {
  return (
    <PageShell
      page={PAGE}
      primaryCtaHref="#latenz-check"
      primaryCtaLabel="Latenz-Ergebnisse prüfen"
      secondaryCtaHref="/iptv-anbieter/"
      secondaryCtaLabel="Tarife vergleichen"
    >
      <section id="latenz-check" className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyanbeam-400">
            Empirische Testkriterien 2026
          </p>
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
            IPTV Test: Latenz beim Fußball, Bildschärfe &amp; seriöse Gratis-Tests
          </h2>
          <p className="text-sm leading-relaxed text-slate-300">
            Bei der Suche nach <strong>IPTV Erfahrungen</strong> oder einem{" "}
            <strong>IPTV kostenlos Test</strong> zählt im Alltag vor allem die Frage: Wie flüssig
            laufen Bild und Ton am Fernseher, wenn alle Familienmitglieder online sind?
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-cyanbeam-400/20 bg-obsidian-900 shadow-card">
          <table className="w-full min-w-[780px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 bg-obsidian-800 text-[11px] uppercase tracking-wider text-cyanbeam-300">
                <th className="px-4 py-3.5 font-bold">Plattform</th>
                <th className="px-4 py-3.5 font-bold">Live-Latenz (Praxis)</th>
                <th className="px-4 py-3.5 font-bold">Bild &amp; 5.1-Ton</th>
                <th className="px-4 py-3.5 font-bold">Legaler Gratis-Test</th>
                <th className="px-4 py-3.5 font-bold">Test-Fazit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {TEST_METRICS.map((row) => (
                <tr key={row.provider} className="hover:bg-obsidian-800/50">
                  <td className="px-4 py-4 font-display font-bold text-white">{row.provider}</td>
                  <td className="px-4 py-4 text-cyanbeam-300">{row.latency}</td>
                  <td className="px-4 py-4 text-slate-300">{row.pictureAudio}</td>
                  <td className="px-4 py-4 text-emerald-300">{row.trialOption}</td>
                  <td className="px-4 py-4 text-slate-400">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        <div className="glass-panel rounded-2xl p-6">
          <Activity className="h-6 w-6 text-cyanbeam-400" />
          <h3 className="mt-3 font-display text-lg font-bold text-white">
            Vorsicht bei „IPTV Test 24h“ M3U-Angeboten
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-400">
            Wer in Google nach „iptv test 24h“ sucht, stößt häufig auf WhatsApp- oder
            Offshore-Reseller. Seriöse deutsche Plattformen arbeiten niemals mit 24-Stunden-M3U-Dateien,
            sondern bieten monatliche Gratis-Probemonate oder kostenlose Free-Stufen.
          </p>
        </div>

        <div className="glass-panel rounded-2xl p-6">
          <Gauge className="h-6 w-6 text-electric-400" />
          <h3 className="mt-3 font-display text-lg font-bold text-white">
            Breitbandmessung richtig durchführen
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-400">
            Testen Sie Ihre Leitung abends zur Primetime (20:00 Uhr) über die offizielle{" "}
            <em>Breitbandmessung</em> der Bundesnetzagentur. Wenn IPTV ruckelt, hilft meist das
            Umstecken auf LAN-Kabel oder 5-GHz-WLAN deutlich mehr als ein teureres TV-Paket.
          </p>
        </div>

        <div className="glass-panel rounded-2xl p-6">
          <Headphones className="h-6 w-6 text-emerald-400" />
          <h3 className="mt-3 font-display text-lg font-bold text-white">
            50fps-Bewegungsschärfe &amp; Sound
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-400">
            Deutsche Sportsender strahlen in 50 Bildern pro Sekunde aus. Achten Sie im Player oder
            auf Apple TV / Fire TV darauf, dass die Bildwiederholrate („An Framerate anpassen“)
            aktiviert ist, um Mikroruckler beim Fußball auszuschließen.
          </p>
        </div>
      </section>

      <section className="glass-panel flex flex-col justify-between gap-4 rounded-3xl p-6 sm:flex-row sm:items-center sm:p-8">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-300">
            <ShieldCheck className="h-4 w-4" />
            Jetzt kostenlos &amp; legal starten
          </div>
          <h2 className="font-display text-xl font-extrabold text-white">
            Alle dauerhaft kostenlosen Legal-Streams im Direktüberblick
          </h2>
        </div>
        <Link
          href="/iptv-kostenlos/"
          className="shrink-0 rounded-xl bg-gradient-to-r from-electric-600 to-cyanbeam-500 px-5 py-3 text-xs font-bold text-white"
        >
          Gratis-IPTV-Übersicht öffnen
        </Link>
      </section>
    </PageShell>
  );
}
