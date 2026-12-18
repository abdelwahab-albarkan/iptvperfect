import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { SITE_CONFIG } from "@/data/seo-architecture";
import { CONTACT_INFO } from "@/data/contact";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { WhatsAppOrderProvider } from "@/components/WhatsAppOrderProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: "IPTV Deutschland 2026: Legale Anbieter, Kosten & Vergleich | TVKlar.de",
    template: "%s",
  },
  description:
    "Unabhängiges deutsches IPTV- & TV-Streaming-Portal: Legale Anbieter, 24-Monats-Kostenrechner, Geräte-Ratgeber und Rechts-Check (§ 97 UrhG).",
  alternates: {
    canonical: `${SITE_CONFIG.siteUrl}/`,
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const siteGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_CONFIG.siteUrl}/#organization`,
        name: SITE_CONFIG.brandName,
        url: `${SITE_CONFIG.siteUrl}/`,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_CONFIG.siteUrl}/icon.svg`,
        },
        description: SITE_CONFIG.tagline,
        areaServed: "DE",
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: CONTACT_INFO.email,
          telephone: CONTACT_INFO.whatsappE164,
          areaServed: "DE",
          availableLanguage: ["de"],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_CONFIG.siteUrl}/#website`,
        name: SITE_CONFIG.brandName,
        url: `${SITE_CONFIG.siteUrl}/`,
        inLanguage: "de-DE",
        publisher: { "@id": `${SITE_CONFIG.siteUrl}/#organization` },
      },
    ],
  };

  return (
    <html
      lang="de"
      className={`dark ${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-obsidian-950 font-sans text-slate-100 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteGraph) }}
        />
        <WhatsAppOrderProvider>
          <SiteHeader />
          <main className="min-h-screen">{children}</main>
          <SiteFooter />
        </WhatsAppOrderProvider>
      </body>
    </html>
  );
}
