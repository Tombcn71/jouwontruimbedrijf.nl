/**
 * Eerlijke prijzen: marktprijs (links) naast onze prijs (rechts), per woningtype, incl. btw.
 * Marktprijzen: Slimster, bijgewerkt 30-11-2026.
 * LET OP: "onze" prijzen hieronder zijn PLACEHOLDERS. Vul hier de echte prijzen in
 * (de prijzen die je in het ontruimAI-dashboard bij Tarieven instelt).
 */
export type PrijsRij = {
  woning: string;
  kamers: string;
  markt: [number, number];
  ons: [number, number];
};

export const PRIJZEN: PrijsRij[] = [
  { woning: "Seniorenwoning", kamers: "1–2 kamers", markt: [200, 600], ons: [250, 450] },
  { woning: "Appartement", kamers: "3 kamers", markt: [500, 850], ons: [550, 750] },
  { woning: "Eengezinswoning", kamers: "3–5 kamers", markt: [550, 2000], ons: [900, 1500] },
  { woning: "Vrijstaand huis of herenhuis", kamers: "5–7 kamers", markt: [1200, 2500], ons: [1500, 2200] },
];

export const euro = (n: number) =>
  "€" + n.toLocaleString("nl-NL", { maximumFractionDigits: 0 });
