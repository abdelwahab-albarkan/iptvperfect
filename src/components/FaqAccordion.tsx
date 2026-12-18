"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export function FaqAccordion({
  heading = "Häufige Fragen (Google.de FAQ)",
  faqs,
}: {
  heading?: string;
  faqs: Array<{ question: string; answer: string }>;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-8 space-y-2">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyanbeam-400">
          Antworten im Überblick
        </p>
        <h2 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
          {heading}
        </h2>
      </div>

      <div className="space-y-3">
        {faqs.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.question}
              className={`rounded-2xl border transition ${
                isOpen
                  ? "border-cyanbeam-400/45 bg-obsidian-800"
                  : "border-white/10 bg-obsidian-900 hover:border-white/20"
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span className="font-display text-sm font-bold text-white sm:text-base">
                  {item.question}
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-cyanbeam-400 transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div className="border-t border-white/10 px-5 py-4 text-sm leading-relaxed text-slate-300">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
