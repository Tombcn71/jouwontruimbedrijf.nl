/** Prijs per woningtype voor een normaal gevulde woning, inclusief btw: gelijk aan het gemiddelde (het midden van het bereik) van de echte Google AI Overviews (ai-meting.json). De tarieven in het dashboard zijn daarop afgestemd (m3 = bijbehorende inboedel). Wijzig je een prijs of de tarieven, reken dan opnieuw. */
export const KOSTEN: { woning: string; m2: number; m3: number; prijs: number }[] = [
  { woning: "Zorgkamer", m2: 25, m3: 7, prijs: 475 },
  { woning: "Studio", m2: 35, m3: 10, prijs: 675 },
  { woning: "Flat", m2: 60, m3: 18, prijs: 1000 },
  { woning: "Appartement", m2: 75, m3: 25, prijs: 1210 },
  { woning: "Tussenwoning", m2: 120, m3: 38, prijs: 2000 },
  { woning: "Hoekwoning", m2: 135, m3: 45, prijs: 2100 },
  { woning: "Vrijstaande woning", m2: 180, m3: 55, prijs: 2500 },
];

export const euro = (n: number) => "€" + n.toLocaleString("nl-NL", { maximumFractionDigits: 0 });
