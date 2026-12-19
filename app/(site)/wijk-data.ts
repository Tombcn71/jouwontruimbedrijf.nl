import data from "./data/cbs-wijken.json";
import { KOSTEN, euro } from "./kosten-data";
import bron from "./data/cbs-bron.json";

/** Bronvermelding van de cijfers, met de jaren waaruit ze komen. */
export const CBS_BRON = { tekst: `CBS, Kerncijfers wijken en buurten (bevolking ${bron.bevolking}, woningen ${bron.woningen})`, url: "https://opendata.cbs.nl/", bijgewerkt: bron.bijgewerkt };

/** Cijfers per wijk uit de CBS-statistiek Kerncijfers wijken en buurten (2025). Alle getallen hieronder komen daar rechtstreeks uit. */
type N = number | null;
type Rij = { b?: [string, number][]; bn?: number; i: N; o: N; h: N; e: N; k: N; g: N; d: N; w: number; z: N; eg: N; mg: N; ko: N; hu: N; co: N; nb: N };
const RIJEN = data as unknown as Record<string, Rij>;

const nl = (n: number) => n.toLocaleString("nl-NL");
const hash = (s: string) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
const kies = <T,>(slug: string, salt: number, lijst: T[]): T => lijst[(hash(slug) + salt * 13) % lijst.length];

/** Gemiddelden van de hele stad, gewogen naar het aantal woningen. */
function stadGemiddelde(stad: string) {
  const rijen = Object.entries(RIJEN).filter(([k]) => k.startsWith(stad + "/")).map(([, r]) => r);
  const w = rijen.reduce((a, r) => a + r.w, 0) || 1;
  const gew = (f: (r: Rij) => N) => rijen.reduce((a, r) => a + (f(r) ?? 0) * r.w, 0) / w;
  return { woz: gew((r) => r.z), koop: gew((r) => r.ko), huur: gew((r) => r.hu) };
}

