import Link from "next/link";
import { Mail, MessageCircle, ShieldCheck, Tv } from "lucide-react";
import { CONTACT_INFO } from "@/data/contact";

const FOOTER_SILOS = [
  {
    title: "IPTV Vergleich & Tarife",
    links: [
      { href: "/", label: "IPTV Deutschland 2026" },
      { href: "/iptv-anbieter/", label: "IPTV Anbieter Vergleich" },
      { href: "/iptv-kaufen/", label: "Legales IPTV kaufen" },
      { href: "/iptv-kaufen/#preise", label: "Abo-Pläne & Preise (3/6/12 Monate)" },
      { href: "/iptv-test/", label: "IPTV Test & Latenz" },
      { href: "/waipu-tv-erfahrungen/", label: "waipu.tv Erfahrungen" },
      { href: "/magentatv-zattoo-vergleich/", label: "MagentaTV ohne Telekom" },
    ],
  },
  {
    title: "Geräte, Apps & Technik",
    links: [
      { href: "/iptv-app-player/", label: "IPTV Apps & Smarters Pro" },
      { href: "/iptv-fire-tv-stick/", label: "IPTV auf Fire TV Stick" },
      { href: "/iptv-samsung-smart-tv/", label: "Smart IPTV & Samsung TV" },
      { href: "/iptv-android-tv-box/", label: "IPTV Box & Android TV" },
      { href: "/was-ist-iptv/", label: "Was ist IPTV & Bandbreite?" },
    ],
  },
  {
    title: "Kabel-Wechsel, Recht & Sport",
    links: [
      { href: "/fernsehen-ohne-kabel/", label: "Fernsehen ohne Kabel" },
      { href: "/iptv-kostenlos/", label: "IPTV kostenlos & FAST-TV" },
      { href: "/iptv-legal-illegal/", label: "Illegales IPTV & § 97 UrhG" },
      { href: "/sport-streaming-bundesliga/", label: "Bundesliga & Sport Streaming" },
    ],
  },
  {
    title: "Pflichtangaben & Transparenz",
    links: [
      { href: "/impressum/", label: "Impressum (§ 5 DDG / § 18 MStV)" },
      { href: "/datenschutz/", label: "Datenschutz (DSGVO / TDDDG)" },
      { href: "/transparenz/", label: "Werbe- & Affiliate-Hinweis (§ 5a UWG)" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-cyanbeam-400/15 bg-obsidian-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyanbeam-400/40 bg-gradient-to-br from-electric-600 to-cyanbeam-500 text-obsidian-950">
                <Tv className="h-4.5 w-4.5 stroke-[2.4]" />
              </span>
              <span className="font-display text-lg font-extrabold text-white">
                TVKlar<span className="text-cyanbeam-400">.de</span>
              </span>
            </Link>
            <p className="max-w-sm text-xs leading-relaxed text-slate-400">
              Unabhängiges deutsches Verbraucherportal rund um legales IPTV, Internet-Fernsehen ohne
              Kabelanschluss, transparente 24-Monats-Kosten und moderne Streaming-Hardware (DE-Markt 2026).
            </p>
            <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3 py-2 text-[11px] font-medium text-emerald-300">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              <span>Ausschließlich geprüfte Angebote · Schneller Support</span>
            </div>
            <div className="space-y-1.5 pt-1 text-xs">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="flex items-center gap-2 text-slate-300 transition hover:text-cyanbeam-300"
              >
                <Mail className="h-3.5 w-3.5 text-cyanbeam-400" />
                <span>{CONTACT_INFO.email}</span>
              </a>
              <a
                href={`https://wa.me/${CONTACT_INFO.whatsappDigits}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-mono text-emerald-300 transition hover:text-white"
              >
                <MessageCircle className="h-3.5 w-3.5 text-emerald-400" />
                <span>WhatsApp: {CONTACT_INFO.whatsappDisplay}</span>
              </a>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
            {FOOTER_SILOS.map((col) => (
              <div key={col.title} className="space-y-3">
                <h2 className="font-display text-xs font-bold uppercase tracking-wider text-cyanbeam-400">
                  {col.title}
                </h2>
                <ul className="space-y-2 text-xs">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="text-slate-400 transition hover:text-cyanbeam-300"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-[11px] text-slate-500 sm:flex-row sm:items-center">
          <p>
            © 2026 TVKlar.de — Redaktionelles Vergleichsportal für Deutschland. Alle Tarifangaben
            ohne Gewähr (Stand: Dezember 2026).
          </p>
          <p>
            Hinweis gemäß § 5a Abs. 4 UWG: Partner-Verweise werden als solche gekennzeichnet (*).
          </p>
        </div>
      </div>
    </footer>
  );
}
