import Image from "next/image";
import Link from "next/link";
import { Calendar, ChevronRight, Clock, ShieldCheck } from "lucide-react";
import { SITE_CONFIG, type SeoPageConfig } from "@/data/seo-architecture";

interface PageHeroProps {
  page: SeoPageConfig;
  primaryCtaHref?: string;
  primaryCtaLabel?: string;
  secondaryCtaHref?: string;
  secondaryCtaLabel?: string;
}

export function PageHero({
  page,
  primaryCtaHref = "#vergleich",
  primaryCtaLabel = "Direkt zum Vergleich",
  secondaryCtaHref = "/iptv-anbieter/",
  secondaryCtaLabel = "Alle Anbieter ansehen",
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-cyanbeam-400/15 bg-obsidian-950 bg-hero-radial">
      <div className="pointer-events-none absolute inset-0 bg-cyber-grid opacity-55" />

      <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        {/* Breadcrumb */}
        {page.slug !== "/" && (
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
            <Link href="/" className="transition hover:text-cyanbeam-300">
              IPTV Deutschland
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-600" />
            <span className="text-slate-400">{page.category}</span>
            <ChevronRight className="h-3.5 w-3.5 text-slate-600" />
            <span className="font-semibold text-cyanbeam-300">{page.breadcrumbLabel}</span>
          </nav>
        )}

        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-5 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyanbeam-400/30 bg-electric-600/15 px-3.5 py-1.5 text-xs font-semibold text-cyanbeam-300">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
              <span>{page.heroBadge}</span>
            </div>

            <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              {page.h1}
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {page.heroSummary}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href={primaryCtaHref}
                className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-electric-600 to-cyanbeam-500 px-5 py-3 text-xs font-bold text-white shadow-glow transition hover:brightness-110"
              >
                {primaryCtaLabel}
              </Link>
              <Link
                href={secondaryCtaHref}
                className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-obsidian-800/80 px-5 py-3 text-xs font-semibold text-slate-200 transition hover:border-cyanbeam-400/45 hover:text-white"
              >
                {secondaryCtaLabel}
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-5 border-t border-white/10 pt-4 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-cyanbeam-400" />
                {SITE_CONFIG.updatedLabel}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-electric-400" />
                Lesezeit: ca. {page.readingMinutes} Min.
              </span>
              <span className="inline-flex items-center gap-1.5 text-emerald-300">
                <ShieldCheck className="h-3.5 w-3.5" />
                Geprüft für Deutschland (DE)
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="glass-panel overflow-hidden rounded-3xl p-2 shadow-card">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl">
                <Image
                  src={page.heroImage}
                  alt={page.heroImageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian-950/75 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 text-[11px]">
                  <span className="rounded-lg border border-cyanbeam-400/35 bg-obsidian-950/85 px-2.5 py-1 font-semibold text-cyanbeam-300 backdrop-blur">
                    {page.category}
                  </span>
                  <span className="rounded-lg border border-white/15 bg-obsidian-950/85 px-2.5 py-1 font-mono text-slate-200 backdrop-blur">
                    DE-Markt 2026
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
