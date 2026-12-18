import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getSeoPage } from "@/data/seo-architecture";

export function RelatedPagesGrid({
  slugs,
  heading = "Weiterführende Ratgeber & Vergleiche",
}: {
  slugs: Array<"/" | `/${string}/`>;
  heading?: string;
}) {
  const pages = slugs.map((slug) => getSeoPage(slug));

  return (
    <section className="border-t border-cyanbeam-400/15 bg-obsidian-900/70 py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyanbeam-400">
              Themencluster Deutschland
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-white sm:text-3xl">
              {heading}
            </h2>
          </div>
          <Link
            href="/iptv-anbieter/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyanbeam-300 hover:text-cyanbeam-200"
          >
            Zur Gesamtübersicht <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pages.map((item) => (
            <Link
              key={item.slug}
              href={item.slug}
              className="glass-panel glass-panel-hover group flex flex-col overflow-hidden rounded-2xl"
            >
              <div className="relative h-36 w-full overflow-hidden">
                <Image
                  src={item.heroImage}
                  alt={item.heroImageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition duration-300 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian-900 via-transparent to-transparent" />
              </div>
              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-cyanbeam-400">
                    {item.category}
                  </span>
                  <h3 className="mt-1 font-display text-sm font-bold text-white group-hover:text-cyanbeam-300">
                    {item.breadcrumbLabel}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-400">
                    {item.metaDescription}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-electric-400 group-hover:text-cyanbeam-300">
                  Beitrag lesen <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
