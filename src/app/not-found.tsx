import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-obsidian-950 px-4 py-20 text-center">
      <div className="glass-panel max-w-xl rounded-3xl p-8 sm:p-10">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-cyanbeam-400/35 bg-cyanbeam-500/15 px-3 py-1 text-xs font-bold text-cyanbeam-300">
          <Compass className="h-3.5 w-3.5" /> Fehler 404
        </span>
        <h1 className="mt-4 font-display text-3xl font-extrabold text-white">
          Seite in Deutschland nicht gefunden
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          Die angeforderte URL existiert leider nicht. Nutzen Sie unsere 15 geprüften
          Schwerpunkt-Ratgeber zu legalem IPTV in Deutschland.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-electric-600 to-cyanbeam-500 px-5 py-2.5 text-xs font-bold text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Zur Startseite
          </Link>
          <Link
            href="/iptv-anbieter/"
            className="rounded-xl border border-white/15 bg-obsidian-800 px-5 py-2.5 text-xs font-semibold text-slate-200 hover:border-cyanbeam-400/50"
          >
            IPTV Anbieter Vergleich
          </Link>
        </div>
      </div>
    </div>
  );
}
