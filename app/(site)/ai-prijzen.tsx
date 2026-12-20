"use client";

import { Truck } from "lucide-react";
import { AI_META, AI_PRIJZEN, AI_TABS } from "./ai-prijzen-data";

const euro = (n: number) => "€" + n.toLocaleString("nl-NL", { maximumFractionDigits: 0 });

/** Wat een ontruiming kost per woningtype: onze prijs naast wat de AI van Google zegt. Overal waar we prijzen tonen. */
export function AiPrijzen({ naam, extra, zonderLink }: { naam?: string; extra?: string; zonderLink?: boolean }) {
  const actief = "gemini" as const;
  const tab = AI_TABS.find((t) => t.id === actief)!;
  const gemeten = `Gemeten op ${new Date(AI_META.gemeten).toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" })} met Google AI (${AI_META.gemini}). De vraag is ${AI_META.herhalingen} keer gesteld; de bedragen zijn de mediaan.`;

  return (
    <section className="faq" id="prijzen" aria-labelledby="prijs-kop">
      <h2 id="prijs-kop">Wat kost een woningontruiming{naam ? ` in ${naam}` : ""}?</h2>
      <p style={{ marginTop: 12 }}>
        Steeds meer mensen zoeken in Google, en bovenaan zie je dan de AI-zoekresultaten. Ook als je zoekt wat een ontruiming kost, bijvoorbeeld van een woning van 75 m². Dit antwoordt Google AI op die vraag, met onze prijs ernaast.
        Wij rekenen een eerlijke prijs: inclusief btw, voorrijkosten en afvoer, en de woning wordt bezemschoon opgeleverd. Een veel lagere prijs elders kan betekenen dat de btw er niet bij zit, dat er kosten bijkomen of dat er zwart wordt gewerkt. Deze prijzen zijn voor een normaal gevulde woning. Is jouw woning voller of leger, dan zie je dat terug in je prijs na je foto&apos;s, en die staat vast.
      </p>
      {extra && <p style={{ marginTop: 12 }}>{extra}</p>}

      <div className="mx-auto mt-6 flex w-fit items-center gap-3 rounded-full bg-[#166534] py-2.5 pr-7 pl-3 text-white shadow-sm">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <span className="flex size-11 items-center justify-center rounded-full bg-white"><img src={tab.logo} alt="" className="size-7" /></span>
        <span className="text-2xl font-extrabold tracking-tight sm:text-3xl">Google AI</span>
      </div>

      <div className="mt-5 overflow-hidden rounded-2xl border border-[#bbf7d0]">
        <div className="flex justify-between gap-4 bg-[#f0fdf4] px-4 py-3 text-xs font-bold tracking-wide text-[#166534] uppercase sm:px-5">
          <span>Wat Google AI zegt</span>
          <span>Onze prijs</span>
        </div>
        {AI_PRIJZEN.map((r) => {
          const bereik = r.ai[actief];
          if (!bereik) return null;
          const [lo, hi] = bereik;
          // De balk laat zien hoeveel procent we van het gemiddelde (het midden van het bereik) afzitten:
          // het midden is 50%, de uiteinden zijn 50% onder en 50% boven het gemiddelde.
          const midden = (lo + hi) / 2;
          const verschil = Math.round((r.ons / midden - 1) * 100);
          const plek = Math.min(100, Math.max(0, 50 + verschil));
          return (
            <div key={r.woning} className="border-t border-[#dcfce7] px-4 py-4 even:bg-[#f7fef9] sm:px-5">
              <div className="flex items-baseline justify-between gap-4">
                <p className="font-semibold">
                  {r.woning}
                  <span className="mt-0.5 block text-sm font-normal text-slate-500">
                    Gezocht: &ldquo;wat kost een ontruiming van een woning van {r.m2} m<sup className="text-[0.9em]">2</sup>?&rdquo;
                  </span>
                </p>
                <p className="shrink-0 rounded-full bg-[#166534] px-3.5 py-1 text-lg font-bold text-white">{euro(r.ons)}</p>
              </div>
              <div className="relative mt-9 h-2.5 rounded-full bg-gradient-to-r from-[#bbf7d0] to-[#86efac]">
                <div className="absolute top-1/2 h-5 w-0.5 -translate-x-1/2 -translate-y-1/2 bg-[#166534]/40" style={{ left: "50%" }} aria-hidden="true" />
                <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ left: `${plek}%` }} aria-hidden="true">
                  <Truck className="absolute bottom-full left-1/2 mb-1.5 size-6 -translate-x-1/2 text-[#166534]" strokeWidth={2} />
                  <div className="size-4 rounded-full border-2 border-white bg-[#166534] shadow" />
                </div>
              </div>
              <div className="relative mt-1 h-4 text-xs text-[#15803d]">
                <span className="absolute left-1/2 -translate-x-1/2">gemiddeld</span>
              </div>
              <p className="mt-2 text-sm text-slate-600">
                {tab.label}:{" "}
                <span className="rounded-md bg-[#dcfce7] px-2 py-0.5 font-bold text-[#166534]">
                  {euro(lo)} – {euro(hi)}
                </span>
                {verschil !== 0 && (
                  <span className="ml-2 font-semibold text-[#166534]">
                    · wij: {Math.abs(verschil)}% {verschil < 0 ? "onder" : "boven"} gemiddeld
                  </span>
                )}
              </p>
            </div>
          );
        })}
      </div>

      <details style={{ marginTop: 16 }}>
        <summary>Bekijk de prijzen als tabel</summary>
        <table style={{ width: "100%", marginTop: 10, fontSize: 14, borderCollapse: "collapse" }}>
          <caption style={{ textAlign: "left", fontWeight: 600, paddingBottom: 6 }}>Prijs woningontruiming per woningtype: onze prijs naast Google AI</caption>
          <thead>
            <tr style={{ background: "#f0fdf4", color: "#166534" }}>
              <th style={{ textAlign: "left" }}>Woningtype</th>
              <th style={{ textAlign: "right" }}>Oppervlakte</th>
              <th style={{ textAlign: "right" }}>Onze prijs</th>
              <th style={{ textAlign: "right" }}>Google AI</th>
            </tr>
          </thead>
          <tbody>
            {AI_PRIJZEN.map((r) => (
              <tr key={r.woning} style={{ borderTop: "1px solid #e2e8f0" }}>
                <td>{r.woning}</td>
                <td style={{ textAlign: "right" }}>{r.m2} m²</td>
                <td style={{ textAlign: "right", fontWeight: 700 }}>{euro(r.ons)}</td>
                <td style={{ textAlign: "right", color: "#166534", fontWeight: 600 }}>{r.ai.gemini ? `${euro(r.ai.gemini[0])} – ${euro(r.ai.gemini[1])}` : "–"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
      <p style={{ marginTop: 12, fontSize: 13, color: "#64748b" }}>{gemeten}</p>
      {!zonderLink && (
        <p style={{ marginTop: 8 }}>
          Meer over wat de prijs bepaalt: <a href="/kosten-woningontruiming" style={{ textDecoration: "underline", fontWeight: 600 }}>kosten woningontruiming</a>.
        </p>
      )}
    </section>
  );
}
