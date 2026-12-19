"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, MessageCircle, Tv, X } from "lucide-react";
import { useWhatsAppOrderModal } from "@/components/WhatsAppOrderProvider";
import { ThemeToggle } from "@/components/ThemeToggle";

const PRIMARY_LINKS = [
  { href: "/iptv-anbieter/", label: "Anbieter" },
  { href: "/iptv-kaufen/#preise", label: "Preise" },
  { href: "/iptv-kaufen/", label: "IPTV kaufen" },
  { href: "/fernsehen-ohne-kabel/", label: "Ohne Kabel" },
  { href: "/sport-streaming-bundesliga/", label: "Bundesliga & Sport" },
];

const DROPDOWN_GROUPS = [
  {
    heading: "Tarif-Checks & Gratis-TV",
    links: [
      { href: "/iptv-test/", label: "IPTV Test & Latenz" },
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
    heading: "Grundlagen & Recht",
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
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { openWhatsAppModal } = useWhatsAppOrderModal();

  useEffect(() => {
    if (!menuOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const isActive = (href: string) => {
    if (href.includes("#")) return false;
    const cleanPath = pathname.endsWith("/") ? pathname : `${pathname}/`;
    return cleanPath === href;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#080B12]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Lockup */}
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2.5 focus:outline-none"
          onClick={() => setMobileOpen(false)}
        >
          <span className="btn-emerald-solid flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-400/30 bg-gradient-to-br from-emerald-600 to-emerald-400 text-white shadow-glow transition group-hover:scale-105">
            <Tv className="h-4.5 w-4.5 stroke-[2.4]" />
          </span>
          <div className="leading-tight">
            <span className="font-display text-base font-extrabold tracking-tight text-[#F8FAFC]">
              Germany<span className="text-emerald-500 dark:text-emerald-400">Stream</span>TV
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-wider text-[#94A3B8]">
              Streaming &amp; IPTV Deutschland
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
                  ? "bg-emerald-500/15 text-[#F8FAFC] ring-1 ring-emerald-500/45"
                  : "text-[#94A3B8] hover:bg-emerald-500/10 hover:text-[#F8FAFC]"
              }`}
            >
              {item.label}
            </Link>
          ))}

          {/* Ratgeber & Geräte Megamenu */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-semibold transition ${
                menuOpen
                  ? "bg-[#172033] text-[#F8FAFC] ring-1 ring-emerald-500/45"
                  : "text-[#94A3B8] hover:bg-emerald-500/10 hover:text-[#F8FAFC]"
              }`}
            >
              Geräte &amp; Ratgeber
              <ChevronDown className={`h-3.5 w-3.5 transition ${menuOpen ? "rotate-180" : ""}`} />
            </button>

            {menuOpen && (
              <div className="absolute right-0 top-full w-[640px] pt-2">
                <div className="grid grid-cols-3 gap-5 rounded-2xl border border-white/[0.08] bg-[#111827] p-5 shadow-card">
                  {DROPDOWN_GROUPS.map((group) => (
                    <div key={group.heading}>
                      <p className="mb-2.5 text-[11px] font-bold uppercase tracking-wider text-emerald-500 dark:text-emerald-400">
                        {group.heading}
                      </p>
                      <ul className="space-y-1.5">
                        {group.links.map((link) => (
                          <li key={link.href}>
                            <Link
                              href={link.href}
                              onClick={() => setMenuOpen(false)}
                              className={`block rounded-lg px-2.5 py-1.5 text-xs transition ${
                                isActive(link.href)
                                  ? "bg-[#172033] font-semibold text-[#F8FAFC]"
                                  : "text-[#94A3B8] hover:bg-[#172033] hover:text-[#F8FAFC]"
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

        {/* Right Conversion Actions, Theme Toggle & Mobile Trigger */}
        <div className="flex items-center gap-2">
          <ThemeToggle />

          <button
            type="button"
            onClick={() => openWhatsAppModal({ requestKind: "FREE_TEST" })}
            className="hidden items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2 text-xs font-bold text-[#F8FAFC] transition hover:bg-emerald-500/20 sm:inline-flex"
          >
            <MessageCircle className="h-3.5 w-3.5 text-emerald-500 dark:text-emerald-400" />
            Free Test
          </button>

          <Link
            href="/iptv-kaufen/#preise"
            className="btn-emerald-solid hidden items-center justify-center rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-glow transition hover:bg-emerald-500 xl:inline-flex"
          >
            Pläne ansehen
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Menü schließen" : "Menü öffnen"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-[#111827] text-[#F8FAFC] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/[0.08] bg-[#0D1320] px-4 py-5 lg:hidden">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openWhatsAppModal({ requestKind: "FREE_TEST" });
                }}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#16A34A]/50 bg-[#16A34A]/20 px-3 py-2.5 text-xs font-bold text-[#F8FAFC]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#16A34A]" />
                Free Test
              </button>
              <Link
                href="/iptv-kaufen/#preise"
                onClick={() => setMobileOpen(false)}
                className="btn-emerald-solid inline-flex items-center justify-center rounded-xl bg-emerald-600 px-3 py-2.5 text-xs font-bold text-white"
              >
                Abo-Pläne
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {PRIMARY_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl border px-3 py-2.5 text-xs font-semibold ${
                    isActive(item.href)
                      ? "border-[#287BFF]/50 bg-[#172033] text-[#F8FAFC]"
                      : "border-white/[0.08] bg-[#111827] text-[#94A3B8]"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {DROPDOWN_GROUPS.map((group) => (
              <div key={group.heading} className="space-y-1.5 pt-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#20D9E8]">
                  {group.heading}
                </p>
                <div className="grid gap-1.5">
                  {group.links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-lg bg-[#111827] px-3 py-2 text-xs text-[#94A3B8] hover:text-[#F8FAFC]"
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
