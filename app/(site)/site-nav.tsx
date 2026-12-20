"use client";

import { useEffect, useRef, useState } from "react";
import { WerkgebiedMenu } from "./werkgebied-menu";
import { PROVINCIES, STEDEN } from "./steden";

type Link = { href: string; titel: string };
type Prov = { naam: string; href: string };

const Chevron = ({ open }: { open: boolean }) => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ transform: open ? "rotate(180deg)" : undefined }}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const Phone = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

/** Uitklapmenu "Diensten" voor de computer: twee kolommen. */
function DienstenMenu({ diensten, extra }: { diensten: Link[]; extra: Link[] }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(false);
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
        Diensten <Chevron open={open} />
      </button>
      {open && (
        <div className="wg-paneel">
          <div className="wg-kolom" style={{ minWidth: 240 }}>
            <p className="wg-kop">Ontruimen</p>
            {diensten.map((d) => (
              <a key={d.href} href={d.href} onClick={() => setOpen(false)}>{d.titel}</a>
            ))}
          </div>
          <div className="wg-kolom" style={{ minWidth: 200 }}>
            <p className="wg-kop" style={{ whiteSpace: "nowrap" }}>Extra werkzaamheden</p>
            {extra.map((d) => (
              <a key={d.href} href={d.href} onClick={() => setOpen(false)}>{d.titel}</a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/** Menu bovenaan: op de computer uitklapmenu's, op een telefoon een hamburgermenu. */
export function SiteNav({ diensten, extra, provincies, telefoon, telefoonTekst, faq }: {
  diensten: Link[];
  extra: Link[];
  provincies: Prov[];
  telefoon: string;
  telefoonTekst: string;
  faq?: boolean;
}) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="sn">
      {/* Computer */}
      <div className="sn-desk">
        <DienstenMenu diensten={diensten} extra={extra} />
        <WerkgebiedMenu />
        <a className="link sn-link" href="/werkwijze">Werkwijze</a>
        {faq && <a className="link sn-link" href="#faq">FAQ</a>}
        <a className="tel" href={`tel:${telefoon}`}><Phone />{telefoonTekst}</a>
      </div>

      {/* Telefoon */}
      <div className="sn-mob">
        <a className="sn-bel" href={`tel:${telefoon}`} aria-label={`Bel ${telefoonTekst}`}><Phone size={18} /></a>
        <button type="button" className="sn-burger" aria-label={open ? "Menu sluiten" : "Menu openen"} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          {open ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
          )}
        </button>
      </div>

      {open && (
        <div className="sn-paneel" role="dialog" aria-label="Menu">
          <p className="sn-kop">Diensten</p>
          {diensten.map((d) => <a key={d.href} href={d.href} onClick={() => setOpen(false)}>{d.titel}</a>)}
          <p className="sn-kop">Extra werkzaamheden</p>
          {extra.map((d) => <a key={d.href} href={d.href} onClick={() => setOpen(false)}>{d.titel}</a>)}
          <p className="sn-kop">Werkgebied</p>
          {PROVINCIES.map((prov) => {
            const lijst = STEDEN.filter((st) => st.provincie === prov);
            if (!lijst.length) return null;
            return (
              <div key={prov}>
                <p className="sn-sub">{prov}</p>
                <div className="sn-steden">
                  {lijst.map((st) => <a key={st.slug} href={`/woningontruiming/${st.slug}`} onClick={() => setOpen(false)}>{st.naam}</a>)}
                </div>
              </div>
            );
          })}
          <a href="/werkgebied" onClick={() => setOpen(false)}>Alle steden en wijken</a>
          <p className="sn-kop">Meer</p>
          <a href="/werkwijze" onClick={() => setOpen(false)}>Werkwijze</a>
          <a className="sn-paneel-tel" href={`tel:${telefoon}`}><Phone size={16} /> Bel {telefoonTekst}</a>
        </div>
      )}
    </div>
  );
}
