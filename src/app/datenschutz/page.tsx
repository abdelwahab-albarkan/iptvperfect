import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/data/seo-architecture";

export const metadata: Metadata = {
  title: "Datenschutzerklärung (DSGVO & TDDDG) | GermanyStreamTV",
  description: "Informationen zum Datenschutz gemäß Art. 12–13 DSGVO und § 25 TDDDG.",
  alternates: { canonical: `${SITE_CONFIG.siteUrl}/datenschutz/` },
  robots: { index: false, follow: true },
};

export default function DatenschutzPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="glass-panel rounded-3xl p-6 sm:p-10 space-y-6">
        <span className="inline-block rounded-full border border-cyanbeam-400/35 bg-electric-600/15 px-3 py-1 text-xs font-bold text-cyanbeam-300">
          DSGVO &amp; TDDDG Compliance
        </span>
        <h1 className="font-display text-3xl font-extrabold text-white">
          Datenschutzerklärung (Art. 12–13 DSGVO &amp; § 25 TDDDG)
        </h1>

        <div className="space-y-4 text-sm leading-relaxed text-slate-300">
          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-white">
              1. Verantwortliche Stelle
            </h2>
            <p>
              Verantwortlicher für die Datenverarbeitung auf dieser Website im Sinne der
              Datenschutz-Grundverordnung (DSGVO) ist der im{" "}
              <Link href="/impressum/" className="text-cyanbeam-300 underline">
                Impressum
              </Link>{" "}
              genannte Betreiber.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-white">
              2. Keine Tracking-Cookies ohne Einwilligung (§ 25 TDDDG)
            </h2>
            <p>
              Dieses Portal lädt in der Standardkonfiguration keinerlei Werbe-Tracker,
              Drittanbieter-Analytics-Skripte oder Marketing-Cookies. Die Berechnung in den
              interaktiven Kosten- und Rechts-Tools erfolgt lokal in Ihrem Browser ohne Speicherung
              personenbezogener Nutzerprofile.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-white">
              3. Server-Logfiles &amp; Auslieferung
            </h2>
            <p>
              Bei jedem Aufruf erhebt der Hosting-Provider technisch erforderliche Zugriffsdaten
              (IP-Adresse in gekürzter/temporärer Form, Datum/Uhrzeit, abgerufene URL, Browsertyp)
              auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO zur Sicherstellung eines stabilen und
              sicheren Betriebs.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-white">4. Ihre Rechte</h2>
            <p>
              Ihnen stehen gemäß DSGVO die Rechte auf Auskunft (Art. 15), Berichtigung (Art. 16),
              Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit
              (Art. 20) sowie ein Beschwerderecht bei einer deutschen Datenschutzaufsichtsbehörde zu.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