/** Tekst met cijfers uit het CBS voor deze wijk. Geeft null als er geen cijfers zijn. */
export function wijkCijfers(stad: string, slug: string, naam: string, metAfsluiter = true): string | null {
  const r = RIJEN[`${stad}/${slug}`];
  if (!r) return null;
  const s: string[] = [];
  const woningen = nl(r.w);
  const inw = r.i ?? 0;
  s.push(
    inw
      ? kies(slug, 1, [
          `In ${naam} staan ${woningen} woningen en wonen ${nl(inw)} mensen.`,
          `${naam} telt ${woningen} woningen, met ${nl(inw)} inwoners.`,
          `Er staan ${woningen} woningen in ${naam}, waar ${nl(inw)} mensen wonen.`,
        ])
      : `In ${naam} staan ${woningen} woningen.`,
  );
  const buurten = (r.b ?? []).filter(([b]) => b.toLowerCase() !== naam.toLowerCase() && !/Buurt \d{2}/.test(b) && !/omgeving$/i.test(b));
  if ((r.bn ?? 0) > 1 && buurten.length >= 2) {
    const namen = buurten.slice(0, 4).map(([b]) => b);
    const lijst = namen.length > 1 ? `${namen.slice(0, -1).join(", ")} en ${namen[namen.length - 1]}` : namen[0];
    const [grootste, aantal] = buurten[0];
    s.push(
      kies(slug, 6, [
        `Binnen ${naam} liggen ${r.bn} buurten, waaronder ${lijst}. ${grootste} is de grootste, met ${nl(aantal)} woningen.`,
        `${naam} bestaat uit ${r.bn} buurten, onder meer ${lijst}. De meeste woningen staan in ${grootste} (${nl(aantal)}).`,
        `Tot ${naam} horen ${r.bn} buurten, zoals ${lijst}, waarvan ${grootste} het grootst is met ${nl(aantal)} woningen.`,
      ]),
    );
  }
  const koop = r.ko, huur = r.hu;
  if (koop == null || huur == null) { /* geen verdeling bekend */ }
  else if (koop >= 65) s.push(kies(slug, 2, [`Het grootste deel, ${koop}%, is een koopwoning.`, `Koop overheerst: ${koop}% van de woningen is een koopwoning.`]));
  else if (huur >= 65) s.push(kies(slug, 2, [`Huur overheerst: ${huur}% van de woningen is een huurwoning${r.co ? `, ${r.co}% in bezit van een woningcorporatie` : ""}.`, `Het merendeel, ${huur}%, is huur${r.co ? ` en ${r.co}% van alle woningen is van een woningcorporatie` : ""}.`]));
  else if (huur > koop + 10) s.push(kies(slug, 2, [`Er zijn meer huur- dan koopwoningen: ${huur}% huur en ${koop}% koop.`, `Zo'n ${huur}% van de woningen is huur en ${koop}% is koop.`]));
  else if (koop > huur + 10) s.push(kies(slug, 2, [`Er zijn meer koop- dan huurwoningen: ${koop}% koop en ${huur}% huur.`, `Zo'n ${koop}% van de woningen is koop en ${huur}% is huur.`]));
  else s.push(kies(slug, 2, [`Koop en huur houden elkaar in balans: ${koop}% koop en ${huur}% huur.`, `Koop en huur zijn ongeveer gelijk verdeeld (${koop}% koop, ${huur}% huur).`]));
  if (r.mg == null || r.eg == null) { /* geen woningtype bekend */ }
  else if (r.mg >= 80) s.push(kies(slug, 3, [`Het zijn vooral appartementen (${r.mg}% meergezinswoningen).`, `Meergezinswoningen overheersen met ${r.mg}%.`]));
  else if (r.eg >= 80) s.push(kies(slug, 3, [`Het zijn vooral eengezinswoningen (${r.eg}%).`, `Eengezinswoningen overheersen met ${r.eg}%.`]));
  else s.push(kies(slug, 3, [`Eengezinswoningen (${r.eg}%) en appartementen (${r.mg}%) staan er naast elkaar.`, `${r.eg}% eengezinswoningen en ${r.mg}% appartementen.`]));
  const ouderen = Math.round(((r.o ?? 0) / Math.max(inw, 1)) * 100);
  const kinderen = Math.round(((r.k ?? 0) / Math.max(r.h ?? 0, 1)) * 100);
  const een = Math.round(((r.e ?? 0) / Math.max(r.h ?? 0, 1)) * 100);
  if (!inw || !r.h) { /* geen bewonersgegevens */ }
  else if (ouderen >= 25) s.push(`${ouderen}% van de inwoners is 65 jaar of ouder.`);
  else if (kinderen >= 35) s.push(`In ${kinderen}% van de huishoudens wonen kinderen.`);
  else if (een >= 55) s.push(`${een}% van de huishoudens bestaat uit één persoon.`);
  else s.push(`Een huishouden heeft gemiddeld ${String(r.g).replace(".", ",")} personen.`);
  const sg = stadGemiddelde(stad);
  if (r.z != null) {
  const woz = r.z * 1000;
  const wozTxt = `€${nl(woz)}`;
  if (r.z >= sg.woz * 1.15) s.push(`De gemiddelde WOZ-waarde is ${wozTxt}, hoger dan gemiddeld in de stad.`);
  else if (r.z <= sg.woz * 0.85) s.push(`De gemiddelde WOZ-waarde is ${wozTxt}, lager dan gemiddeld in de stad.`);
  else s.push(`De gemiddelde WOZ-waarde is ${wozTxt}.`);
  }
  if (r.nb != null && r.nb >= 10) s.push(`${r.nb}% van de woningen is de afgelopen tien jaar gebouwd.`);
  if (r.d != null && r.d > 0) {
    const rijen = Object.entries(RIJEN).filter(([k]) => k.startsWith(stad + "/")).map(([, x]) => x);
    const wd = rijen.reduce((a, x) => a + (x.d ?? 0) * x.w, 0) / Math.max(rijen.reduce((a, x) => a + x.w, 0), 1);
    if (r.d >= wd * 1.3) s.push(`Met ${nl(r.d)} inwoners per vierkante kilometer is het hier dichter bebouwd dan gemiddeld in de stad.`);
    else if (r.d <= wd * 0.6) s.push(`Met ${nl(r.d)} inwoners per vierkante kilometer is het hier ruimer opgezet dan gemiddeld in de stad.`);
  }
  // Wat dit voor een ontruiming betekent: het meest voorkomende woningtype, de reden en wat wij dan doen. Alles volgt uit de cijfers van de wijk.
  const appartement = r.mg != null && r.mg >= 70;
  const gezinswoning = r.eg != null && r.eg >= 70;
  const type = appartement ? "een appartement" : gezinswoning ? "een eengezinswoning" : "een appartement of een eengezinswoning";
  const oud = r.o != null && inw && ouderen >= 25;
  const veelHuur = huur != null && huur >= 60;
  const veelKoop = koop != null && koop >= 60;
  const reden = oud
    ? "vaak na een overlijden of bij een verhuizing naar een zorgwoning"
    : veelHuur
      ? "vaak bij het opleveren aan de verhuurder"
      : veelKoop
        ? "vaak bij een verkoop of een verhuizing"
        : kinderen >= 35
          ? "vaak als een gezin verhuist"
          : "bij een verhuizing, een verkoop, een overlijden of het einde van de huur";
  const dienst = oud
    ? "Wij halen de woning respectvol leeg: jij geeft aan wat blijft, wij voeren de rest af en leveren bezemschoon op. Je hoeft er niet bij te zijn."
    : veelHuur
      ? "Wij halen de woning leeg, verwijderen als dat nodig is ook vloer, behang of gordijnen, en leveren hem bezemschoon op, zodat de verhuurder hem accepteert."
      : veelKoop
        ? "Wij halen alles weg wat weg moet en leveren de woning bezemschoon op, klaar voor de koper of de volgende bewoner."
        : "Wij halen de woning leeg, voeren alles af en leveren hem bezemschoon op, op een datum die jou uitkomt.";
  s.push(`Een ontruiming in ${naam} gaat daarom meestal om ${type}, ${reden}. ${dienst} Wil je een woning in ${naam} laten ontruimen? Bij Jouw Ontruimbedrijf maak je een paar foto's, zie je meteen je prijs en kies je zelf de datum.`);
  if (!metAfsluiter) s.pop();
  // Eerste zin (omvang) blijft vooraan, de afsluiter (waarom hier ontruimd wordt) achteraan; de zinnen daartussen wisselen per wijk van volgorde.
  const eerste = s.shift() as string;
  const laatste = metAfsluiter ? (s.pop() as string) : "";
  const midden = s.map((z, idx) => ({ z, o: (hash(slug + idx) % 97) }));
  midden.sort((a, b) => a.o - b.o);
  return [eerste, ...midden.map((m) => m.z), laatste].filter(Boolean).join(" ");
}

