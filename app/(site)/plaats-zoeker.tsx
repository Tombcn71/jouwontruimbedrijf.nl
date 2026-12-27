"use client";

import { useEffect, useMemo, useState } from "react";

export type ZoekItem = { label: string; sub: string; href: string };
export type ProvincieLijst = { naam: string; href: string; steden: { naam: string; href: string }[] };

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

/** "Zoek uw plaats": een zoekveld voor steden, wijken en dorpen, met daaronder alle steden per provincie (inklapbaar). */
export function PlaatsZoeker({ provincies }: { provincies: ProvincieLijst[] }) {
  const [q, setQ] = useState("");
  const [items, setItems] = useState<ZoekItem[]>([]);
  const [geladen, setGeladen] = useState(false);
  // De lijst met alle plaatsen laden we pas als iemand het zoekveld gebruikt, zodat de pagina snel blijft.
  useEffect(() => {
    if (!geladen) return;
    let weg = false;
    fetch("/plaatsen.json")
      .then((r) => r.json())
      .then((l: [string, string, string][]) => { if (!weg) setItems(l.map(([label, sub, href]) => ({ label, sub, href }))); })
      .catch(() => {});
    return () => { weg = true; };
  }, [geladen]);
  const resultaten = useMemo(() => {
    const n = norm(q.trim());
    if (n.length < 2) return [];
    const start = items.filter((i) => norm(i.label).startsWith(n));
    const bevat = items.filter((i) => !norm(i.label).startsWith(n) && norm(i.label).includes(n));
    return [...start, ...bevat].slice(0, 8);
  }, [q, items]);

  return (
    <section className="faq" aria-labelledby="plaats-kop" id="plaats">
      <h2 id="plaats-kop">Zoek uw plaats</h2>
      <p style={{ marginTop: 12 }}>
        Wij halen woningen leeg in Zuid-Holland, Noord-Holland en Utrecht. Typ je stad, wijk of dorp, of kies hieronder je provincie.
      </p>

      <div style={{ position: "relative", marginTop: 16 }}>
        <label htmlFor="plaats-zoek" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>
          Zoek je stad, wijk of dorp
        </label>
        <input
          id="plaats-zoek"
          type="search"
          autoComplete="off"
          placeholder="Zoek uw stad, wijk of dorp…"
          value={q}
          onFocus={() => setGeladen(true)}
          onChange={(e) => { setGeladen(true); setQ(e.target.value); }}
          style={{ width: "100%", border: "1px solid #cbd5e1", borderRadius: 14, padding: "14px 18px", fontSize: 16, outlineColor: "#166534" }}
        />
        {q.trim().length >= 2 && (
          <div style={{ marginTop: 8, border: "1px solid #e2e8f0", borderRadius: 14, overflow: "hidden", background: "#fff" }}>
            {resultaten.length > 0 ? (
              resultaten.map((r) => (
                <a key={`${r.label}|${r.sub}`} href={r.href} style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "12px 18px", textDecoration: "none", color: "inherit", borderTop: "1px solid #f1f5f9" }}>
                  <strong>{r.label}</strong>
                  <span style={{ color: "#64748b", fontSize: 14 }}>{r.sub}</span>
                </a>
              ))
            ) : (
              <p style={{ padding: "12px 18px", color: "#64748b" }}>
                Geen plaats gevonden. Vul je adres in bij de aanvraag, dan zie je meteen of we er komen.
              </p>
            )}
          </div>
        )}
      </div>

      <div style={{ marginTop: 18 }}>
        {provincies.map((p) => (
          <details key={p.naam}>
            <summary>
              {p.naam} <span style={{ color: "#64748b", fontWeight: 400 }}>({p.steden.length} steden)</span>
            </summary>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))", gap: 10, marginTop: 14 }}>
              {p.steden.map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  style={{ display: "block", textAlign: "center", border: "1px solid #bbf7d0", background: "#f0fdf4", color: "#14532d", borderRadius: 999, padding: "9px 14px", textDecoration: "none", fontSize: 15, fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}
                >
                  {s.naam}
                </a>
              ))}
            </div>
            <p style={{ marginTop: 12, fontSize: 14 }}>
              <a href={p.href} style={{ textDecoration: "underline" }}>Alles over {p.naam}</a>
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
