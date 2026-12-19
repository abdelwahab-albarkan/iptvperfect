const TMDB_BASE = "https://api.themoviedb.org/3";
const TMDB_IMG = "https://image.tmdb.org/t/p";

export type CatalogCategory = "trending" | "movie" | "tv";

export interface CatalogEntry {
  id: number;
  mediaType: "movie" | "tv";
  title: string;
  overview: string;
  posterUrl: string | null;
  backdropUrl: string | null;
  releaseYear: string;
  rating: number;
}

export interface CatalogResponse {
  ok: boolean;
  items: CatalogEntry[];
  category: CatalogCategory;
  query: string;
  source: "tmdb_live" | "tmdb_cache" | "unavailable";
}

interface RawTmdbItem {
  id: number;
  media_type?: string;
  title?: string;
  name?: string;
  overview?: string;
  poster_path?: string | null;
  backdrop_path?: string | null;
  release_date?: string;
  first_air_date?: string;
  vote_average?: number;
}

const CACHE = new Map<string, { expires: number; items: CatalogEntry[] }>();
const TTL_MS = 20 * 60 * 1000;
const MAX_CACHE_ENTRIES = 200;

function sanitizeQuery(raw?: string): string {
  return (raw ?? "")
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 80);
}

function setBoundedCache(key: string, items: CatalogEntry[]) {
  const now = Date.now();
  if (CACHE.size >= MAX_CACHE_ENTRIES) {
    for (const [k, v] of CACHE.entries()) {
      if (v.expires <= now || CACHE.size >= MAX_CACHE_ENTRIES) {
        CACHE.delete(k);
      }
      if (CACHE.size < MAX_CACHE_ENTRIES) break;
    }
  }
  CACHE.set(key, { expires: now + TTL_MS, items });
}

function mapEntries(rows: RawTmdbItem[], forcedType?: "movie" | "tv"): CatalogEntry[] {
  return rows
    .filter((r) => (forcedType ? true : r.media_type === "movie" || r.media_type === "tv"))
    .filter((r) => Boolean(r.poster_path))
    .slice(0, 12)
    .map((r) => {
      const dateStr = r.release_date ?? r.first_air_date ?? "";
      return {
        id: r.id,
        mediaType: forcedType ?? (r.media_type === "tv" ? "tv" : "movie"),
        title: (r.title ?? r.name ?? "Ohne Titel").trim(),
        overview: (r.overview ?? "").trim(),
        posterUrl: r.poster_path ? `${TMDB_IMG}/w342${r.poster_path}` : null,
        backdropUrl: r.backdrop_path ? `${TMDB_IMG}/w1280${r.backdrop_path}` : null,
        releaseYear: dateStr ? dateStr.slice(0, 4) : "",
        rating: typeof r.vote_average === "number" ? Number(r.vote_average.toFixed(1)) : 0,
      };
    });
}

export async function fetchGermanTmdbCatalog(params: {
  category?: CatalogCategory;
  query?: string;
}): Promise<CatalogResponse> {
  const category: CatalogCategory = params.category ?? "trending";
  const query = sanitizeQuery(params.query);
  const cacheKey = `${category}:${query.toLowerCase()}`;

  const cached = CACHE.get(cacheKey);
  if (cached && cached.expires > Date.now()) {
    return { ok: true, items: cached.items, category, query, source: "tmdb_cache" };
  }

  const token = process.env.TMDB_ACCESS_TOKEN?.trim();
  const apiKey = process.env.TMDB_API_KEY?.trim();
  if (!token && !apiKey) {
    return { ok: false, items: [], category, query, source: "unavailable" };
  }

  let endpoint = "/trending/all/week";
  let forcedType: "movie" | "tv" | undefined;
  const searchParams = new URLSearchParams({
    language: "de-DE",
    region: "DE",
    include_adult: "false",
  });

  if (query) {
    endpoint = category === "movie" ? "/search/movie" : category === "tv" ? "/search/tv" : "/search/multi";
    if (category === "movie" || category === "tv") forcedType = category;
    searchParams.set("query", query);
  } else if (category === "movie") {
    endpoint = "/movie/popular";
    forcedType = "movie";
  } else if (category === "tv") {
    endpoint = "/tv/popular";
    forcedType = "tv";
  }

  if (!token && apiKey) {
    searchParams.set("api_key", apiKey);
  }

  try {
    const headers: HeadersInit = { Accept: "application/json" };
    if (token) headers.Authorization = `Bearer ${token}`;

    const res = await fetch(`${TMDB_BASE}${endpoint}?${searchParams.toString()}`, {
      headers,
      signal: AbortSignal.timeout(8000),
      next: { revalidate: 900 },
    });

    if (!res.ok) {
      return { ok: false, items: [], category, query, source: "unavailable" };
    }

    const json = (await res.json()) as { results?: RawTmdbItem[] };
    const items = mapEntries(json.results ?? [], forcedType);
    setBoundedCache(cacheKey, items);

    return { ok: true, items, category, query, source: "tmdb_live" };
  } catch {
    return { ok: false, items: [], category, query, source: "unavailable" };
  }
}