const prijs = (naam: string) => KOSTEN.find((k) => k.woning === naam)!.prijs;

/** Prijsindicatie die past bij de woningen die in deze wijk het meest voorkomen (CBS-woningtype). */
export function wijkPrijsZin(stad: string, slug: string, naam: string): string | null {
  const r = RIJEN[`${stad}/${slug}`];
  if (!r || r.mg == null || r.eg == null) return null;
  if (r.mg >= 60)
    return `In ${naam} is ${r.mg}% van de woningen een appartement. Een appartement ontruimen kost bij ons ${euro(prijs("Appartement"))} (circa 30 m³ inboedel) en een studio ${euro(prijs("Studio"))}, inclusief btw, voorrijkosten en afvoer.`;
  if (r.eg >= 60)
    return `In ${naam} is ${r.eg}% van de woningen een eengezinswoning. Een tussenwoning ontruimen kost bij ons ${euro(prijs("Tussenwoning"))}, een hoekwoning ${euro(prijs("Hoekwoning"))} en een vrijstaande woning ${euro(prijs("Vrijstaande woning"))}, inclusief btw, voorrijkosten en afvoer.`;
  return `In ${naam} staan eengezinswoningen (${r.eg}%) en appartementen (${r.mg}%) naast elkaar. Een appartement ontruimen kost bij ons ${euro(prijs("Appartement"))}, een tussenwoning ${euro(prijs("Tussenwoning"))} en een hoekwoning ${euro(prijs("Hoekwoning"))}, inclusief btw, voorrijkosten en afvoer.`;
}

export type Sectie = { h2: string; ps: { tekst: string; link?: { href: string; label: string } }[] };

