import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, ChevronRight, Clock, Layers } from "lucide-react";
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
  secondaryCtaHref = "/iptv-kaufen/#preise",
  secondaryCtaLabel = "Abo-Pläne ansehen",
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/[0.08] bg-[#080B12] bg-hero-radial">
      <div className="pointer-events-none absolute inset-0 bg-cyber-grid opacity-60" />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        {/* Breadcrumb */}
        {page.slug !== "/" && (
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-[#94A3B8]"
          >
            <Link href="/" className="transition hover:text-[#20D9E8]">
              GermanyStreamTV
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-600" />
            <span>{page.category}</span>
            <ChevronRight className="h-3.5 w-3.5 text-slate-600" />
            <span className="font-semibold text-[#F8FAFC]">{page.breadcrumbLabel}</span>
          </nav>
        )}

        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-[#172033] px-3.5 py-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <Layers className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
              <span>{page.heroBadge}</span>
            </div>

            <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-4xl lg:text-[3rem] lg:leading-[1.1]">
              {page.h1}
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
              {page.heroSummary}
            </p>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href={primaryCtaHref}
                className="btn-emerald-solid inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-xs font-bold text-white shadow-glow transition hover:bg-emerald-500 sm:text-sm"
              >
                {primaryCtaLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={secondaryCtaHref}
                className="inline-flex items-center justify-center rounded-xl border border-white/[0.12] bg-[#172033] px-6 py-3.5 text-xs font-semibold text-[#F8FAFC] transition hover:border-emerald-500/50 sm:text-sm"
              >
                {secondaryCtaLabel}
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-5 border-t border-white/[0.08] pt-5 text-xs text-[#94A3B8]">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-emerald-500" />
                {SITE_CONFIG.updatedLabel}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-emerald-500" />
                Lesezeit: ca. {page.readingMinutes} Min.
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#F8FAFC]">
                Deutschland (DE) · Fokus: {page.breadcrumbLabel}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-[#111827] p-2 shadow-card">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl">
                <Image
                  src={page.heroImage}
                  alt={page.heroImageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B12]/75 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 text-[11px]">
                  <span className="btn-emerald-solid rounded-lg border border-white/15 bg-black/75 px-2.5 py-1 font-semibold text-emerald-300 backdrop-blur">
                    {page.category}
                  </span>
                  <span className="btn-emerald-solid rounded-lg border border-white/15 bg-black/75 px-2.5 py-1 font-mono text-white backdrop-blur">
                    GermanyStreamTV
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
