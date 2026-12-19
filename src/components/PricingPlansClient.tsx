"use client";

import { useState } from "react";
import { Check, MessageCircle, Sparkles, Users } from "lucide-react";
import {
  PLAN_MONTHS,
  accountLabel,
  formatUsd,
  plansForMonths,
  pricePerMonth,
  savingsVsThreeMonths,
  type PlanMonths,
} from "@/data/plans";
import { useWhatsAppOrderModal } from "@/components/WhatsAppOrderProvider";

export function PricingPlansClient() {
  const [months, setMonths] = useState<PlanMonths>(12);
  const { openWhatsAppModal } = useWhatsAppOrderModal();
  const plans = plansForMonths(months);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div
          role="group"
          aria-label="Laufzeit auswählen"
          className="inline-flex flex-wrap rounded-2xl border border-white/10 bg-obsidian-950 p-1.5"
        >
          {PLAN_MONTHS.map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={months === m}
              onClick={() => setMonths(m)}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                months === m
                  ? "btn-emerald-solid bg-emerald-600 text-white shadow-glow"
                  : "text-[#94A3B8] hover:text-[#F8FAFC]"
              }`}
            >
              {m} Monate{m === 12 ? " · bester Monatspreis" : ""}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => openWhatsAppModal({ requestKind: "FREE_TEST" })}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#16A34A]/50 bg-[#16A34A]/15 px-4 py-2.5 text-xs font-bold text-[#F8FAFC] transition hover:bg-[#16A34A]/25"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#16A34A]" />
          Kostenloser Free Test per WhatsApp
        </button>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {plans.map((plan) => {
          const price = formatUsd(plan.priceUsd);
          const saving = savingsVsThreeMonths(plan);
          return (
            <div
              key={`${plan.months}-${plan.accounts}`}
              className={`flex flex-col justify-between rounded-3xl border p-6 transition ${
                plan.accounts === 2
                  ? "border-emerald-500/50 bg-[#172033] shadow-blueglow"
                  : "border-white/[0.08] bg-[#111827] hover:border-emerald-500/35"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-300">
                    <Users className="h-3.5 w-3.5 text-cyanbeam-400" />
                    {accountLabel(plan.accounts)}
                  </span>
                  {saving > 0 && (
                    <span className="rounded-full border border-emerald-500/35 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                      −{saving} % / Monat
                    </span>
                  )}
                </div>

                <p className="mt-5 font-display text-4xl font-extrabold text-white">{price}</p>
                <p className="mt-1 text-xs text-slate-400">
                  für {plan.months} Monate · ca. {formatUsd(pricePerMonth(plan))} / Monat
                </p>

                <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs text-slate-300">
                  <li className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 shrink-0 text-cyanbeam-400" />
                    Laufzeit: {plan.months} Monate
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 shrink-0 text-cyanbeam-400" />
                    {accountLabel(plan.accounts)}
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 shrink-0 text-cyanbeam-400" />
                    Direktbestellung per WhatsApp
                  </li>
                </ul>
              </div>

              <button
                type="button"
                onClick={() =>
                  openWhatsAppModal({
                    requestKind: "ABONNEMENT",
                    months: plan.months,
                    accounts: plan.accounts,
                  })
                }
                className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-bold transition ${
                  plan.accounts === 2
                    ? "btn-emerald-solid bg-emerald-600 text-white shadow-glow hover:bg-emerald-500"
                    : "border border-emerald-500/35 bg-[#0D1320] text-[#F8FAFC] hover:bg-emerald-600 hover:text-white"
                }`}
              >
                <MessageCircle className="h-3.5 w-3.5 stroke-[2.4]" />
                {accountLabel(plan.accounts)} per WhatsApp
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
