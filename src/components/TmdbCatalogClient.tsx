"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Film,
  MessageCircle,
  Pause,
  Play,
  Search,
  Sparkles,
  Star,
  Tv,
  X,
} from "lucide-react";
import type { CatalogCategory, CatalogEntry } from "@/lib/tmdb";
import { useWhatsAppOrderModal } from "@/components/WhatsAppOrderProvider";

const CATEGORY_TABS: Array<{ id: CatalogCategory; label: string }> = [
  { id: "trending", label: "Trending DE" },
  { id: "movie", label: "Beliebte Filme" },
  { id: "tv", label: "Beliebte Serien" },
];

export function TmdbCatalogClient() {
  const [category, setCategory] = useState<CatalogCategory>("trending");
  const [query, setQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");
  const [items, setItems] = useState<CatalogEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const { openWhatsAppModal } = useWhatsAppOrderModal();

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const debounce = window.setTimeout(() => {
      setSubmittedQuery(query.trim());
    }, 350);
    return () => window.clearTimeout(debounce);
  }, [query]);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      setLoading(true);
      try {
        const qs = new URLSearchParams({ category });
        if (submittedQuery.trim()) qs.set("q", submittedQuery.trim());
        const res = await fetch(`/api/catalog/?${qs.toString()}`, {
          signal: controller.signal,
        });
        const json = (await res.json()) as { items?: CatalogEntry[] };
        if (!controller.signal.aborted && Array.isArray(json.items)) {
          setItems(json.items);
          setActiveIndex(0);
        }
      } catch {
        if (!controller.signal.aborted) setItems([]);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    void load();
    return () => {
      controller.abort();
    };
  }, [category, submittedQuery]);

  const isAutoPaused = hoverPaused || userPaused || reducedMotion;

  useEffect(() => {
    if (isAutoPaused || loading || items.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [isAutoPaused, loading, items.length]);

  const activeItem = items[activeIndex] ?? null;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedQuery(query.trim());
  };

  const clearSearch = () => {
    setQuery("");
    setSubmittedQuery("");
  };

  return (
    <section id="katalog" className="scroll-mt-24 space-y-6">
      {/* Header + Dynamic Controls */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div className="max-w-2xl space-y-2">
          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-emerald-600 dark:text-emerald-400">
            <Sparkles className="h-3.5 w-3.5" />
            Live Entertainment-Vorschau · Region Deutschland (de-DE)
          </p>
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-3xl">
            Aktuelle Kino-Trends &amp; Top-Serien im dynamischen Katalog
          </h2>
          <p className="text-sm text-[#94A3B8]">
            Entdecken Sie tagesaktuelle Film- und Serien-Highlights aus dem deutschen TMDB-Feed —
            mit Live-Suche und interaktiver Spotlight-Bühne.
          </p>
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div
            role="tablist"
            aria-label="Katalog-Kategorien"
            className="inline-flex flex-wrap rounded-xl border border-white/[0.08] bg-[#0D1320] p-1"
          >
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={category === tab.id}
                onClick={() => setCategory(tab.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  category === tab.id
                    ? "btn-emerald-solid bg-emerald-600 text-white shadow-glow"
                    : "text-[#94A3B8] hover:text-[#F8FAFC]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleSearch} className="relative flex items-center">
            <Search className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#94A3B8]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Film oder Serie suchen..."
              aria-label="Film oder Serie suchen"
              className="w-full rounded-xl border border-white/[0.1] bg-[#111827] py-2 pl-8 pr-8 text-xs text-[#F8FAFC] placeholder:text-[#94A3B8] focus:border-emerald-500 focus:outline-none sm:w-56"
            />
            {query && (
              <button
                type="button"
                onClick={clearSearch}
                aria-label="Suche zurücksetzen"
                className="absolute right-2.5 text-[#94A3B8] hover:text-[#F8FAFC]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </form>
        </div>
      </div>

      {/* Cinematic Spotlight Stage */}
      {loading ? (
        <div className="h-[360px] w-full animate-pulse rounded-3xl border border-white/[0.08] bg-[#111827]" />
      ) : activeItem ? (
        <div
          onMouseEnter={() => setHoverPaused(true)}
          onMouseLeave={() => setHoverPaused(false)}
          onFocus={() => setHoverPaused(true)}
          onBlur={() => setHoverPaused(false)}
          aria-roledescription="Karussell"
          aria-label="Spotlight-Vorschau aktueller Titel"
          className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#070B0D] shadow-card"
        >
          <div className="relative min-h-[360px] sm:min-h-[410px]">
            <Image
              src={activeItem.backdropUrl ?? activeItem.posterUrl ?? "/images/iptv-deutschland-hero-4k.jpg"}
              alt={`${activeItem.title} — Katalog-Vorschau`}
              fill
              unoptimized
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover object-center opacity-55 transition duration-500"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#070B0D] via-[#070B0D]/80 to-[#070B0D]/20" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070B0D] via-transparent to-[#070B0D]/35" />

            <div className="relative z-10 flex min-h-[360px] flex-col justify-between gap-6 p-6 sm:min-h-[410px] sm:p-9 lg:flex-row lg:items-end">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-end lg:max-w-3xl">
                {activeItem.posterUrl && (
                  <div className="hidden w-32 shrink-0 overflow-hidden rounded-2xl border border-white/20 bg-black shadow-card sm:block lg:w-40">
                    <Image
                      src={activeItem.posterUrl}
                      alt={`${activeItem.title} Poster`}
                      width={342}
                      height={513}
                      unoptimized
                      className="h-auto w-full object-cover"
                    />
                  </div>
                )}

                <div className="space-y-3.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="btn-emerald-solid inline-flex items-center gap-1 rounded-full bg-emerald-600/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                      {activeItem.mediaType === "tv" ? (
                        <Tv className="h-3 w-3" />
                      ) : (
                        <Film className="h-3 w-3" />
                      )}
                      {activeItem.mediaType === "tv" ? "Serie" : "Film"}
                    </span>
                    {activeItem.rating > 0 && (
                      <span className="btn-emerald-solid inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/70 px-2.5 py-1 text-[11px] font-bold text-emerald-300 backdrop-blur">
                        <Star className="h-3 w-3 fill-current" />
                        {activeItem.rating.toFixed(1)}
                      </span>
                    )}
                    {activeItem.releaseYear && (
                      <span className="btn-emerald-solid rounded-full border border-white/20 bg-black/70 px-2.5 py-1 font-mono text-[11px] text-white backdrop-blur">
                        {activeItem.releaseYear}
                      </span>
                    )}
                  </div>

                  <h3 className="btn-emerald-solid font-display text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                    {activeItem.title}
                  </h3>

                  <p className="btn-emerald-solid line-clamp-3 max-w-2xl text-sm leading-relaxed text-slate-200">
                    {activeItem.overview ||
                      "Aktueller Highlight-Titel aus dem deutschen Entertainment-Katalog."}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <Link
                      href="#preise"
                      className="btn-emerald-solid inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white shadow-glow transition hover:bg-emerald-500"
                    >
                      Abo-Pläne ansehen
                    </Link>
                    <button
                      type="button"
                      onClick={() => openWhatsAppModal({ requestKind: "FREE_TEST" })}
                      className="btn-emerald-solid inline-flex items-center gap-2 rounded-xl border border-white/25 bg-black/60 px-4 py-2.5 text-xs font-bold text-white backdrop-blur transition hover:border-emerald-400"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-emerald-400" />
                      Free Test anfragen
                    </button>
                  </div>
                </div>
              </div>

              {/* Prev / Play-Pause / Next Spotlight Controls */}
              <div className="flex items-center gap-2 self-end">
                <button
                  type="button"
                  onClick={() => setUserPaused((prev) => !prev)}
                  aria-label={
                    userPaused ? "Automatischen Wechsel starten" : "Automatischen Wechsel pausieren"
                  }
                  aria-pressed={userPaused}
                  className="btn-emerald-solid flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-black/65 text-white backdrop-blur transition hover:border-emerald-400"
                >
                  {userPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev - 1 + items.length) % items.length)
                  }
                  aria-label="Vorheriger Titel"
                  className="btn-emerald-solid flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-black/65 text-white backdrop-blur transition hover:border-emerald-400"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => (prev + 1) % items.length)}
                  aria-label="Nächster Titel"
                  className="btn-emerald-solid flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-black/65 text-white backdrop-blur transition hover:border-emerald-400"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-3xl border border-white/[0.08] bg-[#111827] p-8 text-center text-sm text-[#94A3B8]">
          Keine Treffer für „{submittedQuery}“ gefunden.{" "}
          <button
            type="button"
            onClick={clearSearch}
            className="font-bold text-emerald-500 underline"
          >
            Zurück zu Trending DE
          </button>
        </div>
      )}

      {/* Responsive 12-Card Interactive Poster Grid */}
      {!loading && items.length > 0 && (
        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {items.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={`${item.mediaType}-${item.id}`}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveIndex(idx)}
                className={`group flex flex-col overflow-hidden rounded-2xl border text-left transition ${
                  isSelected
                    ? "border-emerald-500 bg-[#172033] ring-1 ring-emerald-500/50"
                    : "border-white/[0.08] bg-[#111827] hover:-translate-y-0.5 hover:border-emerald-500/45"
                }`}
              >
                <div className="relative aspect-[2/3] w-full overflow-hidden bg-[#0D1320]">
                  {item.posterUrl && (
                    <Image
                      src={item.posterUrl}
                      alt={item.title}
                      fill
                      loading="lazy"
                      unoptimized
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 16vw"
                      className="object-cover transition duration-300 group-hover:scale-105"
                    />
                  )}
                  {item.rating > 0 && (
                    <span className="btn-emerald-solid absolute right-2 top-2 inline-flex items-center gap-0.5 rounded-lg bg-black/75 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-300 backdrop-blur">
                      <Star className="h-2.5 w-2.5 fill-current" />
                      {item.rating.toFixed(1)}
                    </span>
                  )}
                </div>
                <div className="p-2.5">
                  <p className="line-clamp-1 font-display text-xs font-bold text-[#F8FAFC] group-hover:text-emerald-500">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-[10px] text-[#94A3B8]">
                    {item.mediaType === "tv" ? "Serie" : "Film"}
                    {item.releaseYear ? ` · ${item.releaseYear}` : ""}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      )}

      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-white/[0.08] bg-[#0D1320] p-4 text-[11px] leading-relaxed text-[#94A3B8] sm:flex-row sm:items-center">
        <p>
          <strong className="text-[#F8FAFC]">Transparenz- &amp; TMDB-Hinweis:</strong> Die
          dargestellten Titel, Poster und Bewertungen sind redaktionelle Metadaten aus der
          TMDB-Datenbank (Region Deutschland, de-DE) zur allgemeinen Orientierung und stellen keine
          Zusage über tatsächliche Streaming-Verfügbarkeit, Lizenzen oder Senderechte dar. Dieses
          Produkt nutzt die TMDB-API, wird jedoch nicht von TMDB unterstützt oder zertifiziert
          (This product uses the TMDB API but is not endorsed or certified by TMDB).
        </p>
        <a
          href="https://www.themoviedb.org/"
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-500 transition hover:border-emerald-400"
        >
          Datenquelle: TMDB
        </a>
      </div>
    </section>
  );
}
