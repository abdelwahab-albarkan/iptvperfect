import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/seo-architecture";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.tagline}`,
    short_name: SITE_CONFIG.brandName,
    description:
      "GermanyStreamTV: Deutsches IPTV- & Streaming-Portal mit Anbieter-Vergleich, 3/6/12-Monats-Plänen, Geräte-Ratgebern und WhatsApp-Support.",
    start_url: "/",
    display: "standalone",
    background_color: "#070B0D",
    theme_color: "#10B981",
    lang: "de-DE",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
