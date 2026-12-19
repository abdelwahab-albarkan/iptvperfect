import { SITE_CONFIG, canonicalUrlForSlug } from "@/data/seo-architecture";
import {
  PLAN_MONTHS,
  PLAN_PRICE_MAX,
  PLAN_PRICE_MIN,
  SUBSCRIPTION_PLANS,
  accountLabel,
  formatUsd,
  plansForMonths,
  pricePerMonth,
  savingsVsThreeMonths,
} from "@/data/plans";
import { PricingPlansClient } from "@/components/PricingPlansClient";
import { WhatsAppOrderForm } from "@/components/WhatsAppOrderForm";

export function PricingPlans({
  pageSlug,
  heading = "Abo-Pläne & Preise: 3, 6 oder 12 Monate",
  intro = "Wählen Sie Laufzeit und Anzahl der Accounts (1 bis 4 Accounts). Je länger die Laufzeit, desto günstiger der effektive Monatspreis.",
  emitProductSchema = false,
}: {
  pageSlug: "/" | `/${string}/`;
  heading?: string;
  intro?: string;
  emitProductSchema?: boolean;
}) {
  const pageUrl = canonicalUrlForSlug(pageSlug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${pageUrl}#abo-plaene`,
    name: "GermanyStreamTV Abo-Pläne (3, 6 und 12 Monate · 1–4 Accounts)",
    description:
      "Abo-Pläne mit 3, 6 oder 12 Monaten Laufzeit für 1, 2, 3 oder 4 Accounts. Alle Preise in US-Dollar ($39.99 bis $179.99).",
    image: `${SITE_CONFIG.siteUrl}/og/iptv-kaufen-laptop-vergleich.jpg`,
    brand: { "@type": "Brand", name: SITE_CONFIG.brandName },
    url: `${pageUrl}#preise`,
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "USD",
      lowPrice: PLAN_PRICE_MIN.toFixed(2),
      highPrice: PLAN_PRICE_MAX.toFixed(2),
      offerCount: SUBSCRIPTION_PLANS.length,
      offers: SUBSCRIPTION_PLANS.map((p) => ({
        "@type": "Offer",
        name: `${p.months} Monate · ${accountLabel(p.accounts)}`,
        price: p.priceUsd.toFixed(2),
        priceCurrency: "USD",
        priceValidUntil: "2027-12-31",
        availability: "https://schema.org/InStock",
        seller: { "@id": `${SITE_CONFIG.siteUrl}/#organization` },
        url: `${pageUrl}#preise`,
      })),
    },
  };

  return (
    <section id="preise" className="scroll-mt-24 space-y-6">
      {emitProductSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <div className="max-w-3xl space-y-2">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-600 dark:text-emerald-400">
          GermanyStreamTV Pläne · Preise in USD ($39.99 – $179.99)
        </p>
        <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">{heading}</h2>
        <p className="text-sm leading-relaxed text-slate-300">{intro}</p>
      </div>

      <PricingPlansClient />

      {/* Statische HTML-Gesamtmatrix für Suchmaschinen und direkten Laufzeitvergleich */}
      <div className="overflow-x-auto rounded-2xl border border-cyanbeam-400/20 bg-obsidian-900/90 shadow-card">
        <table className="w-full min-w-[640px] border-collapse text-left text-xs">
          <caption className="sr-only">
            Alle 12 IPTV-Abo-Tarife nach Laufzeit (3, 6, 12 Monate) und Account-Anzahl (1 bis 4 Accounts) in USD
          </caption>
          <thead>
            <tr className="border-b border-white/10 bg-obsidian-800/90 text-[11px] uppercase tracking-wider text-cyanbeam-300">
              <th className="px-4 py-3 font-bold">Laufzeit</th>
              <th className="px-4 py-3 font-bold">1 Account</th>
              <th className="px-4 py-3 font-bold">2 Accounts</th>
              <th className="px-4 py-3 font-bold">3 Accounts</th>
              <th className="px-4 py-3 font-bold">4 Accounts</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {PLAN_MONTHS.map((m) => {
              const rowPlans = plansForMonths(m);
              const sampleSaving = savingsVsThreeMonths(rowPlans[0]);
              return (
                <tr key={m} className="hover:bg-obsidian-800/50">
                  <th scope="row" className="px-4 py-3.5 font-display font-bold text-white">
                    {m} MONTHS ({m} Monate)
                    {sampleSaving > 0 && (
                      <span className="ml-2 rounded-full border border-emerald-500/35 bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                        bis −{sampleSaving} %
                      </span>
                    )}
                  </th>
                  {rowPlans.map((p) => (
                    <td key={`${p.months}-${p.accounts}`} className="px-4 py-3.5">
                      <span className="font-mono text-sm font-extrabold text-cyanbeam-300">
                        {formatUsd(p.priceUsd)}
                      </span>
                      <span className="block text-[11px] text-slate-400">
                        ({formatUsd(pricePerMonth(p))} / Mon.)
                      </span>
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div id="whatsapp-bestellung" className="scroll-mt-24 pt-2">
        <WhatsAppOrderForm />
      </div>

      <p className="text-xs text-slate-500">
        Eigenes Angebot von {SITE_CONFIG.brandName} (Werbung, § 5a UWG). Alle Preise in US-Dollar.
        Details zur Transparenz finden Sie unter „Werbe- &amp; Affiliate-Hinweis“.
      </p>
    </section>
  );
}
