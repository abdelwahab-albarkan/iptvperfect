import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/data/seo-architecture";

export const metadata: Metadata = {
  title: "Transparenz, Methodik & Werbehinweis (§ 5a UWG) | TVKlar.de",
  description: "Offenlegung zu Redaktionsmethodik, Affiliate-Links (§ 5a UWG) und legalen Prüfkriterien.",
  alternates: { canonical: `${SITE_CONFIG.siteUrl}/transparenz/` },
  robots: { index: false, follow: true },
};

export default function TransparenzPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="glass-panel rounded-3xl p-6 sm:p-10 space-y-6">
        <span className="inline-block rounded-full border border-cyanbeam-400/35 bg-electric-600/15 px-3 py-1 text-xs font-bold text-cyanbeam-300">
          § 5a Abs. 4 UWG &amp; Redaktionsstandards
        </span>
        <h1 className="font-display text-3xl font-extrabold text-white">
          Transparenz, Testmethodik &amp; Partner-Hinweis
        </h1>

        <div className="space-y-4 text-sm leading-relaxed text-slate-300">
          <p>
            <strong className="text-white">Redaktionelle Unabhängigkeit:</strong> Alle Vergleiche,
            24-Monats-Berechnungen und Geräte-Analysen auf TVKlar.de stützen sich auf öffentlich
            verifizierte Tarifangaben (Stand: Dezember 2026), branchenweite Marktstudien (VAUNET,
            Bitkom, AGF, Verbraucherzentrale) sowie deutsche Rechtsprechung (u. a. § 97 UrhG,
            § 312k BGB, BGH 2026).
          </p>
          <p>
            <strong className="text-white">Hinweis zu Partner-Links (§ 5a UWG):</strong> Sofern
            Tarifvergleiche oder Angebote im Produktivbetrieb auf lizenzierte Partner verweisen,
            werden entsprechende Verweise eindeutig mit einem Sternchen (*) und dem Vermerk
            „Affiliate-Link / Werbung“ gekennzeichnet. Für Verbraucher entstehen dadurch keinerlei
            Mehrkosten.
          </p>
          <p>
            <strong className="text-white">Keine unlizenzierten Streams:</strong> TVKlar.de bewirbt
            oder verlinkt grundsätzlich keine M3U-/Xtream-Reseller ohne deutsche bzw. europäische
            Rundfunk- und Verbreitungsrechte.
          </p>
        </div>

        <div className="border-t border-white/10 pt-4 text-xs text-slate-400">
          <Link href="/" className="text-cyanbeam-300 underline hover:text-white">
            Zurück zur Übersicht →
          </Link>
        </div>
      </div>
    </div>
  );
}
