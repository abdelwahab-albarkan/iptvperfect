"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  ChevronRight,
  Compass,
  Film,
  Home,
  Menu,
  MessageCircle,
  Scale,
  ShieldCheck,
  Sparkles,
  Tv,
  Wifi,
  X,
} from "lucide-react";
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
  const [openMobileGroup, setOpenMobileGroup] = useState<string | null>(DROPDOWN_GROUPS[0].heading);
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { openWhatsAppModal } = useWhatsAppOrderModal();

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
    setMenuOpen(false);
  }, [pathname]);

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
    <>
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
            aria-controls="mobile-luxury-drawer"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border transition lg:hidden ${
              mobileOpen
                ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-400"
                : "border-white/[0.1] bg-[#111827] text-[#F8FAFC] hover:border-emerald-500/40"
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
    </header>

      {/* Luxury Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div
          id="mobile-luxury-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-[70] flex justify-end lg:hidden"
        >
          {/* Frosted Glass Backdrop */}
          <button
            type="button"
            aria-label="Menü schließen"
            onClick={() => setMobileOpen(false)}
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
          />

          {/* Slide-Over Luxury Panel */}
          <div className="relative z-10 flex h-full w-full max-w-[360px] flex-col border-l border-emerald-500/20 bg-[#080B12] shadow-2xl">
            {/* Subtle top emerald glow */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.18),transparent_70%)]" />

            {/* Sticky Drawer Header */}
            <div className="relative flex items-center justify-between border-b border-white/[0.08] px-5 py-4">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5"
              >
                <span className="btn-emerald-solid flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-400/30 bg-gradient-to-br from-emerald-600 to-emerald-400 text-white shadow-glow">
                  <Tv className="h-4 w-4 stroke-[2.4]" />
                </span>
                <div className="leading-tight">
                  <span className="font-display text-sm font-extrabold tracking-tight text-[#F8FAFC]">
                    Germany<span className="text-emerald-500 dark:text-emerald-400">Stream</span>TV
                  </span>
                  <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-emerald-500 dark:text-emerald-400">
                    Premium Navigation
                  </span>
                </div>
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Menü schließen"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.1] bg-[#111827] text-[#F8FAFC] transition hover:border-emerald-500/50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Drawer Content */}
            <div className="relative flex-1 space-y-5 overflow-y-auto px-5 py-5">
              {/* Quick Conversion Card */}
              <div className="rounded-2xl border border-emerald-500/25 bg-[#0D1320] p-4 shadow-card">
                <div className="mb-3 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-emerald-500 dark:text-emerald-400">
                    <Sparkles className="h-3 w-3" />
                    Schnellstart · DE
                  </span>
                  <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-500 dark:text-emerald-400">
                    24/7 Support
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      openWhatsAppModal({ requestKind: "FREE_TEST" });
                    }}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-500/45 bg-emerald-500/15 px-3 py-2.5 text-xs font-bold text-[#F8FAFC] transition hover:bg-emerald-500/25"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-emerald-500 dark:text-emerald-400" />
                    Free Test
                  </button>
                  <Link
                    href="/iptv-kaufen/#preise"
                    onClick={() => setMobileOpen(false)}
                    className="btn-emerald-solid inline-flex items-center justify-center rounded-xl bg-emerald-600 px-3 py-2.5 text-xs font-bold text-white shadow-glow transition hover:bg-emerald-500"
                  >
                    Abo-Pläne
                  </Link>
                </div>
              </div>

              {/* Primary Navigation */}
              <div className="space-y-2">
                <p className="px-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#94A3B8]">
                  Hauptmenü
                </p>
                <div className="space-y-1.5">
                  <Link
                    href="/"
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition ${
                      pathname === "/"
                        ? "border-emerald-500/45 bg-emerald-500/10 text-[#F8FAFC]"
                        : "border-white/[0.08] bg-[#111827] text-[#94A3B8] hover:border-emerald-500/35 hover:text-[#F8FAFC]"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Home className="h-3.5 w-3.5 text-emerald-500 dark:text-emerald-400" />
                      Startseite
                    </span>
                    <ChevronRight className="h-3.5 w-3.5 opacity-60" />
                  </Link>

                  <Link
                    href="/#katalog"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#111827] px-3.5 py-2.5 text-xs font-semibold text-[#94A3B8] transition hover:border-emerald-500/35 hover:text-[#F8FAFC]"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Film className="h-3.5 w-3.5 text-emerald-500 dark:text-emerald-400" />
                      Live-Katalog (Filme &amp; Serien)
                    </span>
                    <ChevronRight className="h-3.5 w-3.5 opacity-60" />
                  </Link>

                  {PRIMARY_LINKS.map((item) => {
                    const active = isActive(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition ${
                          active
                            ? "border-emerald-500/45 bg-emerald-500/10 text-[#F8FAFC]"
                            : "border-white/[0.08] bg-[#111827] text-[#94A3B8] hover:border-emerald-500/35 hover:text-[#F8FAFC]"
                        }`}
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <Compass className="h-3.5 w-3.5 text-emerald-500 dark:text-emerald-400" />
                          {item.label}
                        </span>
                        <ChevronRight className="h-3.5 w-3.5 opacity-60" />
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Collapsible Luxury Accordions for Guides & Devices */}
              <div className="space-y-2">
                <p className="px-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#94A3B8]">
                  Geräte, Tests &amp; Ratgeber
                </p>
                <div className="space-y-2">
                  {DROPDOWN_GROUPS.map((group, idx) => {
                    const isOpen = openMobileGroup === group.heading;
                    const GroupIcon = idx === 0 ? ShieldCheck : idx === 1 ? Wifi : Scale;
                    return (
                      <div
                        key={group.heading}
                        className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0D1320]"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setOpenMobileGroup((prev) =>
                              prev === group.heading ? null : group.heading
                            )
                          }
                          aria-expanded={isOpen}
                          className="flex w-full items-center justify-between px-3.5 py-3 text-left transition hover:bg-[#111827]"
                        >
                          <span className="inline-flex items-center gap-2.5">
                            <GroupIcon className="h-3.5 w-3.5 text-emerald-500 dark:text-emerald-400" />
                            <span className="text-xs font-bold text-[#F8FAFC]">{group.heading}</span>
                          </span>
                          <span className="inline-flex items-center gap-2">
                            <span className="rounded-md bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-500 dark:text-emerald-400">
                              {group.links.length}
                            </span>
                            <ChevronDown
                              className={`h-3.5 w-3.5 text-[#94A3B8] transition-transform duration-200 ${
                                isOpen ? "rotate-180 text-emerald-400" : ""
                              }`}
                            />
                          </span>
                        </button>

                        {isOpen && (
                          <div className="space-y-1 border-t border-white/[0.08] bg-[#111827] p-2">
                            {group.links.map((link) => (
                              <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setMobileOpen(false)}
                                className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs transition ${
                                  isActive(link.href)
                                    ? "bg-emerald-500/15 font-semibold text-[#F8FAFC]"
                                    : "text-[#94A3B8] hover:bg-[#172033] hover:text-[#F8FAFC]"
                                }`}
                              >
                                <span>{link.label}</span>
                                <ChevronRight className="h-3 w-3 opacity-50" />
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Sticky Drawer Footer */}
            <div className="relative border-t border-white/[0.08] bg-[#0D1320] px-5 py-3.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-3 text-[11px] font-medium text-[#94A3B8]">
                  <Link
                    href="/impressum/"
                    onClick={() => setMobileOpen(false)}
                    className="hover:text-[#F8FAFC]"
                  >
                    Impressum
                  </Link>
                  <Link
                    href="/datenschutz/"
                    onClick={() => setMobileOpen(false)}
                    className="hover:text-[#F8FAFC]"
                  >
                    Datenschutz
                  </Link>
                  <Link
                    href="/transparenz/"
                    onClick={() => setMobileOpen(false)}
                    className="hover:text-[#F8FAFC]"
                  >
                    Transparenz
                  </Link>
                </div>
                <ThemeToggle />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
