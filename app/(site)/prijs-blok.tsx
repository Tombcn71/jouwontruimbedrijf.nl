"use client";

import { useState } from "react";
import { KOSTEN, euro } from "./kosten-data";

/** Prijs bij een aantal m³: lineair tussen de woningtypes in de tabel. Alleen een indicatie. */
function prijsBij(m3: number): number {
  const pts = KOSTEN.map((k) => [k.m3, k.prijs] as const);
  if (m3 <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) {
    if (m3 <= pts[i][0]) {
      const [x0, y0] = pts[i - 1];
      const [x1, y1] = pts[i];
      return Math.round((y0 + ((m3 - x0) / (x1 - x0)) * (y1 - y0)) / 5) * 5;
    }
  }
  return pts[pts.length - 1][1];
}

/** Staafdiagram met de prijs per woningtype, en een rekenhulp per m³. */
export function PrijsBlok({ naam }: { naam?: string }) {
  const min = KOSTEN[0].m3;
  const max = KOSTEN[KOSTEN.length - 1].m3;
  const [m3, setM3] = useState(30);
  const top = KOSTEN[KOSTEN.length - 1].prijs;

  return (
    <section className="faq" aria-labelledby="prijs-kop">
      <h2 id="prijs-kop">Prijzen{naam ? ` voor een ontruiming in ${naam}` : ""}</h2>
      <p style={{ marginTop: 12 }}>
        Alle bedragen zijn inclusief btw, voorrijkosten en afvoer, bezemschoon opgeleverd, voor een woning met een gemiddelde inboedel. Wat het bij jou wordt, hangt af van wat er in jouw woning staat.
      </p>

      <div role="img" aria-label="Staafdiagram: prijs per woningtype" style={{ marginTop: 14 }}>
        {KOSTEN.map((k) => (
          <div key={k.woning} style={{ display: "grid", gridTemplateColumns: "minmax(120px,210px) 1fr", gap: 10, alignItems: "center", margin: "7px 0" }}>
            <span style={{ fontSize: 14 }}>{k.woning}</span>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ height: 20, width: `${(k.prijs / top) * 100}%`, background: "#166534", borderRadius: 4 }} />
              <span style={{ fontSize: 13, fontWeight: 600, whiteSpace: "nowrap" }}>{euro(k.prijs)}</span>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 22, border: "1px solid #e2e8f0", borderRadius: 14, padding: "16px 18px" }}>
        <h3 style={{ fontSize: 17, fontWeight: 700 }}>Reken zelf: hoeveel spullen heb je?</h3>
        <label htmlFor="m3" style={{ display: "block", marginTop: 8, fontSize: 14 }}>
          Hoeveelheid inboedel: <strong>{m3} m³</strong>
        </label>
        <input id="m3" type="range" min={min} max={max} value={m3} onChange={(e) => setM3(Number(e.target.value))} style={{ width: "100%", accentColor: "#166534", marginTop: 6 }} />
        <p style={{ marginTop: 8, fontSize: 22, fontWeight: 800, color: "#166534" }}>circa {euro(prijsBij(m3))}</p>
        <p style={{ fontSize: 13, color: "#64748b" }}>
          Een indicatie, berekend tussen de woningtypes in. Met foto&apos;s van jouw woning zie je je eigen prijs.
        </p>
      </div>

      <details style={{ marginTop: 16 }}>
        <summary>Bekijk de prijzen als tabel</summary>
        <table style={{ width: "100%", marginTop: 10, fontSize: 14, borderCollapse: "collapse" }}>
          <caption style={{ textAlign: "left", fontWeight: 600, paddingBottom: 6 }}>Prijs woningontruiming per woningtype (incl. btw)</caption>
          <thead>
            <tr><th style={{ textAlign: "left" }}>Woningtype</th><th style={{ textAlign: "right" }}>Oppervlakte</th><th style={{ textAlign: "right" }}>Inboedel</th><th style={{ textAlign: "right" }}>Prijs</th></tr>
          </thead>
          <tbody>
            {KOSTEN.map((k) => (
              <tr key={k.woning} style={{ borderTop: "1px solid #e2e8f0" }}>
                <td>{k.woning}</td><td style={{ textAlign: "right" }}>{k.m2} m²</td><td style={{ textAlign: "right" }}>{k.m3} m³</td><td style={{ textAlign: "right", fontWeight: 600 }}>{euro(k.prijs)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </section>
  );
}
