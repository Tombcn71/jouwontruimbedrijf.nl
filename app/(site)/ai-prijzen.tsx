"use client";

import { Truck } from "lucide-react";
import { AI_META, AI_PRIJZEN, AI_TABS } from "./ai-prijzen-data";

const Mach = ({ n }: { n: 2 | 3 }) => (
  <>m<sup style={{ fontSize: "0.9em", fontWeight: 700, lineHeight: 0, position: "relative", top: "-0.4em", verticalAlign: "baseline" }}>{n}</sup></>
);

const euro = (n: number) => "€" + n.toLocaleString("nl-NL", { maximumFractionDigits: 0 });

/** Wat een ontruiming kost per woningtype: onze prijs naast wat de AI van Google zegt. Overal waar we prijzen tonen. */
export function AiPrijzen({ naam, extra, zonderLink }: { naam?: string; extra?: string; zonderLink?: boolean }) {
  const actief = "gemini" as const;
  const tab = AI_TABS.find((t) => t.id === actief)!;
  const gemeten = new Date(AI_META.gemeten).toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" });

  return (
    <section data-nosnippet="" className="faq" id="prijzen" aria-labelledby="prijs-kop">
      <h2 id="prijs-kop">Wat kost een woningontruiming{naam ? ` in ${naam}` : ""}?</h2>
      <p style={{ marginTop: 12 }}>
        De meeste mensen zoeken in Google en zien bovenaan de AI-zoekresultaten. Wij zitten bewust op het gemiddelde: een eerlijke prijs, inclusief btw. Wij rekenen op <strong>volume: kubieke meters (<Mach n={3} />)</strong>. De prijzen in het voorbeeld zijn voor een normaal gevulde woning. Na je foto&apos;s zie je hoeveel <Mach n={3} /> jouw woning heeft: meer inboedel is een hogere prijs, minder een lagere. Die prijs staat vast.
      </p>
      {extra && <p style={{ marginTop: 12 }}>{extra.replace(/^De prijs hangt af van de hoeveelheid spullen in kubieke meters\.\s*/, "")}</p>}

      <div className="mt-6 flex items-center gap-3">
        <svg width="40" height="40" viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
          <path d="M12 0C12.7 6.4 17.6 11.3 24 12C17.6 12.7 12.7 17.6 12 24C11.3 17.6 6.4 12.7 0 12C6.4 11.3 11.3 6.4 12 0Z" fill="#4285F4" />
        </svg>
        <span className="text-2xl font-medium tracking-tight text-[#1f1f1f]">AI Overview</span>
      </div>

      <div className="mt-5">
        <div className="flex justify-between gap-4 px-1 pb-1 text-xs font-bold tracking-wide text-[#166534] uppercase">
          <span>Wat de AI Overview zegt</span>
          <span></span>
        </div>
        {AI_PRIJZEN.map((r, idx) => {
          const bereik = r.ai[actief];
          if (!bereik) return null;
          const [lo, hi] = bereik;
          // De balk laat zien hoeveel procent we van het gemiddelde (het midden van het bereik) afzitten:
          // het midden is 50%, de uiteinden zijn 50% onder en 50% boven het gemiddelde.
          const midden = (lo + hi) / 2;
          const verschil = Math.round((r.ons / midden - 1) * 100);
          const plek = Math.min(100, Math.max(0, 50 + verschil));
          return (
            <div key={r.woning}>
            <div className="my-3 rounded-xl border-2 border-slate-400 bg-white px-4 py-4 shadow-sm sm:px-5">
              <div className="flex items-baseline justify-between gap-4">
                <p className="font-semibold">
                  <span className="text-lg">{r.woning}</span>
                  <span className="mt-0.5 block text-sm font-normal text-slate-500">
                    {r.m2} <Mach n={2} /> · heeft gemiddeld{" "}
                    <span className="text-xl font-bold text-[#166534]">{r.m3} <Mach n={3} /> inboedel</span>
                  </span>
                  <span className="mt-1 block text-sm font-normal text-slate-500">
                    Gezocht: &ldquo;wat kost een ontruiming van een woning van {r.m2} <Mach n={2} />?&rdquo;
                  </span>
                </p>
              </div>
              <div className="relative mt-9 h-2.5 rounded-full bg-gradient-to-r from-[#bbf7d0] to-[#86efac]">
                <div className="absolute top-1/2 h-5 w-0.5 -translate-x-1/2 -translate-y-1/2 bg-[#166534]/40" style={{ left: "50%" }} aria-hidden="true" />
                <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ left: `${plek}%` }} aria-hidden="true">
                  <Truck className="absolute bottom-full left-1/2 mb-1.5 size-6 -translate-x-1/2 text-[#166534]" strokeWidth={2} />
                  <div className="size-4 rounded-full border-2 border-white bg-[#166534] shadow" />
                </div>
              </div>
              <div className="relative mt-1.5 h-5 text-xs text-[#15803d]">
                <span className="absolute left-1/2 -translate-x-1/2">gemiddeld</span>
              </div>
              <p className="mt-2 text-sm text-slate-700">
                Google AI zegt:{" "}
                <span className="whitespace-nowrap rounded-md bg-[#dcfce7] px-1.5 py-0.5 text-base font-bold text-[#166534]">{euro(lo)} – {euro(hi)}</span>
                <span className="ml-1 font-semibold text-[#166534]">
                  · {Math.abs(verschil) <= 1 ? "wij rekenen het gemiddelde:" : `wij rekenen ${Math.abs(verschil)}% ${verschil < 0 ? "onder" : "boven"} gemiddeld:`}{" "}
                  <span className="inline-block whitespace-nowrap rounded-full bg-[#166534] px-2.5 py-0.5 text-base font-bold text-white">{euro(r.ons)}</span>
                </span>
              </p>
            </div>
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
                <td style={{ textAlign: "right" }}>{r.m2} <Mach n={2} /></td>
                <td style={{ textAlign: "right", fontWeight: 700 }}>{euro(r.ons)}</td>
                <td style={{ textAlign: "right", color: "#166534", fontWeight: 600 }}>{r.ai.gemini ? `${euro(r.ai.gemini[0])} – ${euro(r.ai.gemini[1])}` : "–"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
      {!zonderLink && (
        <p style={{ marginTop: 8 }}>
          Meer over wat de prijs bepaalt: <a href="/kosten-woningontruiming" style={{ textDecoration: "underline", fontWeight: 600 }}>kosten woningontruiming</a>.
        </p>
      )}
    </section>
  );
}
