import type { WijkLink } from "./wijken";
import { wijkCijfers, wijkPrijsZin } from "./wijk-data";
import { VERHALEN } from "./teksten/wijken/verhalen";


/** Korte, eerlijke tekst per wijk: alleen dat we er woningen ontruimen en hoe het werkt. */
export function wijkTekst(stad: string, w: WijkLink, stadSlug?: string) {
  const verhaal = stadSlug ? VERHALEN[`${stadSlug}/${w.slug}`] : undefined;
  const cijfers = stadSlug ? wijkCijfers(stadSlug, w.slug, w.naam, !verhaal) : null;
  return {
    paragrafen: [cijfers, verhaal].filter((x): x is string => !!x),
    intro: (cijfers || verhaal) ? [cijfers, verhaal].filter(Boolean).join(" ") : `Moet een woning in ${w.naam} in ${stad} leeg? Wij halen woningen leeg in heel ${stad}, dus ook in ${w.naam}. Je maakt een paar foto's van de kamers die leeg moeten, onze AI herkent de spullen en rekent het volume uit, en binnen 1 minuut zie je je prijs. Past die bij je, dan kies je direct een datum. Er hoeft niemand langs te komen.`,
    faq: [
      { q: `Werken jullie ook in ${w.naam}?`, a: `Ja, we werken in heel ${stad}, ook in ${w.naam}. Vul je adres in bij de aanvraag, dan zie je meteen of het kan.` },
      { q: `Wat kost een woningontruiming in ${w.naam}?`, a: `${(stadSlug && wijkPrijsZin(stadSlug, w.slug, w.naam)) ?? "Dat hangt af van de hoeveelheid spullen."} Met foto's van jouw woning zie je binnen 1 minuut je eigen prijs, en die staat vast.` },
      { q: "Moet ik zelf aanwezig zijn?", a: "Dat spreken we af bij de boeking. Veel mensen komen bij de start of bij de oplevering, maar het hoeft niet." },
    ],
  };
}
