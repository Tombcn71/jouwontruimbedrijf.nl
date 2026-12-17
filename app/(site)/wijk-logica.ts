import { WIJKEN, type Wijk } from "./wijken-data";
import { STEDEN } from "./steden";

export const MIN_WONINGEN_WIJKPAGINA = 500;

export const nl = (n: number) => n.toLocaleString("nl-NL");
export const euroK = (k: number) => "€" + nl(Math.round(k * 1000));

/** Wijken van een stad die een eigen pagina krijgen (genoeg woningen om iets zinnigs te zeggen). */
export function wijkenMetPagina(stadSlug: string): Wijk[] {
  return (WIJKEN[stadSlug] ?? []).filter((w) => w.woningen >= MIN_WONINGEN_WIJKPAGINA);
}

export function wijkBySlug(stadSlug: string, wijkSlug: string): Wijk | undefined {
  return wijkenMetPagina(stadSlug).find((w) => w.slug === wijkSlug);
}

export function alleWijkPaden(): { stad: string; wijk: string }[] {
  return STEDEN.flatMap((s) => wijkenMetPagina(s.slug).map((w) => ({ stad: s.slug, wijk: w.slug })));
}

/** Gemiddelden voor de hele stad, gewogen naar het aantal woningen of inwoners, uit dezelfde CBS-wijken. */
export function stadGemiddelde(stadSlug: string) {
  const ws = (WIJKEN[stadSlug] ?? []).filter((w) => w.woningen > 0);
  const woningen = ws.reduce((a, w) => a + w.woningen, 0);
  const gew = (f: (w: Wijk) => number | null) => {
    let som = 0;
    let n = 0;
    for (const w of ws) {
      const v = f(w);
      if (v == null) continue;
      som += v * w.woningen;
      n += w.woningen;
    }
    return n ? som / n : null;
  };
  const inw = ws.reduce((a, w) => a + (w.inwoners ?? 0), 0);
  const o65 = ws.reduce((a, w) => a + (w.ouder65 ?? 0), 0);
  return {
    woningen,
    meergezins: gew((w) => w.meergezins),
    eengezins: gew((w) => w.eengezins),
    huur: gew((w) => w.huur),
    koop: gew((w) => w.koop),
    corporatie: gew((w) => w.corporatie),
    woz: gew((w) => w.woz),
    ouder65: inw ? (o65 / inw) * 100 : null,
  };
}

export const pct65 = (w: Wijk) => (w.inwoners && w.ouder65 != null ? Math.round((w.ouder65 / w.inwoners) * 100) : null);

/** Tekst per wijk, volledig afgeleid van de CBS-cijfers. Geen eigen aannames over de wijk. */
export function wijkAlineas(stadNaam: string, stadSlug: string, w: Wijk, corporaties?: string[]): string[] {
  const g = stadGemiddelde(stadSlug);
  const p: string[] = [];
  p.push(
    `${w.naam} is een wijk in ${stadNaam}. Hieronder staan de cijfers van het CBS over de woningen en de bewoners, en wat ze betekenen voor een ontruiming.`,
  );
  if (w.meergezins != null && w.eengezins != null) {
    if (w.meergezins >= 60) {
      p.push(`${w.meergezins}% van de woningen in ${w.naam} is een meergezinswoning, zoals een appartement of flat${g.meergezins != null ? ` (in heel ${stadNaam}: ${Math.round(g.meergezins)}%)` : ""}. Bij een flat bepalen de verdieping en de lift hoeveel tijd een ontruiming kost. Op je foto's zien we dat meteen, en de prijs houdt er rekening mee.`);
    } else if (w.eengezins >= 60) {
      p.push(`${w.eengezins}% van de woningen in ${w.naam} is een eengezinswoning${g.eengezins != null ? ` (in heel ${stadNaam}: ${Math.round(g.eengezins)}%)` : ""}. Bij een eengezinswoning is er vaak een zolder, een berging of een tuinschuur. Neem die mee in je foto's, want ze tellen mee in de prijs.`);
    } else {
      p.push(`In ${w.naam} is het een mix: ${w.eengezins}% eengezinswoningen en ${w.meergezins}% meergezinswoningen. Per woning bekijken we dus of er een lift is, en of er een zolder of berging is.`);
    }
  }
  if (w.huur != null && w.koop != null) {
    const corp = w.corporatie != null && w.corporatie >= 25 ? ` Daarvan is ${w.corporatie}% van de woningen in bezit van een woningcorporatie${corporaties?.length ? `, zoals ${corporaties.slice(0, 3).join(", ")}` : ""}.` : "";
    p.push(`${w.huur}% van de woningen in ${w.naam} is een huurwoning en ${w.koop}% is een koopwoning.${corp} Bij een huurwoning moet je de woning leeg opleveren aan de verhuurder, en bij een koopwoning vaak aan de nieuwe eigenaar. Plan de ontruiming daarom ruim voor de opleverdatum.`);
  }
  const o = pct65(w);
  if (o != null) {
    const vergelijk = g.ouder65 != null ? ` In heel ${stadNaam} is dat ${Math.round(g.ouder65)}%.` : "";
    if (o >= 22) p.push(`${o}% van de inwoners van ${w.naam} is 65 jaar of ouder.${vergelijk} In zo'n wijk komen een verhuizing naar een kleinere woning of zorginstelling en het leeghalen van een woning na een overlijden vaker voor.`);
    else p.push(`${o}% van de inwoners van ${w.naam} is 65 jaar of ouder.${vergelijk}`);
  }
  if (w.ouderBouwjaar != null) {
    p.push(w.ouderBouwjaar >= 98 ? `Vrijwel alle woningen in ${w.naam} zijn meer dan tien jaar geleden gebouwd.` : `In ${w.naam} is ${100 - w.ouderBouwjaar}% van de woningen in de afgelopen tien jaar gebouwd.`);
  }
  return p;
}

export function wijkFaq(stadNaam: string, w: Wijk): { q: string; a: string }[] {
  const f: { q: string; a: string }[] = [
    { q: `Werken jullie ook in ${w.naam}?`, a: `Ja, we werken in heel ${stadNaam}, ook in ${w.naam}. Vul je adres in bij de aanvraag, dan zie je meteen of het kan.` },
    { q: `Wat voor woningen staan er in ${w.naam}?`, a: w.meergezins != null && w.eengezins != null ? `Volgens het CBS is ${w.meergezins}% van de woningen in ${w.naam} een meergezinswoning (appartement of flat) en ${w.eengezins}% een eengezinswoning.` : `Zie de cijfers op deze pagina, van het CBS.` },
    { q: `Wat kost een woningontruiming in ${w.naam}?`, a: "Dat hangt af van de hoeveelheid spullen. Op deze pagina zie je de richtprijzen per woningtype. Met foto's van jouw woning zie je binnen 1 minuut je eigen prijs." },
  ];
  if (w.meergezins != null && w.meergezins >= 40) f.push({ q: `Maakt een lift uit voor de prijs in ${w.naam}?`, a: "Ja. Met een lift gaat het sneller dan met alleen een trap. Je geeft dat aan bij je foto's, en de prijs houdt er rekening mee." });
  if (w.huur != null && w.huur >= 40) f.push({ q: `Kunnen jullie de woning bezemschoon opleveren aan de verhuurder?`, a: "Ja, een bezemschone oplevering zit in de prijs. Wat jouw verhuurder verder vraagt, controleer je in je huurcontract." });
  f.push({ q: "Moet ik zelf aanwezig zijn?", a: "Dat spreken we af bij de boeking. Veel mensen komen bij de start of bij de oplevering, maar het hoeft niet." });
  return f;
}
