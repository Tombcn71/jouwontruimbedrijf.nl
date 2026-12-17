"use client";

import { useState } from "react";
import { Truck } from "lucide-react";
import { AI_PRIJZEN, AI_TABS, type AiNaam } from "./ai-prijzen-data";

const euro = (n: number) => "€" + n.toLocaleString("nl-NL", { maximumFractionDigits: 0 });

/** Twee tabbladen (ChatGPT / Gemini): wat zij zeggen per woningtype, met onze prijs erin. */
export function AiPrijzen() {
  const [actief, setActief] = useState<AiNaam>("chatgpt");
  const tab = AI_TABS.find((t) => t.id === actief)!;

  return (
    <section className="mx-auto max-w-3xl px-5 py-14" id="prijzen">
      <p className="text-center text-xs font-semibold tracking-[0.2em] text-[#166534] uppercase">Eerlijke prijzen</p>
      <h2 className="mt-2 text-center text-3xl font-bold tracking-tight sm:text-4xl">Wat kost een ontruiming echt?</h2>
      <p className="mx-auto mt-3 max-w-xl text-center text-slate-600">
        Steeds meer mensen vragen het aan ChatGPT of Gemini. Dit zeggen zij, met onze prijs ernaast. De inhoud van de
        woning (m<sup className="text-[0.9em] font-semibold">3</sup>) bepaalt de prijs meer dan de grootte (m<sup className="text-[0.9em] font-semibold">2</sup>).
      </p>

      <div role="tablist" aria-label="Kies een AI-assistent" className="mx-auto mt-8 flex w-fit gap-1 rounded-full bg-slate-100 p-1">
        {AI_TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={t.id === actief}
            onClick={() => setActief(t.id)}
            className={`flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
              t.id === actief ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={t.logo} alt="" className="size-5" />
            {t.label}
          </button>
        ))}
      </div>

      <div role="tabpanel" className="mt-6 overflow-hidden rounded-2xl border border-slate-200">
        <div className="flex justify-between gap-4 bg-slate-50 px-4 py-3 text-xs font-semibold text-slate-500 sm:px-5">
          <span>Wat {tab.label} zegt</span>
          <span className="text-[#166534]">Onze prijs</span>
        </div>
        {AI_PRIJZEN.map((r) => {
          const [lo, hi] = r.ai[actief];
          // De balk is het bereik (laagste tot hoogste prijs); onze stip staat op onze prijs daarbinnen.
          const plek = Math.min(100, Math.max(0, ((r.ons - lo) / (hi - lo)) * 100));
          return (
            <div key={r.woning} className="border-t border-slate-200 px-4 py-4 sm:px-5">
              <div className="flex items-baseline justify-between gap-4">
                <p className="font-semibold">
                  {r.woning}
                  <span className="block text-sm font-normal text-slate-500">
                    {r.m2} m<sup className="text-[0.9em] font-semibold">2</sup> woning · {r.m3} m<sup className="text-[0.9em] font-semibold">3</sup> inhoud
                  </span>
                </p>
                <p className="shrink-0 text-lg font-bold text-[#166534]">{euro(r.ons)}</p>
              </div>
              <div className="relative mt-9 h-2.5 rounded-full bg-slate-300">
                <div className="absolute top-1/2 h-5 w-0.5 -translate-x-1/2 -translate-y-1/2 bg-slate-500/70" style={{ left: "50%" }} aria-hidden="true" />
                <div
                  className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${plek}%` }}
                  aria-hidden="true"
                >
                  <Truck className="absolute bottom-full left-1/2 mb-1.5 size-6 -translate-x-1/2 text-[#166534]" strokeWidth={2} />
                  <div className="size-4 rounded-full border-2 border-white bg-[#166534] shadow" />
                </div>
              </div>
              <div className="relative mt-1 h-4 text-xs text-slate-500">
                <span className="absolute left-1/2 -translate-x-1/2">gemiddeld</span>
              </div>
              <p className="mt-1 text-sm text-slate-600">
                {tab.label}: {euro(lo)} – {euro(hi)}
              </p>
            </div>
          );
        })}
      </div>
      <p className="mx-auto mt-3 max-w-xl text-center text-sm text-slate-600">Lage bedragen zijn vaak zonder btw, voorrijkosten of afvoer. Bij ons zit dat in de prijs. Alle bedragen zijn richtprijzen, inclusief btw.</p>
    </section>
  );
}
