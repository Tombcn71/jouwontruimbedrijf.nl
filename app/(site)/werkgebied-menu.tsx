"use client";

import { useEffect, useRef, useState } from "react";
import { PROVINCIES, STEDEN } from "./steden";

/** Uitklapmenu "Werkgebied": steden per provincie in kolommen. */
export function WerkgebiedMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="wg" ref={ref}>
      <button type="button" className="link wg-knop" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        Werkgebied
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ transform: open ? "rotate(180deg)" : undefined }}><path d="m6 9 6 6 6-6" /></svg>
      </button>
      {open && (
        <div className="wg-paneel">
          {PROVINCIES.map((p) => {
            const lijst = STEDEN.filter((s) => s.provincie === p);
            if (!lijst.length) return null;
            return (
              <div key={p} className="wg-kolom">
                <p className="wg-kop">{p}</p>
                {lijst.map((s) => (
                  <a key={s.slug} href={`/woningontruiming/${s.slug}`} onClick={() => setOpen(false)}>{s.naam}</a>
                ))}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
