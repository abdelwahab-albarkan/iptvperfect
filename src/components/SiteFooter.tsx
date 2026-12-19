import Link from "next/link";
import { Mail, MessageCircle, Tv } from "lucide-react";
import { CONTACT_INFO } from "@/data/contact";

const FOOTER_SILOS = [
  {
    title: "IPTV Vergleich & Pläne",
    links: [
      { href: "/", label: "IPTV Deutschland 2026" },
      { href: "/iptv-anbieter/", label: "IPTV Anbieter Vergleich" },
      { href: "/iptv-kaufen/", label: "IPTV kaufen & Tarife" },
      { href: "/iptv-kaufen/#preise", label: "Abo-Pläne (3/6/12 Monate)" },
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
    title: "Rechtliches & Transparenz",
    links: [
      { href: "/impressum/", label: "Impressum (§ 5 DDG / § 18 MStV)" },
      { href: "/datenschutz/", label: "Datenschutz (DSGVO / TDDDG)" },
      { href: "/transparenz/", label: "Werbe- & Transparenzhinweis (§ 5a UWG)" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#0D1320] text-[#94A3B8]">
      <div className="mx-auto max-w-7xl px-4 pb-24 pt-14 sm:px-6 sm:pb-16 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="btn-emerald-solid flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-400/30 bg-gradient-to-br from-emerald-600 to-emerald-400 text-white">
                <Tv className="h-4.5 w-4.5 stroke-[2.4]" />
              </span>
              <span className="font-display text-lg font-extrabold text-[#F8FAFC]">
                Germany<span className="text-emerald-500 dark:text-emerald-400">Stream</span>TV
              </span>
            </Link>
            <p className="max-w-sm text-xs leading-relaxed text-[#94A3B8]">
              Deutsches Streaming- und IPTV-Portal mit transparenten 3-, 6- und 12-Monats-Plänen,
              sachlichen Anbieter-Vergleichen, Geräte-Anleitungen und direktem Support.
            </p>
            <div className="space-y-2 rounded-2xl border border-white/[0.08] bg-[#111827] p-4 text-xs">
              <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-500 dark:text-emerald-400">
                Direkter Support &amp; Kontakt
              </p>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="flex items-center gap-2 text-[#F8FAFC] transition hover:text-emerald-500"
              >
                <Mail className="h-3.5 w-3.5 text-emerald-500" />
                <span>{CONTACT_INFO.email}</span>
              </a>
              <a
                href={`https://wa.me/${CONTACT_INFO.whatsappDigits}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-mono text-[#F8FAFC] transition hover:text-[#20D9E8]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#16A34A]" />
                <span>WhatsApp: {CONTACT_INFO.whatsappDisplay}</span>
              </a>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
            {FOOTER_SILOS.map((col) => (
              <div key={col.title} className="space-y-3">
                <h2 className="font-display text-xs font-bold uppercase tracking-wider text-[#F8FAFC]">
                  {col.title}
                </h2>
                <ul className="space-y-2 text-xs">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="text-[#94A3B8] transition hover:text-[#20D9E8]"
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

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/[0.08] pt-6 text-[11px] text-[#94A3B8]/80 sm:flex-row sm:items-center">
          <p>
            © 2026 GermanyStreamTV — Deutsches IPTV- &amp; Streaming-Portal. Alle Tarifangaben ohne
            Gewähr (Stand: Dezember 2026).
          </p>
          <p>
            Hinweis gemäß § 5a Abs. 4 UWG: Eigene Angebote und Partner-Verweise sind entsprechend
            gekennzeichnet.
          </p>
        </div>
      </div>
    </footer>
  );
}
