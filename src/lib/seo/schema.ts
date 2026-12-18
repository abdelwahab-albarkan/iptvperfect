import {
  SITE_CONFIG,
  canonicalUrlForSlug,
  ogImageForHero,
  type SeoPageConfig,
} from "@/data/seo-architecture";

export function buildPageJsonLd(page: SeoPageConfig) {
  const homeUrl = canonicalUrlForSlug("/");
  const pageUrl = canonicalUrlForSlug(page.slug);
  const ogImage = ogImageForHero(page.heroImage);

  const breadcrumbItems = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Startseite (IPTV Deutschland)",
      item: homeUrl,
    },
    ...(page.slug === "/"
      ? []
      : [
          {
            "@type": "ListItem",
            position: 2,
            name: page.breadcrumbLabel,
            item: pageUrl,
          },
        ]),
  ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: page.title,
        description: page.metaDescription,
        inLanguage: "de-DE",
        isAccessibleForFree: true,
        isPartOf: { "@id": `${SITE_CONFIG.siteUrl}/#website` },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${SITE_CONFIG.siteUrl}${page.heroImage}`,
          width: 2720,
          height: 1530,
          caption: page.heroImageAlt,
        },
        thumbnailUrl: ogImage,
        datePublished: "2026-12-01",
        dateModified: "2026-12-17",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: breadcrumbItems,
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        inLanguage: "de-DE",
        mainEntity: page.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };
}
