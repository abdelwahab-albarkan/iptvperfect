import Link from "next/link";
import {
  ArrowRight,
  Cpu,
  Scale,
  SignalHigh,
  Sparkles,
  Trophy,
  Tv,
  Wifi,
} from "lucide-react";
import { buildPageMetadata, getSeoPage, SEO_PAGES_15 } from "@/data/seo-architecture";
import { PageShell } from "@/components/PageShell";
import { TcoCalculatorClient } from "@/components/TcoCalculatorClient";
import { ProviderMatrixClient } from "@/components/ProviderMatrixClient";
import { VisualGallerySection } from "@/components/VisualGallerySection";
import { PricingPlans } from "@/components/PricingPlans";

const PAGE = getSeoPage("/");
export const metadata = buildPageMetadata(PAGE);

const MARKET_PILLARS = [
  {
    icon: Tv,
    stat: "> 50 % Streaming",
    title: "Internet-TV überholt Kabel & Satellit",
    text: "Laut VAUNET-Prognose (Okt. 2026) überschreiten Streaming-Erlöse in Deutschland erstmals die Hälfte des Bewegtbildmarktes (€ 8,6 Mrd.); Internet-TV liegt vor Kabel (23 %) und Satellit (22 %).",
    href: "/fernsehen-ohne-kabel/",
  },
  {
    icon: Sparkles,
    stat: "18,50 € / Monat",
    title: "Steigendes Preisbewusstsein & Abo-Hopping",
    text: "Gemäß Bitkom (2026) streamen 89 % der Deutschen ab 16 Jahren Videoinhalte; Zahlende geben Ø 18,50 € im Monat aus, während 59 % Werbe-Aufpreise kritisieren und 17 % gezielt Abo-Hopping nutzen.",
    href: "/iptv-kaufen/",
  },
  {
    icon: Scale,
    stat: "§ 97 UrhG Schutz",
    title: "Klare Trennung zu illegalen M3U-Resellern",
    text: "Suchanfragen rund um IPTV kaufen und IPTV Deutschland zeigen im Netz oft fragwürdige Offshore-Shops. Wir trennen strikt in lizenzierte Anbieter mit deutschem Impressum und erklären Haftungsrisiken.",
    href: "/iptv-legal-illegal/",
  },
  {
    icon: Cpu,
    stat: "2026 Hardware-Wende",
    title: "Vega OS, Tizen, webOS & 10er-Tastatur",
    text: "Von Amazons neuem Vega OS ohne APK-Sideloading bis zur MagentaTV One oder HD+ IP App direkt auf Samsung- und Panasonic-TVs ab 2021 — jedes Gerät braucht den passenden Empfangsweg.",
    href: "/iptv-fire-tv-stick/",
  },
];

