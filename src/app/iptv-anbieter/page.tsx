import Link from "next/link";
import { Award, CheckCircle2, Globe, ShieldCheck, Tv } from "lucide-react";
import { buildPageMetadata, getSeoPage } from "@/data/seo-architecture";
import { PageShell } from "@/components/PageShell";
import { ProviderMatrixClient } from "@/components/ProviderMatrixClient";

const PAGE = getSeoPage("/iptv-anbieter/");
export const metadata = buildPageMetadata(PAGE);

const CATEGORY_WINNERS = [
  {
    icon: Award,
    label: "Meiste Sender & Pay-TV",
    provider: "waipu.tv Perfect Plus",
    summary:
      "Über 300 Sender inklusive mehr als 70 Pay-TV-Kanälen, 150 Stunden Cloud-Aufnahme und 4 parallelen Streams — komplett monatlich kündbar.",
    href: "/waipu-tv-erfahrungen/",
  },
  {
    icon: SparklesIcon,
    label: "Stärkstes 24-Monats-Bundle",
    provider: "MagentaTV SmartStream",
    summary:
      "Durch 6 Gratismonate rechnerisch ~360 € über 24 Monate inklusive RTL+ Premium, Netflix und Disney+ — buchbar für jeden deutschen Internetanschluss.",
    href: "/magentatv-zattoo-vergleich/",
  },
  {
    icon: Globe,
    label: "EU-Reisen & Live-Latenz",
    provider: "Zattoo Ultimate",
    summary:
      "Über 250 Sender, führend niedrige Zeitverzögerung bei Fußball und bis zu 90 Tage legale EU-Reisenutzung (inkl. Norwegen und Island).",
    href: "/magentatv-zattoo-vergleich/",
  },
  {
    icon: Tv,
    label: "Günstigster Kabel-Ersatz",
    provider: "HD+ IP / HD+ Stream",
    summary:
      "Ab 6,99 € im Monat ohne Vertragsbindung — auf Wunsch mit nativer Samsung-/Panasonic-App (ab 2021) oder TV-Stick mit 10er-Zifferntastatur.",
    href: "/fernsehen-ohne-kabel/",
  },
];

function SparklesIcon(props: { className?: string }) {
  return <CheckCircle2 className={props.className} />;
}

export default function IptvAnbieterPage() {
  return (
    <PageShell
      page={PAGE}
      primaryCtaHref="#vergleich"
      primaryCtaLabel="Zur Vergleichstabelle"
      secondaryCtaHref="/iptv-kaufen/"
      secondaryCtaLabel="24-Monats-Kosten prüfen"
    >
      <section className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyanbeam-400">
            Kategorie-Sieger Deutschland 2026
          </p>
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
            Welcher TV Streaming Anbieter passt zu Ihrem Haushalt?
          </h2>
          <p className="text-sm leading-relaxed text-slate-300">
            Auf der Suche nach dem <strong>besten IPTV Anbieter</strong> zählt selten die
            höchste Senderzahl allein. Entscheidend ist, ob Sie Wert auf Pay-TV, gebündelte
            Streaming-Dienste, minimale Umschalt-Latenz oder klassisches Fernsehen zum
            Schmalpreis legen.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORY_WINNERS.map((card) => (
            <Link
              key={card.provider}
              href={card.href}
              className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-5"
            >
              <div>
                <div className="inline-flex items-center gap-2 rounded-lg border border-cyanbeam-400/25 bg-electric-600/15 px-2.5 py-1 text-[11px] font-bold text-cyanbeam-300">
                  <card.icon className="h-3.5 w-3.5" />
                  {card.label}
                </div>
                <h3 className="mt-3 font-display text-lg font-extrabold text-white">
                  {card.provider}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">{card.summary}</p>
              </div>
              <span className="mt-4 text-xs font-semibold text-cyanbeam-300">
                Zum Detail-Test →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <ProviderMatrixClient />

      <section className="glass-panel rounded-3xl p-6 sm:p-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-3">
            <h2 className="font-display text-xl font-extrabold text-white sm:text-2xl">
              Telco-IPTV (Telekom, Vodafone, 1&amp;1, o2) vs. offene OTT-Dienste
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              In Deutschland existieren zwei Hauptarten von Anbietern für Fernsehen über das
              Internet: klassisches, oft an den DSL-/Glasfaser- oder Kabeltarif gebundenes
              Telco-IPTV (wie Vodafone GigaTV Home, 1&amp;1 HD TV oder regionale Anbieter wie
              NetCologne NetTV und M-net TVplus) sowie anbieterunabhängige OTT-Apps.
            </p>
            <p className="text-sm leading-relaxed text-slate-300">
              Während o2 TV technisch auf der Plattform von waipu.tv basiert und über bestehende
              o2-Verträge attraktive Paketpreise liefert, bleiben offene Dienste wie waipu.tv,
              Zattoo, MagentaTV Flex und HD+ IP selbst bei einem späteren Wechsel Ihres
              Internetproviders vollständig flexibel nutzbar.
            </p>
          </div>

          <div className="space-y-3 rounded-2xl border border-emerald-500/25 bg-emerald-500/5 p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-300">
              <ShieldCheck className="h-4 w-4" />
              Qualitäts- &amp; Rechtsstandard
            </div>
            <h3 className="font-display text-base font-bold text-white">
              Warum wir ausschließlich lizenzierte deutsche IPTV Anbieter listen
            </h3>
            <ul className="space-y-2 text-xs leading-relaxed text-slate-300">
              <li>• Geprüftes deutsches bzw. europäisches Unternehmens-Impressum gemäß § 5 DDG.</li>
              <li>• Offizielle Ausspielung über zertifizierte App-Stores ohne Sideload-Risiken.</li>
              <li>• Verlässliche Uptime bei Bundesligaspielen, Tatort und Großereignissen.</li>
              <li>
                • Transparente Preiskommunikation inklusive Preiserhöhungen nach Ablauf von
                Aktionszeiträumen.
              </li>
            </ul>
            <div className="pt-2">
              <Link
                href="/iptv-legal-illegal/"
                className="text-xs font-bold text-emerald-300 underline hover:text-white"
              >
                So entlarven Sie unseriöse Offshore-Streams (§ 97 UrhG) →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
