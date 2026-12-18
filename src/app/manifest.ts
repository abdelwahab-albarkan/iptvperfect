import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/seo-architecture";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.tagline}`,
    short_name: SITE_CONFIG.brandName,
    description:
      "Unabhängiges deutsches IPTV- & TV-Streaming-Portal: Anbieter-Vergleich, Abo-Pläne, 24-Monats-Kostenrechner & Rechts-Check.",
    start_url: "/",
    display: "standalone",
    background_color: "#04070F",
    theme_color: "#06B6D4",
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
