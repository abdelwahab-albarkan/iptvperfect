import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Box,
  CheckCircle2,
  Cpu,
  Laptop,
  MessageCircle,
  MonitorPlay,
  Scale,
  ShieldCheck,
  SignalHigh,
  Smartphone,
  Tv,
  Users,
  Wifi,
} from "lucide-react";
import { buildPageMetadata, getSeoPage, SEO_PAGES_15 } from "@/data/seo-architecture";
import { CONTACT_INFO } from "@/data/contact";
import { PageShell } from "@/components/PageShell";
import { TcoCalculatorClient } from "@/components/TcoCalculatorClient";
import { ProviderMatrixClient } from "@/components/ProviderMatrixClient";
import { VisualGallerySection } from "@/components/VisualGallerySection";
import { PricingPlans } from "@/components/PricingPlans";
import { TmdbCatalogClient } from "@/components/TmdbCatalogClient";

const PAGE = getSeoPage("/");
export const metadata = buildPageMetadata(PAGE);

const SERVICE_BENEFITS = [
  {
    icon: Users,
    badge: "1 bis 4 Accounts",
    title: "Flexible Laufzeiten & Account-Stufen",
    text: "Wählen Sie klar strukturierte 3-, 6- oder 12-Monats-Pläne für 1 bis 4 Accounts mit transparenten USD-Preisen von $39.99 bis $179.99.",
    href: "#preise",
  },
  {
    icon: Tv,
    badge: "Multi-Device",
    title: "Einrichtung auf TV, Stick, Box & Handy",
    text: "Praxisnahe deutsche Anleitungen für Samsung Tizen, LG webOS, Amazon Fire TV Stick (inkl. Vega OS 2026), Android TV Boxen und Smartphones.",
    href: "/iptv-app-player/",
  },
  {
    icon: Scale,
    badge: "DE-Markt & Recht",
    title: "Sachlicher Vergleich & Rechts-Orientierung",
    text: "Echte 24-Monats-Rechnungen für den deutschen Markt (waipu.tv, MagentaTV, Zattoo, HD+) sowie objektive Aufklärung zu § 97 UrhG und § 312k BGB.",
    href: "/iptv-legal-illegal/",
  },
  {
    icon: MessageCircle,
    badge: "Direkt-Support",
    title: "Persönliche Hilfe per WhatsApp & E-Mail",
    text: "Direkte Erreichbarkeit über WhatsApp (+212 625-218443) und E-Mail (support@streamb4.com) bei Fragen zu Plänen, Geräten oder einem Free Test.",
    href: "#whatsapp-bestellung",
  },
];

const ENTERTAINMENT_CATEGORIES = [
  {
    title: "Live-TV & Sender-Übersicht",
    subtitle: "Offenes Internet-Fernsehen statt Kabeldose",
    description:
      "Vergleich deutscher Live-TV-Anbieter, EPG-Komfort, Cloud-Aufnahme und parallele Nutzung im Heimnetzwerk.",
    image: "/images/iptv-anbieter-smart-tv-epg.jpg",
    alt: "Smart TV Oberfläche mit strukturierter deutscher Live-TV- und EPG-Ansicht",
    href: "/iptv-anbieter/",
  },
  {
    title: "Bundesliga & Live-Sport",
    subtitle: "Rechte-Matrix 2026/27 & Latenz-Check",
    description:
      "Übersicht zu Bundesliga, Champions League, DFB-Pokal, 3. Liga, Handball und Basketball inklusive Live-Verzögerungs-Tipps.",
    image: "/images/bundesliga-streaming-stadion.jpg",
    alt: "Flutlichtspiel im deutschen Fußballstadion für Live-Sport-Streaming",
    href: "/sport-streaming-bundesliga/",
  },
  {
    title: "Mediatheken & Kostenloses TV",
    subtitle: "ARD, ZDF, Joyn Free & FAST Channels",
    description:
      "Welche kostenlosen Streaming-Angebote in Deutschland ohne Vertrag funktionieren und wo ihre Grenzen liegen.",
    image: "/images/iptv-kostenlos-mediathek-fast.jpg",
    alt: "Smart TV mit kostenlosen Mediatheken, Filmen und werbefinanzierten FAST-Kanälen",
    href: "/iptv-kostenlos/",
  },
  {
    title: "Heimkino, Bandbreite & 4K-Technik",
    subtitle: "10 bis 100 Mbit/s sauber dimensionieren",
    description:
      "Technische Voraussetzungen für flüssige 50fps-Sportübertragungen, 4K-Streams und stabile WLAN-/LAN-Verbindungen.",
    image: "/images/was-ist-iptv-live-fernsehen.jpg",
    alt: "Modernes Wohnzimmer mit 4K-Fernseher beim stabilen Internet-Fernsehen",
    href: "/was-ist-iptv/",
  },
];

