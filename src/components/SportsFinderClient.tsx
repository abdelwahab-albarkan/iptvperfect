"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Trophy } from "lucide-react";
import { SPORTS_RIGHTS_2026 } from "@/data/market-data-de";

export function SportsFinderClient() {
  const [selectedIds, setSelectedIds] = useState<string[]>(["bundesliga", "champions-league"]);

  const toggle = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const activeEntries = useMemo(
    () => SPORTS_RIGHTS_2026.filter((entry) => selectedIds.includes(entry.id)),
    [selectedIds]
  );

  const recommendedStack = useMemo(() => {
    const platforms = new Set<string>();
    const combined = activeEntries.map((e) => e.primaryPlatforms).join(" | ");
    if (combined.includes("WOW") || combined.includes("Sky")) platforms.add("WOW Live-Sport (Sky)");
    if (combined.includes("DAZN")) platforms.add("DAZN (Unlimited / Super Sports)");
    if (combined.includes("Prime Video")) platforms.add("Amazon Prime Video (Dienstags-CL)");
    if (combined.includes("MagentaSport")) platforms.add("MagentaSport");
    if (combined.includes("MagentaTV")) platforms.add("MagentaTV (Flex ca. 10 €/Mon.)");
    if (combined.includes("Dyn")) platforms.add("Dyn Sport (ab 14,50 € Einzelsport)");
    if (combined.includes("Disney+")) platforms.add("Disney+ (Women's CL)");
    if (combined.includes("RTL")) platforms.add("RTL Free / RTL+");
    return Array.from(platforms);
  }, [activeEntries]);

  return (
    <div id="vergleich" className="glass-panel rounded-3xl p-6 shadow-card sm:p-8">
      <div className="mb-6">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyanbeam-400">
          <Trophy className="h-4 w-4" />
          Interaktiver „Wer zeigt was?“ Sport-Rechte-Finder 2026/27
        </div>
        <h3 className="mt-1 font-display text-xl font-extrabold text-white sm:text-2xl">
          Welche Wettbewerbe möchten Sie live streamen?
        </h3>
        <p className="mt-1 text-xs text-slate-400">
          Wählen Sie Ihre gewünschten Ligen — wir zeigen die exakt benötigten legalen Anbieter plus Free-TV-Anteile.
        </p>
      </div>

      {/* Competition Toggle Pills */}
      <div className="flex flex-wrap gap-2.5">
        {SPORTS_RIGHTS_2026.map((entry) => {
          const active = selectedIds.includes(entry.id);
          return (
            <button
              key={entry.id}
              type="button"
              onClick={() => toggle(entry.id)}
              className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                active
                  ? "border-cyanbeam-400/60 bg-electric-600/25 text-white shadow-glow"
                  : "border-white/10 bg-obsidian-900 text-slate-300 hover:border-white/25"
              }`}
            >
              <CheckCircle2
                className={`h-3.5 w-3.5 ${active ? "text-cyanbeam-300" : "text-slate-600"}`}
              />
              {entry.competition}
            </button>
          );
        })}
      </div>

      {/* Summary Stack Box */}
      <div className="mt-6 rounded-2xl border border-cyanbeam-400/30 bg-obsidian-950/90 p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-cyanbeam-400">
          Empfohlene legale Anbieter-Kombination ({recommendedStack.length})
        </p>
        {recommendedStack.length > 0 ? (
          <div className="mt-3 flex flex-wrap gap-2">
            {recommendedStack.map((plat) => (
              <span
                key={plat}
                className="rounded-xl border border-electric-500/40 bg-electric-600/20 px-3 py-1.5 text-xs font-bold text-white"
              >
                {plat}
              </span>
            ))}
          </div>
        ) : (
          <p className="mt-2 text-xs text-slate-400">
            Bitte wählen Sie oben mindestens einen Wettbewerb aus.
          </p>
        )}

        {activeEntries.length > 0 && (
          <div className="mt-5 divide-y divide-white/10 border-t border-white/10 pt-3">
            {activeEntries.map((item) => (
              <div key={item.id} className="grid gap-2 py-3 text-xs sm:grid-cols-12">
                <div className="font-bold text-white sm:col-span-4">{item.competition}</div>
                <div className="text-cyanbeam-300 sm:col-span-4">{item.primaryPlatforms}</div>
                <div className="text-slate-400 sm:col-span-4">{item.monthlyStackCostNote}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
