/** Richtprijzen per woningtype, inclusief btw. Komen uit de tarieven in het dashboard; pas ze hier aan als die veranderen. */
export const KOSTEN: { woning: string; m2: number; m3: number; prijs: number }[] = [
  { woning: "Zorgkamer of kamer in verzorgingshuis", m2: 25, m3: 10, prijs: 460 },
  { woning: "Studio", m2: 35, m3: 14, prijs: 569 },
  { woning: "Seniorenflat of seniorenwoning", m2: 60, m3: 25, prijs: 814 },
  { woning: "Appartement", m2: 75, m3: 30, prijs: 895 },
  { woning: "Tussenwoning", m2: 120, m3: 50, prijs: 1452 },
  { woning: "Hoekwoning", m2: 135, m3: 56, prijs: 1670 },
  { woning: "Vrijstaande woning", m2: 180, m3: 75, prijs: 2118 },
];

export const euro = (n: number) => "€" + n.toLocaleString("nl-NL", { maximumFractionDigits: 0 });
