import { KOSTEN } from "./kosten-data";
import meting from "./data/ai-meting.json";

/**
 * Prijzen per woningtype naast wat ChatGPT en Gemini zeggen.
 * Onze prijzen komen uit kosten-data.ts (de tarieven). De antwoorden van de AI's komen uit data/ai-meting.json,
 * gemeten met scripts/meet-ai-prijzen.mjs: dezelfde korte vraag per oppervlakte (zonder onze naam of prijzen), vijf keer gesteld, mediaan.
 */
export type AiNaam = "chatgpt" | "gemini";

export type PrijsRij = { woning: string; m2: number; m3: number; ons: number; ai: Partial<Record<AiNaam, [number, number]>> };

/** De AI van Google (Gemini) staat voorop, ChatGPT is het tweede tabblad. Voor bezoekers heet Gemini hier Google AI. */
export const AI_TABS: { id: AiNaam; label: string; logo: string }[] = [
  { id: "gemini", label: "Google AI", logo: "/logos/gemini.svg" },
  { id: "chatgpt", label: "ChatGPT", logo: "/logos/chatgpt.svg" },
];

const perM2 = new Map(meting.rijen.map((r) => [r.m2, r.ai as Partial<Record<AiNaam, [number, number]>>]));

export const AI_PRIJZEN: PrijsRij[] = KOSTEN.map((k) => ({ woning: k.woning, m2: k.m2, m3: k.m3, ons: k.prijs, ai: perM2.get(k.m2) ?? {} }));

export const AI_META = {
  gemeten: meting.gemeten,
  chatgpt: meting.modellen.chatgpt,
  gemini: meting.modellen.gemini,
  herhalingen: meting.herhalingen,
};

export const AI_GEMETEN_TEKST = `Gemeten op ${new Date(meting.gemeten).toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" })} met Gemini, de AI van Google (${meting.modellen.gemini}), en ChatGPT (${meting.modellen.chatgpt}). Elke vraag is ${meting.herhalingen} keer gesteld; de bedragen zijn de mediaan.`;
