"use client";

import Link from "next/link";
import { ArrowRight, Mail, MessageCircle, Sparkles } from "lucide-react";
import { CONTACT_INFO } from "@/data/contact";
import { useWhatsAppOrderModal } from "@/components/WhatsAppOrderProvider";

export function CtaBanner({
  heading = "Bereit für modernes Streaming auf Ihrem Fernseher, Stick oder Smartphone?",
  description = "Vergleichen Sie alle 3-, 6- und 12-Monats-Pläne (1 bis 4 Accounts) oder fordern Sie Ihren persönlichen Free Test direkt über WhatsApp an.",
}: {
  heading?: string;
  description?: string;
}) {
  const { openWhatsAppModal } = useWhatsAppOrderModal();

  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#172033] p-7 shadow-card sm:p-10">
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-25 blur-3xl"
        style={{ background: "radial-gradient(circle, #10B981 0%, #34D399 60%, transparent 100%)" }}
      />

      <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
        <div className="max-w-2xl space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            <Sparkles className="h-3.5 w-3.5" />
            GermanyStreamTV · Direkt-Support
          </span>
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-3xl">
            {heading}
          </h2>
          <p className="text-sm leading-relaxed text-[#94A3B8]">{description}</p>
          <div className="flex flex-wrap items-center gap-5 pt-1 text-xs text-[#94A3B8]">
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="inline-flex items-center gap-1.5 transition hover:text-[#F8FAFC]"
            >
              <Mail className="h-3.5 w-3.5 text-[#20D9E8]" />
              {CONTACT_INFO.email}
            </a>
            <a
              href={`https://wa.me/${CONTACT_INFO.whatsappDigits}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono transition hover:text-[#F8FAFC]"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#16A34A]" />
              {CONTACT_INFO.whatsappDisplay}
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:min-w-[240px]">
          <Link
            href="/iptv-kaufen/#preise"
            className="btn-emerald-solid inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3.5 text-xs font-bold text-white shadow-glow transition hover:bg-emerald-500"
          >
            Abo-Pläne ansehen
            <ArrowRight className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={() => openWhatsAppModal({ requestKind: "FREE_TEST" })}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#16A34A]/50 bg-[#16A34A]/15 px-5 py-3.5 text-xs font-bold text-[#F8FAFC] transition hover:bg-[#16A34A]/25"
          >
            <MessageCircle className="h-4 w-4 text-[#16A34A]" />
            Free Test per WhatsApp
          </button>
        </div>
      </div>
    </section>
  );
}
