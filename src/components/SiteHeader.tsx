"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, MessageCircle, Tv, X } from "lucide-react";
import { useWhatsAppOrderModal } from "@/components/WhatsAppOrderProvider";

const PRIMARY_LINKS = [
  { href: "/iptv-anbieter/", label: "IPTV Anbieter" },
  { href: "/iptv-kaufen/", label: "IPTV kaufen" },
  { href: "/iptv-kaufen/#preise", label: "Preise" },
  { href: "/iptv-test/", label: "IPTV Test" },
  { href: "/fernsehen-ohne-kabel/", label: "Ohne Kabel" },
  { href: "/sport-streaming-bundesliga/", label: "Bundesliga & Sport" },
];

const DROPDOWN_GROUPS = [
  {
    heading: "Tarif-Deep-Dives & Gratis-TV",
    links: [
      { href: "/waipu-tv-erfahrungen/", label: "waipu.tv Erfahrungen (2026)" },
      { href: "/magentatv-zattoo-vergleich/", label: "MagentaTV ohne Telekom vs. Zattoo" },
      { href: "/iptv-kostenlos/", label: "IPTV kostenlos (Joyn, Zattoo Free)" },
    ],
  },
  {
    heading: "Geräte, Apps & Technik",
    links: [
      { href: "/iptv-app-player/", label: "IPTV Apps & Player (Smarters Pro)" },
      { href: "/iptv-fire-tv-stick/", label: "Fire TV Stick & Vega OS (2026)" },
      { href: "/iptv-samsung-smart-tv/", label: "Smart IPTV auf Samsung & LG" },
      { href: "/iptv-android-tv-box/", label: "IPTV Box & Android TV" },
    ],
  },
  {
    heading: "Grundlagen & Deutsches Recht",
    links: [
      { href: "/was-ist-iptv/", label: "Was ist IPTV? (Technik & Bandbreite)" },
      { href: "/iptv-legal-illegal/", label: "Illegales vs. legales IPTV (§ 97 UrhG)" },
    ],
  },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { openWhatsAppModal } = useWhatsAppOrderModal();

  const isActive = (href: string) => {
    const cleanPath = pathname.endsWith("/") ? pathname : `${pathname}/`;
    return cleanPath === href;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-cyanbeam-400/15 bg-obsidian-950/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Lockup */}
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2.5 focus:outline-none"
          onClick={() => setMobileOpen(false)}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyanbeam-400/40 bg-gradient-to-br from-electric-600 to-cyanbeam-500 text-obsidian-950 shadow-glow transition group-hover:scale-105">
            <Tv className="h-4.5 w-4.5 stroke-[2.4]" />
          </span>
          <div className="leading-tight">
            <span className="font-display text-base font-extrabold tracking-tight text-white">
              TVKlar<span className="text-cyanbeam-400">.de</span>
            </span>
            <span className="block text-[10px] font-medium tracking-wider text-slate-400 uppercase">
              IPTV Vergleich Deutschland
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Hauptnavigation">
          {PRIMARY_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
                isActive(item.href)
                  ? "bg-electric-600/20 text-cyanbeam-300 ring-1 ring-cyanbeam-400/35"
                  : "text-slate-300 hover:bg-white/5 hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          ))}

          {/* Ratgeber & Geräte Megamenu */}
          <div
            className="relative"
            onMouseEnter={() => setMenuOpen(true)}
            onMouseLeave={() => setMenuOpen(false)}
          >
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-semibold text-slate-300 transition hover:bg-white/5 hover:text-white"
            >
              Geräte, Apps &amp; Recht
              <ChevronDown className={`h-3.5 w-3.5 transition ${menuOpen ? "rotate-180" : ""}`} />
            </button>

            {menuOpen && (
              <div className="absolute right-0 top-full pt-2 w-[620px]">
                <div className="grid grid-cols-3 gap-4 rounded-2xl border border-cyanbeam-400/20 bg-obsidian-800/95 p-5 shadow-card backdrop-blur-xl">
                  {DROPDOWN_GROUPS.map((group) => (
                    <div key={group.heading}>
                      <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-cyanbeam-400">
                        {group.heading}
                      </p>
                      <ul className="space-y-1.5">
                        {group.links.map((link) => (
                          <li key={link.href}>
                            <Link
                              href={link.href}
                              onClick={() => setMenuOpen(false)}
                              className={`block rounded-lg px-2 py-1.5 text-xs transition ${
                                isActive(link.href)
                                  ? "bg-electric-600/25 font-semibold text-white"
                                  : "text-slate-300 hover:bg-white/5 hover:text-cyanbeam-300"
                              }`}
                            >
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Right Utility Badge & Mobile Trigger */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => openWhatsAppModal({ requestKind: "FREE_TEST" })}
            className="hidden items-center gap-1.5 rounded-xl border border-emerald-400/45 bg-emerald-500/15 px-3.5 py-1.5 text-xs font-bold text-emerald-200 transition hover:bg-emerald-500/25 sm:inline-flex"
          >
            <MessageCircle className="h-3.5 w-3.5 text-emerald-400" />
            WhatsApp · Free Test
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Menü schließen" : "Menü öffnen"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-obsidian-800 text-slate-200 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-obsidian-900 px-4 py-5 lg:hidden">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-2">
              {PRIMARY_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl border px-3 py-2.5 text-xs font-semibold ${
                    isActive(item.href)
                      ? "border-cyanbeam-400/50 bg-electric-600/20 text-cyanbeam-300"
                      : "border-white/10 bg-obsidian-800 text-slate-200"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {DROPDOWN_GROUPS.map((group) => (
              <div key={group.heading} className="space-y-1.5 pt-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-cyanbeam-400">
                  {group.heading}
                </p>
                <div className="grid gap-1.5">
                  {group.links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-lg bg-obsidian-800/70 px-3 py-2 text-xs text-slate-200 hover:text-cyanbeam-300"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
