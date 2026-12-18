import type { Situatie } from "./situaties";

/** Bedragen uit de tarieven in het dashboard (excl. btw, in eurocenten). Pas ze hier aan als die veranderen. */
const T = {
  floor: { laminaat: 250, tapijt: 300, pvcClick: 400, kurk: 400, pvcGelijmd: 1000, parketGelijmd: 1000, tegel: 1000 },
  wallpaperPerM2: 400,
  holesPerUnit: 150,
  paintPerM2: 1500,
  curtains: 4000,
};
const incl = (c: number) => "€" + ((c * 1.21) / 100).toLocaleString("nl-NL", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const ex = (label: string, cents: number) => ({ label, prijs: `${incl(cents)}` });

const BTW = "Alle bedragen zijn inclusief 21% btw en komen bij de prijs voor het ontruimen van de woning.";
export const EXTRAS: Situatie[] = [
  {
    slug: "vloer-verwijderen",
    groep: "extra",
    kaartSub: "Laminaat, tapijt, PVC, kurk, parket en tegels",
    kort: "Vloer verwijderen",
    title: "Vloer verwijderen: laminaat, tapijt, PVC en meer, met een prijs per m²",
    description:
      "Moet de vloer eruit voor de oplevering of verkoop? We verwijderen laminaat, tapijt, PVC, kurk, parket en tegels. Bekijk de prijs per m² per vloertype.",
    h1: "Vloer verwijderen",
    sub: ["Laminaat, tapijt, PVC, kurk, parket of tegels eruit?", "Kies je vloertype en zie meteen de prijs per m²."],
    intro:
      "Soms moet de vloer eruit voordat een woning wordt opgeleverd of verkocht. Wij verwijderen vloeren van laminaat, tapijt, PVC, kurk, parket en tegels, naast het leeghalen van de woning zelf. Je kiest het type vloer en het aantal m², en je ziet meteen wat het kost.",
    secties: [
      {
        h2: "Welke vloeren verwijderen we?",
        lijst: [
          "Laminaat (niet gelijmd). Een vloer die los ligt, en dus relatief snel is verwijderd.",
          "Tapijt en vloerbedekking. Het tapijt wordt losgehaald en afgevoerd.",
          "PVC click. Een PVC-vloer die zonder lijm in elkaar klikt.",
          "Kurkvloer. Wordt apart gerekend.",
          "PVC gelijmd. Een PVC-vloer die vastgelijmd zit, wat meer tijd kost.",
          "Parket gelijmd. Een houten vloer die vastgelijmd zit.",
          "Tegelvloer. Tegels die moeten worden losgehaald.",
        ],
      },
      {
        h2: "Waarom kost het ene vloertype meer dan het andere?",
        p: "Een vloer die los ligt of in elkaar klikt, is sneller verwijderd dan een vloer die vastgelijmd zit of uit tegels bestaat. Daarom zie je bij gelijmde vloeren en tegels een hoger bedrag per m² dan bij laminaat of tapijt.",
      },
      {
        h2: "Wanneer is het nodig om de vloer te laten verwijderen?",
        p: "Bijvoorbeeld bij het opleveren van een huurwoning, voor een verkoop of verbouwing, of als de vloer beschadigd is. Wat jouw verhuurder of de koper verwacht, controleer je in het huurcontract of bij de koper. Wij kunnen niet beoordelen wat jij verplicht bent.",
      },
      {
        h2: "Wat kost het?",
        p: "Je kiest het als extra bij je prijsindicatie. De prijs hangt af van het type vloer en het aantal m². Hieronder zie je de prijs per m².",
      },
    ],
    tarief: {
      titel: "Prijs per m² per vloertype",
      rijen: [
        { label: "Laminaat (niet gelijmd)", prijs: `${incl(T.floor.laminaat)} per m²` },
        { label: "Tapijt of vloerbedekking", prijs: `${incl(T.floor.tapijt)} per m²` },
        { label: "PVC click", prijs: `${incl(T.floor.pvcClick)} per m²` },
        { label: "Kurkvloer", prijs: `${incl(T.floor.kurk)} per m²` },
        { label: "PVC gelijmd", prijs: `${incl(T.floor.pvcGelijmd)} per m²` },
        { label: "Parket gelijmd", prijs: `${incl(T.floor.parketGelijmd)} per m²` },
        { label: "Tegelvloer", prijs: `${incl(T.floor.tegel)} per m²` },
      ],
      noot: `${BTW} Voorbeeld: 40 m² laminaat kost ${incl(T.floor.laminaat * 40)}.`,
      voorbeelden: [
        ex("Slaapkamer van 15 m² met laminaat", T.floor.laminaat * 15),
        ex("Woonkamer van 25 m² met laminaat", T.floor.laminaat * 25),
        ex("Woonkamer van 30 m² met tapijt", T.floor.tapijt * 30),
        ex("Keuken van 10 m² met tegels", T.floor.tegel * 10),
        ex("Hal en woonkamer van 20 m² met gelijmde PVC", T.floor.pvcGelijmd * 20),
      ],
    },
    woningen: [],
    faq: [
      { q: "Wat kost het om een vloer te verwijderen?", a: `Dat hangt af van het type vloer: van ${incl(T.floor.laminaat)} per m² voor laminaat tot ${incl(T.floor.tegel)} per m² voor een gelijmde vloer of tegels. Alle bedragen zijn inclusief btw.` },
      { q: "Waarom is een gelijmde vloer duurder?", a: "Een gelijmde vloer zit vast aan de ondervloer en moet worden losgehaald, en dat kost veel meer tijd dan een vloer die los ligt of in elkaar klikt. Daarom zie je bij gelijmd PVC, gelijmd parket en tegels een hoger bedrag per m² (€12,10) dan bij laminaat (€3,03) of tapijt (€3,63)." },
      { q: "Moet ik het aantal m² precies weten?", a: "Nee, een goede schatting is genoeg. Je vult het aantal m² in bij je prijsindicatie en ziet meteen de prijs. Weet je het niet, tel dan de m² van de kamers waar het gebeurt bij elkaar op. Wij controleren je foto's voordat we beginnen, en laten het vooraf weten als het aantal m² duidelijk anders is." },
      { q: "Kan ik de vloer laten verwijderen zonder de woning te laten ontruimen?", a: "De extra werkzaamheden worden gerekend bovenop de prijs voor het ontruimen van de woning, en zijn zo ingericht. Wil je alleen de vloer laten verwijderen, zonder dat er iets uit de woning moet, bel ons dan op 06 84 16 82 27. Dan bespreken we wat mogelijk is en wat het kost." },
      { q: "Zit btw in de prijs?", a: "Ja, alle bedragen zijn inclusief 21% btw. Ook de voorrijkosten, de afvoer van wat weg moet en een bezemschone oplevering zitten in de prijs. De prijs die je in je prijsindicatie ziet, is dus het bedrag dat je betaalt, zonder extra regel voor btw of afvoer. Alleen de extra werkzaamheden die je zelf kiest, komen daar bovenop." },
    ],
  },
  {
    slug: "behang-verwijderen",
    groep: "extra",
    kaartSub: "Per m², netjes van de muur",
    kort: "Behang verwijderen",
    title: "Behang verwijderen: prijs per m² bij het ontruimen van je woning",
    description: "Moet het behang eraf voor de oplevering of verkoop? We verwijderen het behang van de muren. Bekijk de prijs per m².",
    h1: "Behang verwijderen",
    sub: ["Moet het behang van de muren voor de oplevering?", "Vul het aantal m² in en zie meteen de prijs."],
    intro:
      "Behang laten verwijderen is een klus waar veel mensen tegenop zien, zeker als je ook nog de hele woning moet leegmaken. Wij verwijderen het behang van de muren, naast het leeghalen van de woning zelf. Je vult het aantal m² in en ziet meteen wat het kost.",
    secties: [
      {
        h2: "Wanneer laat je behang verwijderen?",
        p: "Bijvoorbeeld voor je een huurwoning oplevert, een woning verkoopt of laat schilderen. Wat jouw verhuurder of de koper verwacht, controleer je in het huurcontract of bij de koper.",
      },
      {
        h2: "Wat kost het?",
        p: "Je kiest het als extra bij je prijsindicatie. De prijs hangt af van het aantal m² behang dat eraf moet.",
      },
    ],
    tarief: {
      titel: "Prijs behang verwijderen",
      rijen: [{ label: "Behang verwijderen", prijs: `${incl(T.wallpaperPerM2)} per m²` }],
      noot: `${BTW} Voorbeeld: 30 m² behang kost ${incl(T.wallpaperPerM2 * 30)}.`,
      voorbeelden: [
        ex("Slaapkamer, ongeveer 25 m² wand", T.wallpaperPerM2 * 25),
        ex("Woonkamer, ongeveer 40 m² wand", T.wallpaperPerM2 * 40),
      ],
    },
    woningen: [],
    faq: [
      { q: "Wat kost het om behang te verwijderen?", a: `${incl(T.wallpaperPerM2)} per m², inclusief btw.` },
      { q: "Hoeveel m² behang heb ik?", a: "Een schatting is genoeg. Als vuistregel heeft een slaapkamer ongeveer 25 m² wand en een woonkamer ongeveer 40 m². Alleen de wanden waar behang op zit, tellen mee. Je vult het aantal m² in bij je prijsindicatie en ziet meteen de prijs. Wij controleren je foto's voordat we beginnen, en laten het vooraf weten als het aantal m² duidelijk anders is." },
      { q: "Kan ik ook de muren laten schilderen?", a: "Ja, schilderwerk is een extra optie, voor €18,15 per m² inclusief btw. Veel mensen combineren het met het verwijderen van behang en het stoppen van gaatjes, zodat de muren er netjes bij staan voor de oplevering of verkoop. Je kiest het bij je prijsindicatie en ziet de prijs als aparte regel." },
      { q: "Zit btw in de prijs?", a: "Ja, alle bedragen zijn inclusief 21% btw. Ook de voorrijkosten, de afvoer van wat weg moet en een bezemschone oplevering zitten in de prijs. De prijs die je in je prijsindicatie ziet, is dus het bedrag dat je betaalt, zonder extra regel voor btw of afvoer. Alleen de extra werkzaamheden die je zelf kiest, komen daar bovenop." },
    ],
  },
  {
    slug: "gaatjes-stoppen",
    groep: "extra",
    kaartSub: "Per gaatje, voor een nette oplevering",
    kort: "Gaatjes stoppen",
    title: "Gaatjes stoppen: prijs per gaatje bij de oplevering van je woning",
    description: "Gaatjes in de muur van schilderijen, planken en tv-beugels? We stoppen ze voor een nette oplevering. Bekijk de prijs per gaatje.",
    h1: "Gaatjes stoppen",
    sub: ["Gaatjes van planken, schilderijen en beugels in de muur?", "Wij stoppen ze, voor een nette oplevering."],
    intro:
      "Na jaren wonen zitten er gaatjes in de muren: van schilderijen, planken, een tv-beugel of een gordijnrail. Voor een nette oplevering worden die gestopt. Wij doen dat naast het leeghalen van de woning. Je vult het aantal gaatjes in en ziet meteen wat het kost.",
    secties: [
      {
        h2: "Wanneer laat je gaatjes stoppen?",
        p: "Bijvoorbeeld bij het opleveren van een huurwoning of voordat een woning wordt verkocht of geschilderd. Wat jouw verhuurder of de koper verwacht, controleer je in het huurcontract of bij de koper.",
      },
      { h2: "Wat kost het?", p: "Je kiest het als extra bij je prijsindicatie. De prijs hangt af van het aantal gaatjes." },
    ],
    tarief: {
      titel: "Prijs gaatjes stoppen",
      rijen: [{ label: "Gaatjes stoppen", prijs: `${incl(T.holesPerUnit)} per gaatje` }],
      noot: `${BTW} Voorbeeld: 25 gaatjes kost ${incl(T.holesPerUnit * 25)}.`,
      voorbeelden: [
        ex("10 gaatjes (een paar schilderijen en planken)", T.holesPerUnit * 10),
        ex("30 gaatjes (een kamer met tv-beugel en planken)", T.holesPerUnit * 30),
        ex("60 gaatjes (een hele woning)", T.holesPerUnit * 60),
      ],
    },
    woningen: [],
    faq: [
      { q: "Wat kost het om gaatjes te stoppen?", a: `${incl(T.holesPerUnit)} per gaatje, inclusief btw.` },
      { q: "Hoeveel gaatjes zitten er in mijn woning?", a: "Een schatting is genoeg. Tel grofweg de schilderijen, planken, tv-beugels en gordijnrails, en reken een paar gaatjes per stuk. Een paar schilderijen en planken is al snel 10 gaatjes, een kamer met een tv-beugel en planken ongeveer 30. Je vult het aantal in bij je prijsindicatie en kunt het aanpassen." },
      { q: "Kan ik ook de muren laten schilderen?", a: "Ja, schilderwerk is een extra optie, voor €18,15 per m² inclusief btw. Veel mensen combineren het met het verwijderen van behang en het stoppen van gaatjes, zodat de muren er netjes bij staan voor de oplevering of verkoop. Je kiest het bij je prijsindicatie en ziet de prijs als aparte regel." },
      { q: "Zit btw in de prijs?", a: "Ja, alle bedragen zijn inclusief 21% btw. Ook de voorrijkosten, de afvoer van wat weg moet en een bezemschone oplevering zitten in de prijs. De prijs die je in je prijsindicatie ziet, is dus het bedrag dat je betaalt, zonder extra regel voor btw of afvoer. Alleen de extra werkzaamheden die je zelf kiest, komen daar bovenop." },
    ],
  },
  {
    slug: "schilderwerk",
    groep: "extra",
    kaartSub: "Muren opnieuw in de verf, per m²",
    kort: "Schilderwerk",
    title: "Schilderwerk bij het ontruimen van je woning: prijs per m²",
    description: "Moeten de muren opnieuw in de verf voor de oplevering of verkoop? Bekijk de prijs per m² voor schilderwerk bij een ontruiming.",
    h1: "Schilderwerk",
    sub: ["Moeten de muren opnieuw in de verf voor de oplevering?", "Vul het aantal m² in en zie meteen de prijs."],
    intro:
      "Een woning die leeg wordt opgeleverd, ziet er het best uit met schone, gestopte en geschilderde muren. Naast het leeghalen van de woning kun je schilderwerk als extra kiezen. Je vult het aantal m² in en ziet meteen wat het kost.",
    secties: [
      {
        h2: "Wanneer laat je de muren schilderen?",
        p: "Bijvoorbeeld bij het opleveren van een huurwoning of voor een verkoop. Vaak gaat schilderwerk samen met het verwijderen van behang en het stoppen van gaatjes. Wat jouw verhuurder of de koper verwacht, controleer je in het huurcontract of bij de koper.",
      },
      { h2: "Wat kost het?", p: "Je kiest het als extra bij je prijsindicatie. De prijs hangt af van het aantal m² dat geschilderd moet worden." },
    ],
    tarief: {
      titel: "Prijs schilderwerk",
      rijen: [{ label: "Schilderwerk", prijs: `${incl(T.paintPerM2)} per m²` }],
      noot: `${BTW} Voorbeeld: 50 m² schilderwerk kost ${incl(T.paintPerM2 * 50)}.`,
      voorbeelden: [
        ex("Slaapkamer, ongeveer 25 m² wand", T.paintPerM2 * 25),
        ex("Woonkamer, ongeveer 40 m² wand", T.paintPerM2 * 40),
      ],
    },
    woningen: [],
    faq: [
      { q: "Wat kost schilderwerk?", a: `${incl(T.paintPerM2)} per m², inclusief btw.` },
      { q: "Hoeveel m² moet er geschilderd worden?", a: "Een schatting is genoeg. Als vuistregel heeft een slaapkamer ongeveer 25 m² wand en een woonkamer ongeveer 40 m². Tel alleen de wanden die opnieuw in de verf moeten. Je vult het aantal m² in bij je prijsindicatie en ziet meteen de prijs. Wij controleren je foto's voordat we beginnen en laten het vooraf weten als het aantal duidelijk anders is." },
      { q: "Kan het behang er ook af en kunnen de gaatjes gestopt worden?", a: "Ja. Behang verwijderen (€4,84 per m²) en gaatjes stoppen (€1,82 per gaatje) zijn ook extra opties, inclusief btw. Veel mensen kiezen ze samen met schilderwerk, zodat de muren er netjes bij staan. Je vinkt ze aan bij je prijsindicatie en ziet de prijs per onderdeel, en je betaalt alleen voor wat je zelf kiest." },
      { q: "Zit btw in de prijs?", a: "Ja, alle bedragen zijn inclusief 21% btw. Ook de voorrijkosten, de afvoer van wat weg moet en een bezemschone oplevering zitten in de prijs. De prijs die je in je prijsindicatie ziet, is dus het bedrag dat je betaalt, zonder extra regel voor btw of afvoer. Alleen de extra werkzaamheden die je zelf kiest, komen daar bovenop." },
    ],
  },
  {
    slug: "gordijnen-verwijderen",
    groep: "extra",
    kaartSub: "Een vast bedrag",
    kort: "Gordijnen verwijderen",
    title: "Gordijnen verwijderen bij het ontruimen van je woning: vaste prijs",
    description: "Moeten de gordijnen weg voor de oplevering? We verwijderen ze bij het leeghalen van je woning. Bekijk de vaste prijs.",
    h1: "Gordijnen verwijderen",
    sub: ["Moeten de gordijnen weg voor de oplevering?", "Wij halen ze weg, voor een vast bedrag."],
    intro:
      "Gordijnen horen bij de laatste dingen die uit een woning gaan, en worden vaak vergeten. Wij verwijderen ze bij het leeghalen van de woning, voor een vast bedrag. Je kiest het als extra bij je prijsindicatie en ziet meteen wat het kost.",
    secties: [
      {
        h2: "Wanneer laat je gordijnen verwijderen?",
        p: "Bijvoorbeeld bij het opleveren van een huurwoning of voor een verkoop. Wat jouw verhuurder of de koper verwacht, controleer je in het huurcontract of bij de koper. Wil je gordijnen laten hangen voor de volgende bewoner, zeg dat dan bij de boeking.",
      },
      { h2: "Wat kost het?", p: "Je kiest het als extra bij je prijsindicatie. Het is een vast bedrag, ongeacht het aantal gordijnen." },
    ],
    tarief: {
      titel: "Prijs gordijnen verwijderen",
      rijen: [{ label: "Gordijnen verwijderen", prijs: `${incl(T.curtains)} vast` }],
      noot: BTW,
    },
    woningen: [],
    faq: [
      { q: "Wat kost het om gordijnen te laten verwijderen?", a: `${incl(T.curtains)}, een vast bedrag, inclusief btw.` },
      { q: "Moet ik het aantal gordijnen opgeven?", a: "Nee, het is een vast bedrag van €48,40, inclusief btw, ongeacht het aantal gordijnen. Je vinkt 'gordijnen verwijderen' aan bij je prijsindicatie en ziet de prijs als aparte regel. Je hoeft dus niets te tellen of op te meten, en je weet vooraf wat het kost." },
      { q: "Kan ik gordijnen laten hangen voor de volgende bewoner?", a: "Ja. Zeg dat bij de boeking, dan halen we ze niet weg. Wij nemen alleen weg wat jij hebt aangegeven. Dat is ook handig als je verhuurder of de koper de gordijnen wil overnemen. Controleer in het huurcontract of bij de koper wat er mag blijven, en geef het ons door, dan weten we precies wat we laten staan." },
      { q: "Zit btw in de prijs?", a: "Ja, alle bedragen zijn inclusief 21% btw. Ook de voorrijkosten, de afvoer van wat weg moet en een bezemschone oplevering zitten in de prijs. De prijs die je in je prijsindicatie ziet, is dus het bedrag dat je betaalt, zonder extra regel voor btw of afvoer. Alleen de extra werkzaamheden die je zelf kiest, komen daar bovenop." },
    ],
  },
];
