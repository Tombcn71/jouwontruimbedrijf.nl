/** Prijs per woningtype voor een normaal gevulde woning, inclusief btw: precies wat de offerte uitrekent met de tarieven in het dashboard (m3 = aangenomen inboedel). Wijzig je de tarieven, reken dan opnieuw. */
export const KOSTEN: { woning: string; m2: number; m3: number; prijs: number }[] = [
  { woning: "Zorgkamer of kamer in verzorgingshuis", m2: 25, m3: 10, prijs: 473 },
  { woning: "Studio", m2: 35, m3: 14, prijs: 618 },
  { woning: "Seniorenflat of seniorenwoning", m2: 60, m3: 25, prijs: 943 },
  { woning: "Appartement", m2: 75, m3: 30, prijs: 1052 },
  { woning: "Tussenwoning", m2: 120, m3: 50, prijs: 1720 },
  { woning: "Hoekwoning", m2: 135, m3: 56, prijs: 2009 },
  { woning: "Vrijstaande woning", m2: 180, m3: 75, prijs: 2533 },
];

export const euro = (n: number) => "€" + n.toLocaleString("nl-NL", { maximumFractionDigits: 0 });