export default function HomePage() {
  const clusterGroups = [
    {
      name: "Anbieter, Tarife & Sparpotenzial",
      items: SEO_PAGES_15.filter((p) => p.category === "Anbieter & Tarife"),
    },
    {
      name: "Geräte, Smart TV & IPTV Apps",
      items: SEO_PAGES_15.filter((p) => p.category === "Geräte & Apps"),
    },
    {
      name: "Grundlagen, Kabel-Ausstieg, Recht & Sport",
      items: SEO_PAGES_15.filter(
        (p) => p.category === "Grundlagen & Recht" || p.category === "Sport & Kabel-Wechsel"
      ),
    },
  ];

  return (
    <PageShell
      page={PAGE}
      primaryCtaHref="#tco-rechner"
      primaryCtaLabel="24-Monats-Kosten berechnen"
      secondaryCtaHref="/iptv-anbieter/"
      secondaryCtaLabel="Anbieter vergleichen"
    >
      {/* 4 Marktsignale Deutschland 2026 */}
      <section className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyanbeam-400">
            Marktanalyse Deutschland 2026
          </p>
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
            Warum sich der IPTV Vergleich in Deutschland 2026 grundlegend verändert hat
          </h2>
          <p className="text-sm leading-relaxed text-slate-300">
            Seit dem Ende des Kabel-Nebenkostenprivilegs stehen über zwölf Millionen Mietparteien
            vor der freien Wahl. Gleichzeitig sorgen verschachtelte Sportrechte und neue Streaming-Betriebssysteme
            für Verwirrung. Unsere vier Säulen bringen Transparenz.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {MARKET_PILLARS.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="glass-panel glass-panel-hover group flex flex-col justify-between rounded-2xl p-5"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyanbeam-400/30 bg-electric-600/20 text-cyanbeam-300">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs font-bold text-cyanbeam-300">
                    {item.stat}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-base font-bold text-white group-hover:text-cyanbeam-300">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">{item.text}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-electric-400 group-hover:text-cyanbeam-300">
                Zum Ratgeber <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Interactive Provider Comparison Table */}
      <section className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyanbeam-400">
            IPTV Vergleich Deutschland
          </p>
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
            Legale IPTV-Anbieter &amp; TV-Streaming-Tarife im Direktüberblick
          </h2>
          <p className="text-sm text-slate-300">
            Filtern Sie zwischen monatlich kündbaren OTT-Diensten, 24-Monats-Bundles inklusive
            Netflix/Disney+ und dauerhaft kostenlosen Free-TV-Plattformen.
          </p>
        </div>

        <ProviderMatrixClient />
      </section>

      {/* Eigene Abo-Pläne: 3 / 6 / 12 Monate, 1-4 Accounts */}
      <PricingPlans pageSlug="/" />

      {/* Interactive 24-Month TCO Calculator */}
      <section id="tco-rechner">
        <TcoCalculatorClient />
      </section>

      {/* Visual Gallery showcasing all prepared images across the 15 topics */}
      <VisualGallerySection />

      {/* 3 Thematic Feature Strips: Sport, Technik/Bandbreite, 15-Seiten-Architektur */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="glass-panel rounded-3xl p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyanbeam-400">
            <Trophy className="h-4 w-4" />
            Live-Sport Rechte-Kompass
          </div>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-white">
            Bundesliga, Champions League, 3. Liga &amp; Dyn sauber kombinieren
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Volle Live-Abdeckung für Bundesliga und Königsklasse erfordert heute eine gezielte
            Kombination aus WOW Live-Sport, DAZN und Prime Video (oft 70–80 €/Monat ohne Rabatt).
            Handball und Basketball bündelt Dyn ab 14,50 €, während MagentaSport 3. Liga und DEL überträgt.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/sport-streaming-bundesliga/"
              className="inline-flex items-center gap-1.5 rounded-xl bg-electric-600/25 px-4 py-2.5 text-xs font-bold text-cyanbeam-300 ring-1 ring-cyanbeam-400/40 hover:bg-electric-600/40"
            >
              Zum Sport-Rechte-Finder <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/iptv-test/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-4 py-2.5 text-xs font-semibold text-slate-300 hover:text-white"
            >
              Latenzwerte bei Fußball prüfen
            </Link>
          </div>
        </div>

        <div className="glass-panel rounded-3xl p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyanbeam-400">
            <Wifi className="h-4 w-4" />
            Bandbreite &amp; Technik-Check
          </div>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-white">
            Wie viel Mbit/s benötigt Fernsehen über das Internet?
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-obsidian-950/80 p-3.5">
              <p className="font-mono text-lg font-extrabold text-cyanbeam-300">10 Mbit/s</p>
              <p className="mt-1 text-xs font-semibold text-white">Full HD (1080p50)</p>
              <p className="mt-1 text-[11px] text-slate-400">Stabil für 1 TV-Stream</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-obsidian-950/80 p-3.5">
              <p className="font-mono text-lg font-extrabold text-electric-400">25 Mbit/s</p>
              <p className="mt-1 text-xs font-semibold text-white">4K UHD / HDR</p>
              <p className="mt-1 text-[11px] text-slate-400">Pro 4K-Endgerät</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-obsidian-950/80 p-3.5">
              <p className="font-mono text-lg font-extrabold text-emerald-400">100 Mbit/s</p>
              <p className="mt-1 text-xs font-semibold text-white">Mehrpersonen-Haushalt</p>
              <p className="mt-1 text-[11px] text-slate-400">2x 4K + Gaming/Work</p>
            </div>
          </div>
          <div className="mt-5 flex items-center gap-3 text-xs text-slate-400">
            <SignalHigh className="h-4 w-4 shrink-0 text-cyanbeam-400" />
            <span>
              Unterwegs verbraucht HD-Streaming etwa 3,4 bis 3,7 GB pro Stunde.{" "}
              <Link href="/was-ist-iptv/" className="text-cyanbeam-300 underline">
                Mehr im Grundlagen-Guide
              </Link>
              .
            </span>
          </div>
        </div>
      </section>

      {/* Complete 15-Page Directory Hub */}
      <section className="space-y-6">
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyanbeam-400">
            Alle 15 Schwerpunkte im Überblick
          </p>
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
            Thematische Navigation durch das deutsche IPTV-Portal
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {clusterGroups.map((group) => (
            <div key={group.name} className="glass-panel rounded-2xl p-6">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-cyanbeam-300">
                {group.name}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {group.items.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={item.slug}
                      className="flex items-center justify-between gap-2 rounded-xl border border-white/5 bg-obsidian-950/60 px-3.5 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-cyanbeam-400/40 hover:text-cyanbeam-300"
                    >
                      <span>{item.breadcrumbLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
