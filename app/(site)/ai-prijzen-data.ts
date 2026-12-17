/**
 * Prijzen per woningtype (incl. btw): wat ChatGPT en Gemini zeggen naast onze prijs.
 *
 * LET OP: DUMMY-GEGEVENS. De antwoorden van ChatGPT zijn de bereiken uit de beoordeling die Tom plakte
 * (met onze prijzen erin, dus niet neutraal); de Gemini-bereiken zijn verzonnen. Vervang beide door echte,
 * herhaald gemeten antwoorden op een neutrale vraag voordat dit live gaat. Onze prijzen komen uit de
 * tarieven in het dashboard (voorrijkosten €100, afvoer €100 per rit, €45 per uur per man).
 */
export type AiNaam = "chatgpt" | "gemini";

export type PrijsRij = {
  woning: string;
  m2: number;
  m3: number;
  ons: number;
  ai: Record<AiNaam, [number, number]>;
};

export const AI_TABS: { id: AiNaam; label: string; logo: string }[] = [
  { id: "chatgpt", label: "ChatGPT", logo: "/logos/chatgpt.svg" },
  { id: "gemini", label: "Gemini", logo: "/logos/gemini.svg" },
];

export const AI_PRIJZEN: PrijsRij[] = [
  { woning: "Zorgkamer / verzorgingshuis", m2: 25, m3: 10, ons: 460, ai: { chatgpt: [250, 750], gemini: [300, 800] } },
  { woning: "Studio", m2: 35, m3: 14, ons: 569, ai: { chatgpt: [350, 750], gemini: [350, 850] } },
  { woning: "Seniorenflat", m2: 60, m3: 25, ons: 814, ai: { chatgpt: [650, 1250], gemini: [600, 1300] } },
  { woning: "Appartement", m2: 75, m3: 30, ons: 895, ai: { chatgpt: [650, 1250], gemini: [700, 1400] } },
  { woning: "Tussenwoning", m2: 120, m3: 50, ons: 1452, ai: { chatgpt: [1000, 1800], gemini: [1100, 2000] } },
  { woning: "Hoekwoning", m2: 135, m3: 56, ons: 1670, ai: { chatgpt: [1500, 2500], gemini: [1400, 2600] } },
  { woning: "Vrijstaande woning", m2: 180, m3: 75, ons: 2118, ai: { chatgpt: [1400, 2800], gemini: [1500, 3000] } },
];
