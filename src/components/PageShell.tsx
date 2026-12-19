import type { ReactNode } from "react";
import { type SeoPageConfig } from "@/data/seo-architecture";
import { buildPageJsonLd } from "@/lib/seo/schema";
import { PageHero } from "@/components/PageHero";
import { FaqAccordion } from "@/components/FaqAccordion";
import { RelatedPagesGrid } from "@/components/RelatedPagesGrid";
import { CtaBanner } from "@/components/CtaBanner";

interface PageShellProps {
  page: SeoPageConfig;
  primaryCtaHref?: string;
  primaryCtaLabel?: string;
  secondaryCtaHref?: string;
  secondaryCtaLabel?: string;
  children: ReactNode;
}

export function PageShell({
  page,
  primaryCtaHref,
  primaryCtaLabel,
  secondaryCtaHref,
  secondaryCtaLabel,
  children,
}: PageShellProps) {
  const jsonLd = buildPageJsonLd(page);

  return (
    <article className="min-h-screen bg-obsidian-950 text-slate-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHero
        page={page}
        primaryCtaHref={primaryCtaHref}
        primaryCtaLabel={primaryCtaLabel}
        secondaryCtaHref={secondaryCtaHref}
        secondaryCtaLabel={secondaryCtaLabel}
      />

      <div className="mx-auto max-w-7xl space-y-14 px-4 py-14 sm:px-6 lg:px-8">
        {children}
      </div>

      <FaqAccordion faqs={page.faqs} />
      <div className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <CtaBanner />
      </div>
      <RelatedPagesGrid slugs={page.relatedSlugs} />
    </article>
  );
}