/** Extra secties met eigen tekst per wijk, afgeleid uit de cijfers van de wijk. Geen beweringen over de buurt zelf: alleen wat wij doen en hoe het werkt. */
export function wijkSecties(stad: string, slug: string, naam: string, stadNaam: string): Sectie[] {
  const r = RIJEN[`${stad}/${slug}`];
  const secties: Sectie[] = [];
  const inw = r?.i ?? 0;
  const ouderen = r && inw ? Math.round(((r.o ?? 0) / inw) * 100) : 0;
  const oud = ouderen >= 25;
  const veelHuur = !!r && r.hu != null && r.hu >= 55;
  const veelKoop = !!r && r.ko != null && r.ko >= 60;
  const gezinnen = !!r && r.h != null && r.h > 0 && Math.round(((r.k ?? 0) / r.h) * 100) >= 35;
  const appartement = !!r && r.mg != null && r.mg >= 70;
  const gezinswoning = !!r && r.eg != null && r.eg >= 70;

  // 1. Wat wij doen
  const doen: Sectie["ps"] = [];
  doen.push({
    tekst: kies(slug, 21, [
      `Jouw Ontruimbedrijf haalt woningen leeg in ${naam} en in de rest van ${stadNaam}. Je maakt een paar foto's van de kamers die leeg moeten, ook van de zolder, de berging en de schuur. Onze AI herkent de spullen, rekent het volume uit en toont je prijs. Past die bij je, dan kies je zelf een datum. Wij komen met ons team, halen alles weg wat weg moet, voeren het af en leveren de woning bezemschoon op.`,
      `Een woning in ${naam} leeghalen? Dat regel je bij Jouw Ontruimbedrijf zonder huisbezoek. Je stuurt een paar foto's mee, ziet binnen een minuut je prijs en boekt een datum die jou uitkomt. Op de afgesproken dag halen wij de woning leeg, voeren we alles af en leveren we hem bezemschoon op.`,
      `In ${naam} ontruimen wij woningen van klein tot groot. Je hoeft er niet bij te zijn: je maakt foto's, krijgt je prijs te zien en kiest de dag. Daarna halen wij alles weg wat jij aangeeft, voeren het af en laten de woning bezemschoon achter.`,
    ]),
  });
  if (oud)
    doen.push({
      tekst: `Gaat het om een woning na een overlijden, dan nemen wij de tijd en gaan we respectvol met de spullen om. Jij of de andere erfgenamen bepalen wat blijft: foto's, papieren, sieraden en spullen met een herinnering leg je vooraf apart. Wij nemen alleen weg wat jullie hebben aangegeven.`,
      link: { href: "/ontruimen/na-overlijden", label: "Meer over ontruimen na een overlijden" },
    });
  if (veelHuur)
    doen.push({
      tekst: `Moet je een huurwoning in ${naam} opleveren, dan zorgen wij dat de woning leeg en bezemschoon is, zodat je hem zonder gedoe aan de verhuurder kunt teruggeven. Vraagt de verhuurder meer, dan kun je bij je prijsindicatie extra werkzaamheden kiezen, zoals vloer verwijderen, behang verwijderen, gaatjes stoppen, schilderwerk of gordijnen verwijderen.`,
      link: { href: "/ontruimen/huurwoning-opleveren", label: "Meer over een huurwoning opleveren" },
    });
  if (veelKoop || (!oud && !veelHuur))
    doen.push({
      tekst: `Verkoop of verhuis je, dan halen wij de woning leeg en leveren we hem bezemschoon op, klaar voor de koper of de volgende bewoner. Heb je haast, bijvoorbeeld omdat de sleuteloverdracht nadert, dan regelen wij ook een spoedontruiming.`,
      link: { href: "/ontruimen/spoedontruiming", label: "Meer over spoedontruiming" },
    });
  secties.push({ h2: `Wat wij in ${naam} voor je doen`, ps: doen });

  // 2. Waar je aan kunt denken
  const tips: string[] = [];
  tips.push(
    appartement
      ? `Bij een appartement is het handig om vooraf te laten weten op welke verdieping de woning ligt en of er een lift is. Dat geef je aan bij je aanvraag, zodat wij weten wat we kunnen verwachten.`
      : gezinswoning
        ? `Bij een eengezinswoning is er vaak meer te ontruimen dan je op het eerste gezicht denkt: de zolder, de berging, de schuur en de tuin. Maak daarom ook van die ruimtes foto's, zodat je prijs klopt.`
        : `Of het nu een appartement of een eengezinswoning is: maak van elke ruimte foto's, ook van de zolder, de berging en de schuur. Zo klopt je prijs en zijn er geen verrassingen.`,
  );
  tips.push(
    kies(slug, 22, [
      `Zet vooraf apart wat je wilt bewaren. Wij nemen alleen weg wat jij aangeeft. Je prijs staat vast, zolang de woning overeenkomt met je foto's.`,
      `Leg wat je wilt houden vooraf apart. Wij nemen alleen mee wat jij aangeeft, en je prijs staat vast als de woning klopt met je foto's.`,
    ]),
  );
  if (gezinnen) tips.push(`Voor een gezinswoning geldt: je bent niet verplicht om erbij te zijn. Wij halen alles uit, ook uit de kinderkamers, en lopen de woning daarna samen met jou door als je dat wilt.`);
  secties.push({ h2: `Ontruimen in ${naam}: waar je aan kunt denken`, ps: tips.map((t) => ({ tekst: t })) });

  // 3. Alle buurten
  const buurten = (r?.b ?? []).map(([b]) => b).filter((b) => b.toLowerCase() !== naam.toLowerCase() && !/Buurt \d{2}/.test(b) && !/omgeving$/i.test(b));
  if (buurten.length >= 2) {
    const lijst = buurten.slice(0, 5);
    const tekst = lijst.length > 1 ? `${lijst.slice(0, -1).join(", ")} en ${lijst[lijst.length - 1]}` : lijst[0];
    secties.push({
      h2: `Alle buurten van ${naam}`,
      ps: [{ tekst: `Wij werken in heel ${naam}, ook in ${tekst}. Vul je adres in bij je aanvraag, dan zie je meteen of we bij jou langs kunnen komen.` }],
    });
  }
  return secties;
}

