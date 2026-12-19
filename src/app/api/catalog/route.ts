import { NextRequest, NextResponse } from "next/server";
import { fetchGermanTmdbCatalog, type CatalogCategory } from "@/lib/tmdb";

export const dynamic = "force-dynamic";

const ALLOWED_CATEGORIES = new Set<CatalogCategory>(["trending", "movie", "tv"]);
const RATE_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 45;
const RATE_STORE = new Map<string, { count: number; resetAt: number }>();

function getClientKey(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const realIp = request.headers.get("x-real-ip")?.trim();
  return forwarded || realIp || "local";
}

function checkRateLimit(clientKey: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  if (RATE_STORE.size > 1000) {
    for (const [k, v] of RATE_STORE.entries()) {
      if (v.resetAt <= now) RATE_STORE.delete(k);
    }
  }

  const entry = RATE_STORE.get(clientKey);
  if (!entry || entry.resetAt <= now) {
    RATE_STORE.set(clientKey, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return { allowed: true, retryAfterSec: 0 };
  }

  if (entry.count >= RATE_LIMIT_MAX) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
    };
  }

  entry.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

export async function GET(request: NextRequest) {
  const rate = checkRateLimit(getClientKey(request));
  if (!rate.allowed) {
    return NextResponse.json(
      { ok: false, error: "Zu viele Anfragen. Bitte kurz warten.", items: [] },
      {
        status: 429,
        headers: {
          "Retry-After": String(rate.retryAfterSec),
          "Cache-Control": "no-store",
          "X-Content-Type-Options": "nosniff",
        },
      }
    );
  }

  const { searchParams } = request.nextUrl;
  const rawCat = searchParams.get("category");
  if (rawCat !== null && !ALLOWED_CATEGORIES.has(rawCat as CatalogCategory)) {
    return NextResponse.json(
      { ok: false, error: "Ungültige Kategorie. Erlaubt: trending, movie, tv.", items: [] },
      {
        status: 400,
        headers: {
          "Cache-Control": "no-store",
          "X-Content-Type-Options": "nosniff",
        },
      }
    );
  }

  const category: CatalogCategory = (rawCat as CatalogCategory | null) ?? "trending";
  const rawQuery = searchParams.get("q") ?? "";
  if (rawQuery.length > 120) {
    return NextResponse.json(
      { ok: false, error: "Suchbegriff zu lang (maximal 120 Zeichen).", items: [] },
      {
        status: 400,
        headers: {
          "Cache-Control": "no-store",
          "X-Content-Type-Options": "nosniff",
        },
      }
    );
  }

  const data = await fetchGermanTmdbCatalog({ category, query: rawQuery });

  return NextResponse.json(data, {
    status: data.ok ? 200 : 503,
    headers: {
      "Cache-Control": data.ok
        ? "public, s-maxage=900, stale-while-revalidate=1800"
        : "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
