import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Manrope } from "next/font/google";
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

const manrope = Manrope({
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
    default: "IPTV Deutschland 2026: Anbieter, Tarife & Vergleich | GermanyStreamTV",
    template: "%s",
  },
  description:
    "GermanyStreamTV: Deutsches IPTV- & TV-Streaming-Portal mit Anbieter-Vergleich, 3/6/12-Monats-Plänen, Geräte-Ratgebern und direktem Support.",
  alternates: {
    canonical: `${SITE_CONFIG.siteUrl}/`,
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('gstv-theme');if(t==='light'){document.documentElement.classList.remove('dark');document.documentElement.classList.add('light');document.documentElement.style.colorScheme='light';}else{document.documentElement.classList.add('dark');document.documentElement.classList.remove('light');document.documentElement.style.colorScheme='dark';}}catch(e){}})();`;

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
      suppressHydrationWarning
      className={`dark ${inter.variable} ${manrope.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-obsidian-950 font-sans text-[var(--text-primary)] antialiased">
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
