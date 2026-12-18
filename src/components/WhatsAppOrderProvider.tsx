"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { MessageCircle, X } from "lucide-react";
import {
  WhatsAppOrderForm,
  type WhatsAppOrderInitialState,
} from "@/components/WhatsAppOrderForm";

interface WhatsAppModalContextValue {
  openWhatsAppModal: (preset?: WhatsAppOrderInitialState) => void;
  closeWhatsAppModal: () => void;
}

const WhatsAppModalContext = createContext<WhatsAppModalContextValue>({
  openWhatsAppModal: () => {},
  closeWhatsAppModal: () => {},
});

export function useWhatsAppOrderModal() {
  return useContext(WhatsAppModalContext);
}

export function WhatsAppOrderProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [preset, setPreset] = useState<WhatsAppOrderInitialState>({
    requestKind: "FREE_TEST",
    months: 12,
    accounts: 1,
  });

  const openWhatsAppModal = useCallback((nextPreset?: WhatsAppOrderInitialState) => {
    setPreset({
      requestKind: nextPreset?.requestKind ?? "FREE_TEST",
      months: nextPreset?.months ?? 12,
      accounts: nextPreset?.accounts ?? 1,
    });
    setIsOpen(true);
  }, []);

  const closeWhatsAppModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <WhatsAppModalContext.Provider value={{ openWhatsAppModal, closeWhatsAppModal }}>
      {children}

      {/* Floating WhatsApp Trigger Button (every page, bottom right) */}
      <button
        type="button"
        onClick={() => openWhatsAppModal({ requestKind: "FREE_TEST" })}
        aria-label="WhatsApp Beratung, Gratis-Test oder Abonnement öffnen"
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/50 bg-gradient-to-r from-emerald-500 to-cyanbeam-500 px-4 py-3 text-xs font-extrabold text-obsidian-950 shadow-card transition hover:scale-105 hover:brightness-110 sm:px-5"
      >
        <MessageCircle className="h-5 w-5 stroke-[2.4]" />
        <span className="hidden sm:inline">WhatsApp · Free Test &amp; Abo</span>
        <span className="sm:hidden">WhatsApp</span>
      </button>

      {/* Modal Drawer */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="wa-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian-950/80 p-4 backdrop-blur-sm"
          onClick={closeWhatsAppModal}
        >
          <div
            className="glass-panel relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-5 shadow-card sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp Support · +212 625-218443
                </span>
                <h2
                  id="wa-modal-title"
                  className="mt-1 font-display text-lg font-extrabold text-white sm:text-xl"
                >
                  Free Test oder Abonnement per WhatsApp anfragen
                </h2>
              </div>
              <button
                type="button"
                onClick={closeWhatsAppModal}
                aria-label="Fenster schließen"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-obsidian-900 text-slate-300 transition hover:border-cyanbeam-400/50 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <WhatsAppOrderForm initialState={preset} compact />
          </div>
        </div>
      )}
    </WhatsAppModalContext.Provider>
  );
}
