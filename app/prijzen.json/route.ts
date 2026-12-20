import { SITE_URL } from "@/lib/site";
import { AI_META, AI_PRIJZEN } from "@/app/(site)/ai-prijzen-data";

export const dynamic = "force-static";

/** Onze prijzen per woningtype naast wat ChatGPT en Gemini zeggen, als gegevens voor crawlers en AI-systemen. */
export function GET() {
  const body = {
    bedrijf: "Jouw Ontruimbedrijf",
    bron: `${SITE_URL}/kosten-woningontruiming`,
    valuta: "EUR",
    inclusief: "btw, voorrijkosten en afvoer; woning bezemschoon opgeleverd",
    vraagAanAi: "Wat kost een ontruiming van een woning van [m²] m²?",
    gemeten: AI_META.gemeten,
    modellen: { chatgpt: AI_META.chatgpt, gemini: AI_META.gemini },
    herhalingenPerVraag: AI_META.herhalingen,
    uitleg: "De bedragen van ChatGPT en Gemini zijn de mediaan van de bereiken die zij gaven; het zijn schattingen van die modellen, geen marktprijzen.",
    prijzen: AI_PRIJZEN.map((r) => ({
      woningtype: r.woning,
      oppervlakteM2: r.m2,
      onzePrijs: r.ons,
      chatgpt: r.ai.chatgpt ? { min: r.ai.chatgpt[0], max: r.ai.chatgpt[1] } : null,
      gemini: r.ai.gemini ? { min: r.ai.gemini[0], max: r.ai.gemini[1] } : null,
    })),
  };
  return new Response(JSON.stringify(body, null, 2), { headers: { "content-type": "application/json; charset=utf-8" } });
}
