import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/data/seo-architecture";
import { CONTACT_INFO } from "@/data/contact";

export const metadata: Metadata = {
  title: "Impressum (§ 5 DDG & § 18 Abs. 2 MStV) | GermanyStreamTV",
  description: "Gesetzliche Anbieterkennzeichnung und redaktionelle Verantwortung gemäß § 5 DDG und § 18 Abs. 2 MStV.",
  alternates: { canonical: `${SITE_CONFIG.siteUrl}/impressum/` },
  robots: { index: false, follow: true },
};

export default function ImpressumPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="glass-panel rounded-3xl p-6 sm:p-10 space-y-6">
        <span className="inline-block rounded-full border border-cyanbeam-400/35 bg-electric-600/15 px-3 py-1 text-xs font-bold text-cyanbeam-300">
          Anbieterkennzeichnung (Vorlage vor Livegang ausfüllen)
        </span>
        <h1 className="font-display text-3xl font-extrabold text-white">
          Impressum gemäß § 5 DDG &amp; § 18 Abs. 2 MStV
        </h1>

        <div className="space-y-4 text-sm leading-relaxed text-slate-300">
          <p>
            <strong className="text-white">Diensteanbieter (gem. § 5 Digitale-Dienste-Gesetz):</strong>
            <br />
            [Vollständiger Firmenname bzw. Vor- und Nachname des Betreibers]
            <br />
            [Ladungsfähige Straßenanschrift, Hausnummer — kein Postfach]
            <br />
            [PLZ, Ort, Deutschland]
          </p>

          <p>
            <strong className="text-white">Kontaktmöglichkeiten:</strong>
            <br />
            E-Mail:{" "}
            <a href={`mailto:${CONTACT_INFO.email}`} className="text-cyanbeam-300 underline">
              {CONTACT_INFO.email}
            </a>
            <br />
            Telefon / WhatsApp:{" "}
            <a
              href={`https://wa.me/${CONTACT_INFO.whatsappDigits}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-300 underline"
            >
              {CONTACT_INFO.whatsappDisplay}
            </a>
          </p>

          <p>
            <strong className="text-white">Register &amp; Umsatzsteuer-ID (falls vorhanden):</strong>
            <br />
            Vertretungsberechtigte Geschäftsführung: [Name]
            <br />
            Registergericht &amp; Handelsregisternummer: [Amtsgericht / HRB ...]
            <br />
            USt-IdNr. gem. § 27a UStG: [DE...]
          </p>

          <p>
            <strong className="text-white">
              Inhaltlich verantwortlich gem. § 18 Abs. 2 Medienstaatsvertrag (MStV):
            </strong>
            <br />
            [Natürliche Person mit ladungsfähiger Anschrift wie oben]
          </p>

          <p>
            <strong className="text-white">Hinweis zur Streitbeilegung (VSBG):</strong>
            <br />
            Wir sind nicht verpflichtet und grundsätzlich nicht bereit, an Streitbeilegungsverfahren
            vor einer Verbraucherschlichtungsstelle teilzunehmen.
          </p>
        </div>

        <div className="border-t border-white/10 pt-4 text-xs text-slate-400">
          <Link href="/" className="text-cyanbeam-300 underline hover:text-white">
            Zurück zur Startseite (IPTV Deutschland)
          </Link>
        </div>
      </div>
    </div>
  );
}