/** Eigen titel en omschrijving per wijk, met cijfers uit het CBS. Titel hooguit ongeveer 65 tekens, omschrijving hooguit 160. */
export function wijkMeta(stad: string, slug: string, naam: string, stadNaam: string): { title: string; description: string } {
  const r = RIJEN[`${stad}/${slug}`];
  const lang = `Woning ontruimen ${naam}, ${stadNaam}: foto's maken, direct je prijs`;
  const middel = `Woning ontruimen ${naam}, ${stadNaam}: direct je prijs`;
  const kort = `Ontruimen ${naam}, ${stadNaam} | Jouw Ontruimbedrijf`;
  const title = lang.length <= 65 ? lang : middel.length <= 65 ? middel : kort;
  const afsluiter = " Foto's maken, prijs zien, zelf de datum kiezen.";
  const basis = `Woning ontruimen in ${naam} (${stadNaam})?`;
  if (!r) return { title, description: `${basis} Maak een paar foto's, zie binnen 1 minuut je prijs en kies zelf de datum. Bezemschoon opgeleverd.` };
  const type = r.mg != null && r.mg >= 70 ? "vooral appartementen" : r.eg != null && r.eg >= 70 ? "vooral eengezinswoningen" : "appartementen en eengezinswoningen";
  const eigendom = r.hu != null && r.ko != null ? (r.hu >= 55 ? `${r.hu}% huur` : r.ko >= 55 ? `${r.ko}% koop` : `${r.ko}% koop, ${r.hu}% huur`) : "";
  const opties = [
    `${basis} ${nl(r.w)} woningen, ${type}${eigendom ? `, ${eigendom}` : ""}.${afsluiter}`,
    `${basis} ${nl(r.w)} woningen, ${type}.${afsluiter}`,
    `${basis} ${nl(r.w)} woningen.${afsluiter}`,
    `${basis} Foto's maken, direct je prijs, zelf de datum kiezen.`,
  ];
  const description = opties.find((o) => o.length <= 160) ?? opties[opties.length - 1].slice(0, 157) + "...";
  return { title, description };
}
