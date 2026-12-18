import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const CUSTOM_IMAGE_GALLERY = [
  {
    src: "/images/iptv-anbieter-smart-tv-epg.jpg",
    title: "Live-TV & EPG Vergleich",
    href: "/iptv-anbieter/",
    alt: "Smart TV mit strukturierter deutscher Senderliste und EPG",
  },
  {
    src: "/images/iptv-kaufen-laptop-vergleich.jpg",
    title: "24-Monats-Kosten-Check",
    href: "/iptv-kaufen/",
    alt: "Laptop beim Tarifvergleich für legales IPTV Abo in Deutschland",
  },
  {
    src: "/images/iptv-test-live-kamera-latenz.jpg",
    title: "Live-Latenz & Praxistest",
    href: "/iptv-test/",
    alt: "Live-Sport-Kamerateam im Stadion für reale Streaming-Verzögerungsmessung",
  },
  {
    src: "/images/was-ist-iptv-live-fernsehen.jpg",
    title: "Technik & Bandbreite",
    href: "/was-ist-iptv/",
    alt: "Heimkino mit 4K-IPTV-Empfang über Glasfaser und DSL",
  },
  {
    src: "/images/iptv-legal-sicherheits-wohnzimmer.jpg",
    title: "Recht & § 97 UrhG",
    href: "/iptv-legal-illegal/",
    alt: "Legales Streaming im Wohnzimmer ohne rechtliches Risiko",
  },
  {
    src: "/images/iptv-kostenlos-mediathek-fast.jpg",
    title: "Gratis Mediathek & FAST",
    href: "/iptv-kostenlos/",
    alt: "Kostenlose TV-Streams und Mediatheken auf dem Fernseher",
  },
  {
    src: "/images/fernsehen-ohne-kabel-wohnzimmer.jpg",
    title: "Fernsehen ohne Kabel",
    href: "/fernsehen-ohne-kabel/",
    alt: "Wohnzimmer nach dem Ende des Nebenkostenprivilegs ohne Kabelanschluss",
  },
  {
    src: "/images/waipu-tv-erfahrungen-heimkino.jpg",
    title: "waipu.tv Praxistest",
    href: "/waipu-tv-erfahrungen/",
    alt: "Fußballabend im deutschen Wohnzimmer mit waipu.tv Streaming",
  },
  {
    src: "/images/magentatv-zattoo-vergleich-sport.jpg",
    title: "MagentaTV vs. Zattoo",
    href: "/magentatv-zattoo-vergleich/",
    alt: "Direktvergleich zwischen MagentaTV ohne Telekom, Zattoo und HD+ IP",
  },
  {
    src: "/images/iptv-app-player-tablet.jpg",
    title: "IPTV Apps & Smarters Pro",
    href: "/iptv-app-player/",
    alt: "Tablet mit übersichtlichem IPTV-Player-Interface",
  },
  {
    src: "/images/iptv-fire-tv-stick-mobil-app.jpg",
    title: "Fire TV Stick & Mobil-App",
    href: "/iptv-fire-tv-stick/",
    alt: "Smartphone mit Live-TV-Steuerung passend zum Fire TV Stick",
  },
  {
    src: "/images/iptv-box-fernbedienung-hardware.jpg",
    title: "IPTV Box & Android TV",
    href: "/iptv-android-tv-box/",
    alt: "Premium Android-TV-Streaming-Box mit Fernbedienung",
  },
  {
    src: "/images/bundesliga-streaming-stadion.jpg",
    title: "Bundesliga & Champions League",
    href: "/sport-streaming-bundesliga/",
    alt: "Flutlichtspiel im deutschen Bundesligastadion",
  },
  {
    src: "/images/sport-streaming-basketball-dyn.jpg",
    title: "Basketball & Handball (Dyn)",
    href: "/sport-streaming-bundesliga/",
    alt: "Basketball-Bundesliga Action übertragen über Dyn Sport",
  },
  {
    src: "/images/sport-streaming-tennis-live.jpg",
    title: "Live-Tennis & Eurosport",
    href: "/sport-streaming-bundesliga/",
    alt: "Tennis-Flutlichtmatch live per legalem Sport-Streaming",
  },
];

export function VisualGallerySection() {
  return (
    <section className="space-y-6">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyanbeam-400">
            Alle 15 Schwerpunkte im Bildüberblick
          </p>
          <h2 className="mt-1 font-display text-2xl font-extrabold text-white sm:text-3xl">
            Komplette IPTV-Themenwelt für Deutschland
          </h2>
        </div>
        <span className="text-xs text-slate-400">
          Klicken Sie direkt auf einen Bereich für den Detail-Ratgeber
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {CUSTOM_IMAGE_GALLERY.map((card) => (
          <Link
            key={card.title}
            href={card.href}
            className="glass-panel glass-panel-hover group relative overflow-hidden rounded-2xl"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <Image
                src={card.src}
                alt={card.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                className="object-cover transition duration-300 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/35 to-transparent" />
              <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2">
                <span className="font-display text-xs font-bold text-white group-hover:text-cyanbeam-300">
                  {card.title}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-cyanbeam-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
