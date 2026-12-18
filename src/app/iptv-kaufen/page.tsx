import Link from "next/link";
import { AlertCircle, CheckCircle2, FileText, ShieldCheck } from "lucide-react";
import { buildPageMetadata, getSeoPage } from "@/data/seo-architecture";
import { PageShell } from "@/components/PageShell";
import { TcoCalculatorClient } from "@/components/TcoCalculatorClient";
import { PricingPlans } from "@/components/PricingPlans";

const PAGE = getSeoPage("/iptv-kaufen/");
export const metadata = buildPageMetadata(PAGE);

const PRICE_STEP_WARNINGS = [
  {
    offer: "MagentaTV SmartStream (24M)",
    headline: "0,00 € in den ersten 6 Monaten*",
    realTwoYear: "360,00 € über 24 Monate (ab 7. Monat regulär ~20 €)",
    note: "Lohnt sich vor allem, wenn RTL+ Premium, Netflix und Disney+ tatsächlich genutzt werden.",
  },
  {
    offer: "waipu.tv Perfect Plus + Bundles",
    headline: "Aktionsrabatt im 1. Jahr (z. B. mit WOW, Netflix oder HBO Max)",
    realTwoYear: "Standardpreis 14,99 €/Mon. = 359,76 € / 24M (Bundles danach höher)",
    note: "Unbedingt rechtzeitig vor dem 13. Monat prüfen, ob die Zusatzpakete weiterlaufen sollen.",
  },
  {
    offer: "Joyn+ (Plus+)",
    headline: "Aktionspreis 6,99 € / Monat (12 Monate)",
    realTwoYear: "Anstieg ab dem 13. Monat auf 8,99 € / Monat",
    note: "Für gelegentliche ProSiebenSat.1-Nutzung genügt oft schon das dauerhaft kostenlose Joyn Free.",
  },
  {
    offer: "HD+ IP Stick Bundle",
    headline: "69,00 € Einmalpreis inkl. 3 Testmonaten",
    realTwoYear: "Danach 6,99 €/Mon. (21 × 6,99 € + 69 € ≈ 215,79 € inkl. Hardware)",
    note: "Günstige Komplettlösung für Zweitfernseher und klassische Fernsehgewohnheiten.",
  },
];

export default function IptvKaufenPage() {
  return (
    <PageShell
      page={PAGE}
      primaryCtaHref="#preise"
      primaryCtaLabel="Abo-Pläne & Preise ansehen"
      secondaryCtaHref="#tco-kaufen"
      secondaryCtaLabel="24-Monats-Kosten berechnen"
    >
      <PricingPlans pageSlug="/iptv-kaufen/" emitProductSchema />

      <section id="tco-kaufen">
        <TcoCalculatorClient />
      </section>

      <section className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyanbeam-400">
            Kleingedrucktes &amp; Preissprünge 2026/2027
          </p>
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
            Worauf Sie beim IPTV Abo Kaufen achten müssen: Aktionspreise vs. Folgekosten
          </h2>
          <p className="text-sm leading-relaxed text-slate-300">
            Im hart umkämpften deutschen Markt locken Fast-alle Plattformen mit Gratis-Monaten oder
            starken Erstjahres-Rabatten. Unsere Übersicht deckt typische Preissprünge ab Monat 7
            bzw. Monat 13 auf.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {PRICE_STEP_WARNINGS.map((item) => (
            <div key={item.offer} className="glass-panel rounded-2xl p-6">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-base font-bold text-white">{item.offer}</h3>
                <AlertCircle className="h-4 w-4 shrink-0 text-cyanbeam-400" />
              </div>
              <p className="mt-2 font-mono text-xs font-semibold text-cyanbeam-300">
                Lockangebot: {item.headline}
              </p>
              <p className="mt-1.5 text-xs font-semibold text-white">
                Echte Kosten: {item.realTwoYear}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">{item.note}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="glass-panel rounded-3xl p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyanbeam-400">
            <FileText className="h-4 w-4" />
            Deutsche Verbraucherrechte 2026
          </div>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-white">
            Kündigungsbutton (§ 312k BGB) &amp; BGH-Urteile schützen Käufer
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Legale Streaming-Verträge unterliegen strengem deutschen Verbraucherschutz. Jeder
            Anbieter muss auf seiner Website einen direkt erreichbaren „Verträge hier
            kündigen“-Button vorhalten — ohne verpflichtenden Telefonanruf oder erschwerte
            Passwort-Barrieren.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Aktuelle Urteile des Bundesgerichtshofs (u. a. April 2026, Az. III ZR 152/25 zu
            Streaming-Gutscheinen sowie Verfahren im Herbst 2026 zu Preisanpassungsklauseln und
            Kündigungsbuttons) unterstreichen: Seriöse Anbieter dürfen Kündigungen nicht
            künstlich verzögern.
          </p>
        </div>

        <div className="glass-panel rounded-3xl p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-300">
            <ShieldCheck className="h-4 w-4" />
            Checkliste vor dem Kauf
          </div>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-white">
            In 4 Schritten sicher und günstig buchen
          </h2>
          <ul className="mt-4 space-y-3 text-xs leading-relaxed text-slate-300">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span>
                <strong>Monatlich vs. 24 Monate entscheiden:</strong> Bei reinen Live-TV-Wünschen
                monatliche OTT-Tarife bevorzugen; Bundles nur bei echter Nutzung aller Inhalte buchen.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span>
                <strong>Impressum &amp; Bezahlart prüfen:</strong> Niemals per Krypto oder
                PayPal-Freunde an anonyme Reseller überweisen.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span>
                <strong>Erst mit Gratis-Testphase starten:</strong> Prüfen Sie Bildschärfe und
                Heim-WLAN im Vorfeld mit einem regulären Testmonat.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span>
                <strong>Werbe-Abo-Hopping nutzen:</strong> Bis zu 17 % der Deutschen rotieren
                SVoD-Abos monatlich statt dauerhaft doppelt zu zahlen.
              </span>
            </li>
          </ul>
          <div className="mt-5">
            <Link
              href="/iptv-test/"
              className="inline-flex items-center rounded-xl border border-cyanbeam-400/40 bg-electric-600/20 px-4 py-2 text-xs font-bold text-cyanbeam-300 hover:text-white"
            >
              Weiter zu Test &amp; Gratis-Probemonaten →
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