const DEVICE_COMPATIBILITY = [
  {
    icon: Tv,
    name: "Smart TV (Samsung & LG)",
    detail: "Samsung Tizen, LG webOS, Panasonic & Hisense VIDAA",
    href: "/iptv-samsung-smart-tv/",
  },
  {
    icon: MonitorPlay,
    name: "Amazon Fire TV Stick",
    detail: "Fire OS 8 & Amazon Vega OS (2026 Kompatibilitäts-Check)",
    href: "/iptv-fire-tv-stick/",
  },
  {
    icon: Box,
    name: "Android TV & IPTV Box",
    detail: "Google TV Streamer, waipu.tv Box, MagentaTV One & mehr",
    href: "/iptv-android-tv-box/",
  },
  {
    icon: Smartphone,
    name: "Smartphone (iOS & Android)",
    detail: "Offizielle Apps & Player für unterwegs und im WLAN",
    href: "/iptv-app-player/",
  },
  {
    icon: Cpu,
    name: "IPTV Apps & Player",
    detail: "IPTV Smarters Pro, TiviMate, IBO Player & native Apps",
    href: "/iptv-app-player/",
  },
  {
    icon: Laptop,
    name: "PC, Laptop & Tablet",
    detail: "Browser-Streaming, Web-Player & Zweitgerät ohne Kabeldose",
    href: "/fernsehen-ohne-kabel/",
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Plan oder Free Test auswählen",
    text: "Wählen Sie zwischen einem unverbindlichen Free Test oder einem 3-, 6- bzw. 12-Monats-Plan für 1 bis 4 Accounts.",
  },
  {
    step: "02",
    title: "Gerät & Kontakt per WhatsApp senden",
    text: "Tragen Sie Ihre Nummer, E-Mail und Ihr gewünschtes Gerät (TV, Stick, Box oder Handy) ein — die WhatsApp-Nachricht wird automatisch erstellt.",
  },
  {
    step: "03",
    title: "Auf Ihrem Wunschgerät einrichten",
    text: "Folgen Sie unseren deutschsprachigen Schritt-für-Schritt-Anleitungen für Smart TV, Fire TV Stick, Android TV oder Smartphone.",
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
      primaryCtaHref="#preise"
      primaryCtaLabel="Abo-Pläne ansehen"
      secondaryCtaHref="/iptv-anbieter/"
      secondaryCtaLabel="Anbieter vergleichen"
    >
      {/* 1. Verified Service & Portal Benefits */}
      <section className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-600 dark:text-emerald-400">
            GermanyStreamTV · Vorteile auf einen Blick
          </p>
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-3xl">
            Klare Pläne, transparente Vergleiche und direkte Einrichtungshilfe
          </h2>
          <p className="text-sm leading-relaxed text-[#94A3B8]">
            Keine versteckten Klauseln und keine leeren Versprechen: Vergleichen Sie den deutschen
            Streaming-Markt sachlich oder wählen Sie direkt Ihren passenden Plan für 1 bis 4
            Accounts.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {SERVICE_BENEFITS.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#111827] p-5 transition hover:-translate-y-0.5 hover:border-emerald-500/45 hover:shadow-blueglow"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-[#172033] text-emerald-600 dark:text-emerald-400">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <span className="rounded-lg border border-white/[0.08] bg-[#0D1320] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#94A3B8]">
                    {item.badge}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-base font-bold text-[#F8FAFC] group-hover:text-emerald-600 dark:text-emerald-400">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">{item.text}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400 group-hover:text-emerald-600 dark:text-emerald-400">
                Mehr erfahren <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 2. Dynamic TMDB Entertainment Catalog (DE Live Feed) */}
      <TmdbCatalogClient />

      {/* 3. Entertainment Categories */}
      <section className="space-y-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-600 dark:text-emerald-400">
              Entertainment &amp; Themenwelten
            </p>
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-3xl">
              Alle Bereiche rund um Fernsehen über das Internet
            </h2>
          </div>
          <Link
            href="/iptv-anbieter/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
          >
            Zum Anbieter-Vergleich <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {ENTERTAINMENT_CATEGORIES.map((cat) => (
            <Link
              key={cat.title}
              href={cat.href}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111827] transition hover:-translate-y-0.5 hover:border-emerald-500/45"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={cat.image}
                  alt={cat.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition duration-300 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111827] via-transparent to-transparent" />
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">{cat.subtitle}</p>
                  <h3 className="mt-1 font-display text-base font-bold text-[#F8FAFC] group-hover:text-emerald-600 dark:text-emerald-400">
                    {cat.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">{cat.description}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  Bereich öffnen <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Device Compatibility Section */}
      <section className="rounded-3xl border border-white/[0.08] bg-[#0D1320] p-6 sm:p-8">
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div className="max-w-2xl space-y-1.5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-600 dark:text-emerald-400">
              Geräte-Kompatibilität
            </p>
            <h2 className="font-display text-2xl font-extrabold text-[#F8FAFC] sm:text-3xl">
              Unterstützte Geräte &amp; Einrichtungs-Guides für Deutschland
            </h2>
          </div>
          <Link
            href="/iptv-app-player/"
            className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
          >
            Alle Apps &amp; Player ansehen →
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DEVICE_COMPATIBILITY.map((dev) => (
            <Link
              key={dev.name}
              href={dev.href}
              className="group flex items-start gap-3.5 rounded-2xl border border-white/[0.08] bg-[#111827] p-4 transition hover:border-emerald-500/45 hover:bg-[#172033]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-[#080B12] text-emerald-600 dark:text-emerald-400 group-hover:text-emerald-600 dark:text-emerald-400">
                <dev.icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-sm font-bold text-[#F8FAFC] group-hover:text-emerald-600 dark:text-emerald-400">
                  {dev.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">{dev.detail}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Subscription Plan Preview (3 / 6 / 12 Months · 1-4 Accounts · Inline WhatsApp Form) */}
      <PricingPlans pageSlug="/" />

      {/* 5. How It Works (3 Steps) */}
      <section id="so-funktionierts" className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-600 dark:text-emerald-400">
            So funktioniert’s
          </p>
          <h2 className="font-display text-2xl font-extrabold text-[#F8FAFC] sm:text-3xl">
            In 3 klaren Schritten zur passenden Streaming-Lösung
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {HOW_IT_WORKS_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-white/[0.08] bg-[#111827] p-6"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 font-mono text-xs font-extrabold text-emerald-600 dark:text-emerald-400 ring-1 ring-emerald-500/35">
                {item.step}
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-[#F8FAFC]">{item.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. German Market Provider Matrix & 24-Month TCO Calculator (Preserved Functionality) */}
      <section className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-600 dark:text-emerald-400">
            IPTV Vergleich Deutschland 2026
          </p>
          <h2 className="font-display text-2xl font-extrabold text-[#F8FAFC] sm:text-3xl">
            Marktüberblick: Deutsche TV-Streaming-Dienste im Vergleich
          </h2>
          <p className="text-sm text-[#94A3B8]">
            Filtern Sie zwischen monatlich kündbaren OTT-Diensten, 24-Monats-Bundles und kostenlosen
            Free-TV-Plattformen im deutschen Markt.
          </p>
        </div>

        <ProviderMatrixClient />
      </section>

      <section id="tco-rechner">
        <TcoCalculatorClient />
      </section>

      {/* 7. Visual Gallery across all 15 German SEO topics */}
      <VisualGallerySection />

      {/* 8. Genuine Trust, Support & Technical Specs */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-white/[0.08] bg-[#111827] p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            <ShieldCheck className="h-4 w-4 text-[#16A34A]" />
            Transparenz &amp; Direkter Support
          </div>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-[#F8FAFC]">
            Echte Erreichbarkeit statt anonymer Kontaktformulare
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
            Wir verzichten bewusst auf künstliche Bewertungssterne oder Zeitdruck-Banner. Bei
            Fragen zu Tarifen, Geräten oder einem Free Test erreichen Sie unser Support-Team direkt
            per WhatsApp oder E-Mail.
          </p>
          <ul className="mt-5 space-y-2.5 text-xs text-[#F8FAFC]">
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#16A34A]" />
              <span>
                E-Mail-Support:{" "}
                <a href={`mailto:${CONTACT_INFO.email}`} className="text-emerald-600 dark:text-emerald-400 underline">
                  {CONTACT_INFO.email}
                </a>
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#16A34A]" />
              <span>
                WhatsApp-Kontakt:{" "}
                <a
                  href={`https://wa.me/${CONTACT_INFO.whatsappDigits}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-emerald-600 dark:text-emerald-400 underline"
                >
                  {CONTACT_INFO.whatsappDisplay}
                </a>
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#16A34A]" />
              <span>
                Klare Pflichtseiten:{" "}
                <Link href="/impressum/" className="text-[#94A3B8] underline hover:text-white">
                  Impressum
                </Link>
                ,{" "}
                <Link href="/datenschutz/" className="text-[#94A3B8] underline hover:text-white">
                  Datenschutz
                </Link>{" "}
                &amp;{" "}
                <Link href="/transparenz/" className="text-[#94A3B8] underline hover:text-white">
                  Transparenz (§ 5a UWG)
                </Link>
              </span>
            </li>
          </ul>
        </div>

        <div className="rounded-3xl border border-white/[0.08] bg-[#111827] p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            <Wifi className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            Bandbreite &amp; Live-Sport Orientierung
          </div>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-[#F8FAFC]">
            Empfohlene Internetgeschwindigkeit für stabiles Streaming
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/[0.08] bg-[#0D1320] p-3.5">
              <p className="font-mono text-lg font-extrabold text-emerald-600 dark:text-emerald-400">10 Mbit/s</p>
              <p className="mt-1 text-xs font-semibold text-[#F8FAFC]">Full HD (1080p50)</p>
              <p className="mt-1 text-[11px] text-[#94A3B8]">Pro Live-Stream</p>
            </div>
            <div className="rounded-2xl border border-white/[0.08] bg-[#0D1320] p-3.5">
              <p className="font-mono text-lg font-extrabold text-emerald-600 dark:text-emerald-400">25 Mbit/s</p>
              <p className="mt-1 text-xs font-semibold text-[#F8FAFC]">4K UHD / HDR</p>
              <p className="mt-1 text-[11px] text-[#94A3B8]">Pro 4K-Endgerät</p>
            </div>
            <div className="rounded-2xl border border-white/[0.08] bg-[#0D1320] p-3.5">
              <p className="font-mono text-lg font-extrabold text-[#16A34A]">100 Mbit/s</p>
              <p className="mt-1 text-xs font-semibold text-[#F8FAFC]">Familienhaushalt</p>
              <p className="mt-1 text-[11px] text-[#94A3B8]">Parallele Streams</p>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-[#94A3B8]">
            <SignalHigh className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <span>
              <Link href="/sport-streaming-bundesliga/" className="text-emerald-600 dark:text-emerald-400 underline">
                Bundesliga &amp; Sport Rechte-Finder
              </Link>{" "}
              ·{" "}
              <Link href="/iptv-test/" className="text-emerald-600 dark:text-emerald-400 underline">
                Live-Latenz-Vergleich
              </Link>
            </span>
          </div>
        </div>
      </section>

      {/* 9. Complete 15-Page Thematic Directory Hub */}
      <section className="space-y-6">
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-600 dark:text-emerald-400">
            Alle 15 Schwerpunkte im Überblick
          </p>
          <h2 className="font-display text-2xl font-extrabold text-[#F8FAFC] sm:text-3xl">
            Interne Themen-Architektur von GermanyStreamTV
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {clusterGroups.map((group) => (
            <div
              key={group.name}
              className="rounded-2xl border border-white/[0.08] bg-[#111827] p-6"
            >
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                {group.name}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {group.items.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={item.slug}
                      className="flex items-center justify-between gap-2 rounded-xl border border-white/[0.06] bg-[#0D1320] px-3.5 py-2.5 text-xs font-semibold text-[#F8FAFC] transition hover:border-emerald-500/45 hover:text-emerald-600 dark:text-emerald-400"
                    >
                      <span>{item.breadcrumbLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#94A3B8]" />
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
