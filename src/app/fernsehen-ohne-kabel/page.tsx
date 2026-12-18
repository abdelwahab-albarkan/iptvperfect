import Link from "next/link";
import { AlertTriangle, CheckCircle2, Home, Wifi } from "lucide-react";
import { buildPageMetadata, getSeoPage } from "@/data/seo-architecture";
import { PageShell } from "@/components/PageShell";

const PAGE = getSeoPage("/fernsehen-ohne-kabel/");
export const metadata = buildPageMetadata(PAGE);

const CABLE_ALTERNATIVES = [
  {
    title: "Für Sparfüchse & Zapper: HD+ IP (6,99 €/Mon.)",
    detail:
      "100+ HD-Sender über das Internet. Läuft direkt auf Samsung/Panasonic TVs (ab 2021) oder per HD+ Stick (69 € inkl. 3 Testmonate) mit klassischer Zahlentastatur.",
  },
  {
    title: "Für Familien & Pay-TV-Fans: waipu.tv Perfect Plus (14,99 €/Mon.)",
    detail:
      "Über 300 Sender, 70+ Pay-TV-Programme und bis zu 4 parallele Streams im gesamten WLAN — ideal für Wohn-, Schlaf- und Kinderzimmer ohne neue Kabel.",
  },
  {
    title: "Für Sparer & Minimalisten: ARD/ZDF + Joyn Free (0,00 €)",
    detail:
      "Über 70 Sender inklusive ProSieben/Sat.1-Gruppe in SD komplett kostenlos im Smart TV, Fire TV oder Browser — ganz ohne Kabelgrundgebühr.",
  },
];

export default function FernsehenOhneKabelPage() {
  return (
    <PageShell
      page={PAGE}
      primaryCtaHref="#kabel-ersatz"
      primaryCtaLabel="Beste Kabel-Alternativen ansehen"
      secondaryCtaHref="/iptv-anbieter/"
      secondaryCtaLabel="Alle Tarife vergleichen"
    >
      <section className="glass-panel rounded-3xl p-6 sm:p-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-wider text-cyanbeam-400">
              Ende des Nebenkostenprivilegs (TKMoG)
            </p>
            <h2 className="font-display text-2xl font-extrabold text-white">
              Warum Millionen Haushalte den Kabelanschluss durch WLAN-IPTV ersetzen
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              Seit Vermieter die Kabel-TV-Gebühr nicht mehr über die Nebenkostenabrechnung
              umlegen dürfen, ist Internet-Fernsehen in Deutschland erstmals an Kabel (23 %) und
              Satellit (22 %) vorbeigezogen. Statt einen teuren Einzelvertrag pro Kabeldose
              abzuschließen, versorgt ein einziges Streaming-Abo alle Fernseher per WLAN.
            </p>
          </div>

          <div className="rounded-2xl border border-amber-500/35 bg-amber-500/10 p-5 text-xs leading-relaxed lg:col-span-5">
            <div className="flex items-center gap-2 font-display text-sm font-bold text-amber-300">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              Verbraucherzentrale warnt vor Haustür-Tricks
            </div>
            <p className="mt-2 text-slate-200">
              Auch 2026 stehen noch unangekündigte „Medienberater“ an Wohnungstüren und behaupten,
              ohne einen neuen Kabelvertrag werde der Fernseher oder gar das Internet komplett
              abgeschaltet. Das stimmt nicht: Sie haben freie Wahl — und Ihr DSL-/Glasfaser-Internet
              läuft völlig unabhängig vom Kabelanschluss weiter.
            </p>
          </div>
        </div>
      </section>

      <section id="kabel-ersatz" className="space-y-6">
        <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
          Beste Kabelfernsehen-Alternativen 2026 im Überblick
        </h2>
        <div className="grid gap-5 md:grid-cols-3">
          {CABLE_ALTERNATIVES.map((alt) => (
            <div key={alt.title} className="glass-panel rounded-2xl p-6">
              <CheckCircle2 className="h-5 w-5 text-cyanbeam-400" />
              <h3 className="mt-3 font-display text-base font-bold text-white">{alt.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">{alt.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="glass-panel rounded-3xl p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyanbeam-400">
            <Wifi className="h-4 w-4" />
            Zweitfernseher &amp; Schlafzimmer ohne Dose
          </div>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-white">
            Fernsehen über WLAN in jedem Raum nachrüsten
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            In Altbau-Wohnungen oder Dachgeschossen fehlt häufig eine Antennendose. Mit einem
            kompakten Streaming-Stick (Fire TV Stick, waipu.tv 4K Stick oder HD+ IP Stick) am
            HDMI-Port empfängt auch ein älteres Zweitgerät sofort über 100 bis 300 Live-TV-Sender
            drahtlos über Ihre bestehende FRITZ!Box.
          </p>
          <div className="mt-5">
            <Link
              href="/iptv-fire-tv-stick/"
              className="text-xs font-bold text-cyanbeam-300 underline hover:text-white"
            >
              Zur Schritt-für-Schritt-Anleitung für TV-Sticks →
            </Link>
          </div>
        </div>

        <div className="glass-panel rounded-3xl p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyanbeam-400">
            <Home className="h-4 w-4" />
            Vertrag kündigen
          </div>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-white">
            Vodafone oder PYUR Kabel-TV richtig kündigen
          </h2>
          <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-slate-300">
            <li>• Kundennummer und Vertragskonto aus der letzten Abrechnung bereithalten.</li>
            <li>• Bei Verträgen außerhalb der Erstlaufzeit gilt monatliche Kündigungsfrist (1 Monat).</li>
            <li>• Kündigung direkt über den gesetzlichen Online-Kündigungsbutton (§ 312k BGB) einreichen.</li>
            <li>• Eventuell gemietete CI+-Module oder Receiver fristgerecht per Paketbeleg zurücksenden.</li>
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
