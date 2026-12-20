import { EXTRAS } from "./extras";
export type Situatie = {
  slug: string;
  kort: string;
  title: string;
  description: string;
  h1: string;
  /** De kop precies zo tonen, zonder vraagteken en zonder extra regel. */
  h1Exact?: boolean;
  /** Twee korte regels onder de kop in de hero. */
  sub: [string, string];
  intro: string;
  secties: { h2: string; p?: string; lijst?: string[]; genummerd?: boolean }[];
  /** Extra werkzaamheden staan apart bij de diensten. */
  groep?: "extra";
  /** Korte regel voor in het dienstenblok. */
  kaartSub?: string;
  /** Prijstabel voor een extra werkzaamheid, in plaats van de prijs per woningtype. */
  tarief?: { titel: string; rijen: { label: string; prijs: string }[]; noot?: string; voorbeelden?: { label: string; prijs: string }[] };
  /** Bronnen die onder de pagina worden getoond. */
  bronnen?: { naam: string; url: string }[];
  woningen: number[]; // indexen in KOSTEN
  faq: { q: string; a: string }[];
};

const BASIS: Situatie[] = [
  {
    slug: "na-overlijden",
    kort: "Ontruimen na overlijden",
    title: "Huis ontruimen na overlijden: het stappenplan en wat je moet weten",
    description:
      "Een huis leeghalen na een overlijden: het stappenplan, wat je wettelijk moet weten (aanvaarden van de erfenis), wie de kosten betaalt en wat het kost. Met rust en respect.",
    sub: ["Je hoeft het niet alleen te doen, en niet alles tegelijk.", "Hier lees je wat je kunt regelen en hoe wij helpen."],
    h1: "Huis ontruimen na overlijden",
    h1Exact: true,
    intro:
      "Na een overlijden komt er veel op je af, en de woning is er één van. Je hoeft niet alles tegelijk te doen en je hoeft het niet alleen te doen. Hier lees je welke stappen je kunt nemen, wat je moet weten voordat je iets weggooit, en hoe wij helpen.",
    secties: [
      {
        h2: "Stappenplan: een huis ontruimen na overlijden",
        genummerd: true,
        lijst: [
          "Neem de tijd. Er is geen haast om de woning in de eerste dagen leeg te maken. Regel eerst de dingen die vastliggen, zoals de uitvaart en de melding van het overlijden. De woning kan wachten tot je er klaar voor bent.",
          "Zoek het testament en regel de notaris. Of er een testament is, kan de notaris opzoeken in het Centraal Testamentenregister. De notaris stelt ook de verklaring van erfrecht op. Die heb je nodig voor de rekeningen van de overledene. Volgens de overheid kost die verklaring tussen de € 298 en € 700, afhankelijk van de notaris en de nalatenschap.",
          "Bepaal eerst hoe je met de erfenis omgaat. Dit is de stap die mensen vaak overslaan. Opruimen en weggooien geldt volgens de Rechtspraak in principe als het zuiver aanvaarden van de erfenis. Lees hieronder wat dat betekent, voordat je iets weghaalt.",
          "Overleg met de andere erfgenamen. Wat wil iedereen bewaren, wat wordt verdeeld en wat mag weg? Spreek af wie de sleutel heeft en wie de beslissingen neemt. Is er een executeur, dan beslist die.",
          "Zoek de belangrijke papieren. Denk aan het testament, polissen, bankafschriften, het trouwboekje en een samenlevingscontract. Bewaar ze bij elkaar in één map. Op bankafschriften zie je waar de overledene verzekerd was.",
          "Zet apart wat je wilt bewaren. Foto's, sieraden, brieven en spullen met een herinnering. Doe dit voordat het ontruimen begint, zonder haast.",
          "Laat waardevolle spullen bekijken. Zijn er schilderijen, antiek of sieraden, laat die dan eerst taxeren of verkopen, voordat de rest wordt weggehaald.",
          "Kijk hoe het zit met huur of koop. Is het een huurwoning, dan is er een termijn waarop de huur eindigt en moet de woning leeg worden opgeleverd. Is het een koopwoning, dan bepalen de erfgenamen wanneer de woning leeg moet voor verkoop.",
          "Plan de ontruiming. Je maakt een paar foto's van de kamers, ziet binnen 1 minuut je prijs en kiest een datum. Wij halen weg wat jij aangeeft en leveren de woning bezemschoon op.",
          "Rond af. Meld de woning af bij de verhuurder of de koper, regel de post (PostNL heeft een nabestaandenservice) en bewaar alle facturen.",
        ],
      },
      {
        h2: "Let op: opruimen kan betekenen dat je de erfenis aanvaardt",
        p: "Dit is het belangrijkste om te weten voordat je een huis leeghaalt. Volgens de Rechtspraak geldt het opruimen of weggooien van bezittingen van de overledene in principe als het zuiver aanvaarden van de erfenis. Ook het betalen van openstaande rekeningen valt daaronder.",
      },
      {
        h2: "Zuiver aanvaarden, beneficiair aanvaarden of verwerpen",
        lijst: [
          "Zuiver aanvaarden. Je krijgt alle bezittingen, maar je bent ook aansprakelijk voor alle schulden, ook als die groter zijn dan het vermogen. Een verklaring bij de rechtbank is niet verplicht.",
          "Beneficiair aanvaarden. Je bent niet aansprakelijk voor schulden die groter zijn dan de bezittingen. Je moet eerst de schulden betalen en de rest verdelen. Je mag niets van de bezittingen houden totdat alle schulden zijn betaald. Hiervoor is een verklaring bij de rechtbank nodig.",
          "Verwerpen. Je doet afstand van de erfenis en hoeft geen schulden te betalen, maar je krijgt ook niets. Dit kun je niet terugdraaien. Heb je kinderen, dan kunnen zij erfgenaam worden als zij de erfenis niet ook verwerpen.",
        ],
      },
      {
        h2: "Wat als je niet zeker weet of er schulden zijn?",
        p: "Wil je zeker weten dat je de erfenis niet zuiver aanvaardt, dan kun je spullen tijdelijk laten opslaan in plaats van weggooien. Opslaan om te bewaren geldt volgens de rechtspraak niet als zuiver aanvaarden. Twijfel je, vraag dan advies aan een notaris of erfrechtadvocaat voordat de ontruiming begint. Wij kunnen niet beoordelen wat in jouw situatie verstandig is. Dat is juridisch advies, en dat geven wij niet.",
      },
      {
        h2: "Huurwoning na overlijden",
        p: "Bij een huurwoning zijn de erfgenamen volgens artikel 7:268 van het Burgerlijk Wetboek bevoegd om de huur te beëindigen tegen het eind van de eerste maand na het overlijden. Iemand die samenwoonde met de overledene en een duurzame gezamenlijke huishouding had, kan binnen zes maanden voortzetting van de huur vorderen. Erfgenamen die de erfenis hebben aanvaard, moeten ook achterstallige huur betalen. Neem altijd contact op met de verhuurder, zoals de woningcorporatie, en bespreek de einddatum en de eisen voor de oplevering. Bij vragen helpt het Juridisch Loket.",
      },
      {
        h2: "Wie betaalt de ontruiming?",
        p: "Volgens de Rechtspraak zijn de kosten van de uitvaart, de verklaring van erfrecht, taxatie en de ontruiming van de woning schulden van de nalatenschap. Het geld uit de nalatenschap mag daarvoor worden gebruikt. Bewaar alle facturen. Het notariaat adviseert dat, omdat sommige kosten aftrekbaar zijn van de erfbelasting en andere later met de andere erfgenamen worden verrekend. Is er een executeur, dan regelt die de betaling.",
      },
      {
        h2: "Persoonlijke spullen en papieren",
        lijst: [
          "Zet foto's, brieven, sieraden en spullen met een herinnering apart, voordat het ontruimen begint.",
          "Bewaar belangrijke papieren bij elkaar in één map: testament, polissen, trouwboekje, samenlevingscontract.",
          "Kijk op de bankafschriften naar verzekeringen en abonnementen die nog lopen.",
          "Laat de post doorsturen via de nabestaandenservice van PostNL. Daarvoor heb je de overlijdensakte nodig.",
        ],
      },
      {
        h2: "Wat kost het?",
        p: "De prijs hangt af van de hoeveelheid spullen en van hoe moeilijk de woning bereikbaar is. Hieronder zie je wat een gemiddelde woning kost. Met een paar foto's zie je binnen 1 minuut wat het voor de woning in jouw situatie kost, zonder dat iemand langs hoeft te komen.",
      },
      {
        h2: "Hoe wij het doen",
        p: "Wij gaan zorgvuldig en discreet met de woning en de spullen om. Jij bepaalt wat blijft en wat weg moet, en wij nemen alleen weg wat jij aangeeft. De woning wordt bezemschoon opgeleverd. Je hoeft er zelf niet bij te zijn: de foto's kan iemand ter plaatse maken, en wil je erbij zijn bij de start of de oplevering, dan kan dat.",
      },
    ],
    bronnen: [
      { naam: "Rechtspraak.nl: erfenis aanvaarden of verwerpen", url: "https://www.rechtspraak.nl/Onderwerpen/Erfenis/Paginas/procedure-erfenis-aanvaarden-of-verwerpen.aspx" },
      { naam: "Rijksoverheid: erfenis aanvaarden", url: "https://www.rijksoverheid.nl/onderwerpen/erven/vraag-en-antwoord/erfenis-aanvaarden" },
      { naam: "Rijksoverheid: checklist bij overlijden", url: "https://www.rijksoverheid.nl/onderwerpen/overlijden/vraag-en-antwoord/checklist-bij-overlijden" },
      { naam: "Notaris.nl: checklist wat moet ik regelen na een overlijden", url: "https://notaris.nl/stream/checklist-wat-moet-ik-regelen-na-een-overlijden" },
      { naam: "PostNL: nabestaandenservice", url: "https://www.postnl.nl/ontvangen/post-doorsturen/nabestaandenservice/" },
    ],
    woningen: [2, 3, 4, 6],
    faq: [
      { q: "Mag ik spullen weggooien voordat ik de erfenis heb aanvaard?", a: "Volgens de Rechtspraak geldt opruimen of weggooien van bezittingen van de overledene in principe als zuiver aanvaarden van de erfenis. Wil je dat voorkomen, laat spullen dan tijdelijk opslaan en vraag eerst advies aan een notaris of erfrechtadvocaat." },
      { q: "Wat is het verschil tussen zuiver en beneficiair aanvaarden?", a: "Bij zuiver aanvaarden krijg je alle bezittingen maar ben je ook aansprakelijk voor alle schulden. Bij beneficiair aanvaarden ben je niet aansprakelijk voor schulden boven het vermogen, maar je mag niets houden totdat alle schulden zijn betaald." },
      { q: "Wie betaalt de ontruiming van de woning na een overlijden?", a: "De kosten van de ontruiming zijn volgens de Rechtspraak schulden van de nalatenschap. Het geld uit de nalatenschap mag daarvoor worden gebruikt. Is er een executeur, dan regelt die de betaling. Bewaar de facturen: sommige kosten kun je aftrekken van de erfbelasting, en andere verreken je later met de andere erfgenamen." },
      { q: "Wat kost een verklaring van erfrecht?", a: "Volgens de overheid kost een verklaring van erfrecht tussen de € 298 en € 700, afhankelijk van de notaris, het aantal erfgenamen en hoe ingewikkeld de nalatenschap is. De notaris stelt de verklaring op. Je hebt hem nodig om bij de rekeningen van de overledene te kunnen. Vraag de notaris vooraf om een prijsopgave." },
      { q: "Hoe snel moet de woning leeg zijn na een overlijden?", a: "Dat hangt af van de situatie. Bij een huurwoning zijn de erfgenamen volgens artikel 7:268 BW bevoegd de huur te beëindigen tegen het eind van de eerste maand na het overlijden. Bij een koopwoning bepalen de erfgenamen wanneer de woning leeg moet." },
      { q: "Kan ik eerst spullen uitzoeken voordat de ontruiming begint?", a: "Ja, en dat raden we aan. Zet apart wat je wilt bewaren, zoals foto's, papieren, sieraden en spullen met een herinnering, en laat ons weten waar ze staan. Wij nemen alleen weg wat jij hebt aangegeven. Heb je de erfenis nog niet aanvaard, lees dan eerst op deze pagina wat opruimen juridisch betekent." },
      { q: "Moet ik er zelf bij zijn?", a: "Nee, dat hoeft niet. Bij de boeking spreken we af hoe het gaat. Veel mensen kiezen ervoor om er bij de start of bij de oplevering bij te zijn, en anderen laten het helemaal aan ons over. Dat laatste kan ook als je ver weg woont. Wij nemen alleen weg wat jij hebt aangegeven." },
    ],
  },
  {
    slug: "huurwoning-opleveren",
    kort: "Huurwoning opleveren",
    title: "Huurwoning leeg opleveren: wat moet eruit en wat kost het",
    description:
      "Je huurwoning moet leeg terug naar de verhuurder. Lees wat je moet opleveren, hoe de voor- en eindinspectie werkt en wat wij voor je doen.",
    sub: ["Je huurwoning moet leeg terug naar de verhuurder.", "Wij halen alles weg en leveren hem bezemschoon op."],
    h1: "Huurwoning leeg opleveren",
    intro:
      "Als je de huur opzegt, moet je de woning opleveren aan je verhuurder. Blijft er iets achter, dan kan dat je geld kosten. Hier lees je waar je op moet letten, hoe de inspecties werken en wat wij voor je doen.",
    secties: [
      {
        h2: "Wat moet je opleveren?",
        p: "In de regel lever je de woning op in de staat waarin je hem hebt gekregen. Die staat is vaak vastgelegd in de opnamestaat die je bij de start van de huur kreeg. Normale slijtage hoef je niet te herstellen, maar schade door gebruik en dingen die je zelf hebt aangebracht horen er meestal wel uit. Wat jouw verhuurder precies vraagt, staat in je huurcontract en de opnamestaat. Controleer dat, want wij kunnen niet beoordelen wat jij verplicht bent.",
      },
      {
        h2: "Voorinspectie en eindinspectie",
        genummerd: true,
        lijst: [
          "Voorinspectie. Enkele weken voor het einde van de huur komt de verhuurder kijken wat er nog moet gebeuren. Je krijgt dan een lijst met punten.",
          "Tijd om te herstellen. Tussen de voor- en de eindinspectie krijg je de kans om de gebreken op te lossen. Reken op een paar weken. Plan een ontruiming dus ruim voor de eindinspectie.",
          "Eindinspectie. De verhuurder controleert of alles is gedaan. Pas na de eindinspectie kan de verhuurder herstelkosten vragen. Punten die bij de voorinspectie al zichtbaar waren en niet zijn opgelost, kunnen je dan geld kosten.",
        ],
      },
      {
        h2: "Wat doe je met spullen die achterblijven?",
        p: "De nieuwe huurder is niet verplicht spullen over te nemen. Haal daarom alles weg vóór de einddatum van de huur, tenzij je met je verhuurder of de nieuwe huurder schriftelijk hebt afgesproken dat iets blijft. Leg zo'n afspraak vast, bijvoorbeeld in een e-mail. Wij halen alles weg wat jij aangeeft, en laten staan wat mag blijven.",
      },
      {
        h2: "Extra werkzaamheden voor de oplevering",
        p: "Sommige verhuurders vragen meer dan leeg en bezemschoon, bijvoorbeeld vloeren zonder lijmresten, muren zonder behang of gestopte gaatjes. Dat zijn voorwaarden van de verhuurder, niet iets wat voor iedereen geldt. Heb je het nodig, dan kun je het bij je prijsindicatie kiezen: vloer verwijderen, behang verwijderen, gaatjes stoppen, schilderwerk of gordijnen verwijderen. Je ziet de prijs per onderdeel.",
      },
      {
        h2: "Wat kost het?",
        p: "De prijs hangt af van de hoeveelheid spullen en van hoe moeilijk de woning bereikbaar is. Hieronder zie je wat een gemiddelde woning kost. Met een paar foto's zie je binnen 1 minuut je eigen prijs, en die staat vast na onze controle.",
      },
      {
        h2: "Zo werken wij",
        p: "Je maakt foto's van de woning, ziet je prijs en kiest een datum ruim voor de eindinspectie. Wij halen alles weg wat jij aangeeft, voeren af wat weg moet en leveren de woning bezemschoon op. Je hoeft er niet bij te zijn.",
      },
    ],
    bronnen: [
      { naam: "Juridisch Loket: huurwoning opleveren", url: "https://www.juridischloket.nl/wonen-en-buren/huurwoning/huurwoning-opleveren/" },
      { naam: "Kassa: zo lever je je huurwoning op", url: "https://www.bnnvara.nl/kassa/artikelen/zo-moet-jij-jouw-huurwoning-opleveren-als-je-verhuist" },
    ],
    woningen: [1, 3, 4, 5],
    faq: [
      { q: "Wanneer moet een huurwoning leeg zijn?", a: "Op de datum waarop de huur eindigt. Kijk in je huurcontract en in de afspraken met de verhuurder voor de precieze datum en de voorwaarden. Heb je de huur zelf opgezegd, dan staat de einddatum in de opzegging. Plan de ontruiming ruim voor die datum, zodat er nog tijd is om iets bij te werken als de verhuurder dat vraagt." },
      { q: "Wat kost het ontruimen van een appartement?", a: "Bij ons kost een appartement van circa 30 m³ inboedel €1.052, inclusief btw, afvoer en een bezemschone oplevering. Je eigen prijs hangt af van wat er in jouw appartement staat, en van de verdieping en de lift. Maak een paar foto's, dan zie je binnen 1 minuut je prijs. Die staat vast na onze controle van je foto's." },
      { q: "Halen jullie alles weg?", a: "We halen weg wat jij aangeeft. Bespreek bij de boeking wat mag blijven, bijvoorbeeld wat je verhuurder overneemt, zoals vloerbedekking of gordijnen. Wat niet is afgesproken, blijft staan. Wil je dat ook de vloer, het behang of de gordijnen eruit gaan, dan kies je dat als extra bij je prijsindicatie en zie je de prijs per onderdeel." },
      { q: "Wanneer is de voorinspectie?", a: "Enkele weken voor het einde van de huur. De verhuurder komt dan kijken wat je nog moet doen, en je krijgt daarna de kans om dat op te lossen voor de eindinspectie. Plan een ontruiming daarom niet op de laatste dag, maar ruim van tevoren. Dan is er nog tijd om iets bij te werken als de verhuurder dat vraagt." },
      { q: "Wat als de verhuurder meer vraagt dan bezemschoon?", a: "Dan kun je extra werkzaamheden bij je prijsindicatie kiezen, zoals vloer verwijderen, behang verwijderen, gaatjes stoppen of schilderwerk. Je ziet de prijs per onderdeel en betaalt alleen voor wat je kiest. Twijfel je of de verhuurder dit mag vragen, kijk dan in je huurcontract of vraag het het Juridisch Loket." },
    ],
  },
  {
    slug: "spoedontruiming",
    kort: "Spoedontruiming",
    title: "Spoedontruiming: woning snel leeg, zie meteen je prijs",
    description:
      "Spoedontruiming nodig? Zie binnen 1 minuut je prijs, boek direct en bel ons voor de eerstvolgende beschikbare datum.",
    sub: ["Moet de woning snel leeg? Zie binnen 1 minuut je prijs.", "Boek direct, of bel ons voor de eerstvolgende datum."],
    h1: "Spoedontruiming nodig",
    intro:
      "Soms moet een woning snel leeg: de sleutel moet over een paar dagen in, of een koper wacht. Met onze prijsindicatie zie je meteen wat het kost, zonder te wachten op een offerte of huisbezoek.",
    secties: [
      {
        h2: "Zo ga je snel",
        lijst: [
          "Maak een paar foto's van de kamers die leeg moeten.",
          "Zie binnen 1 minuut je prijs.",
          "Boek direct, of bel ons als je haast hebt en liever eerst overlegt.",
        ],
      },
      {
        h2: "Hoe snel kunnen we komen?",
        p: "Dat hangt af van de drukte. Bel ons voor de eerstvolgende beschikbare datum, dan kijken we wat er kan.",
      },
      {
        h2: "Wat kost het?",
        p: "De prijzen hieronder zijn voor een gemiddelde woning. Met foto's zie je je eigen prijs.",
      },
    ],
    woningen: [1, 3, 4, 5],
    faq: [
      {
        q: "Hoe snel kan een woning leeg zijn?",
        a: "Dat hangt af van de planning en van de hoeveelheid spullen. Je ziet binnen 1 minuut je prijs en kunt direct een datum boeken. Is de eerstvolgende datum je te laat, bel ons dan op 06 84 16 82 27, dan kijken we wat er kan. Beloof je niets aan je verhuurder of koper voordat de datum bevestigd is.",
      },
      {
        q: "Hoeveel kost een snelle ontruiming?",
        a: "De prijzen staan op deze pagina en zijn gebaseerd op de hoeveelheid spullen, ook als het snel moet. Bij ons kost een appartement €1.052 en een tussenwoning €1.720, inclusief btw, afvoer en een bezemschone oplevering. Voor jouw eigen prijs maak je een paar foto's, en die zie je binnen 1 minuut.",
      },
    ],
  },
  {
    slug: "vervuilde-woning",
    kort: "Vervuilde woning ontruimen",
    title: "Vervuilde woning ontruimen: kosten en aanpak, zonder oordeel",
    description:
      "Een sterk vervuilde of volgestapelde woning leeghalen? Wij ruimen op zonder oordeel. Lees hoe we het aanpakken, wanneer hulp nodig is en wat het kost.",
    sub: ["Een volle of vervuilde woning, daar hoef je je niet voor te schamen.", "Wij ruimen op, zonder oordeel."],
    h1: "Vervuilde woning ontruimen",
    intro:
      "Een woning kan zo vol of vervuild raken dat je niet meer weet waar je moet beginnen. Dat overkomt veel mensen, en je hoeft je er niet voor te schamen. Hier lees je hoe wij het aanpakken en wanneer het verstandig is ook hulp van anderen te vragen.",
    secties: [
      {
        h2: "Hoe pakken we het aan?",
        genummerd: true,
        lijst: [
          "Foto's maken. Maak foto's van alle ruimtes, ook van de plekken waar je je het meest voor schaamt. Zo zien wij wat er speelt, en kunnen we een goede inschatting maken.",
          "Prijs zien. Onze AI rekent met de foto's je prijs uit. Is de situatie bijzonder, bijvoorbeeld heel veel afval of een lastige toegang, dan bespreken wij dat met je voordat we beginnen.",
          "Afspraken maken. We bepalen samen de datum en wat er blijft. Zet vooraf apart wat je wilt houden, zoals papieren en foto's.",
          "Opruimen. Ons team haalt de woning leeg en voert het afval af, rustig en zonder oordeel.",
          "Bezemschoon opleveren. De woning wordt leeg en bezemschoon opgeleverd. Diepe schoonmaak valt hier niet onder.",
        ],
      },
      {
        h2: "Wanneer is hulp van de gemeente of zorg nodig?",
        p: "Een woning kan vol raken om redenen die meer zijn dan rommel, zoals verzamelen, problemen met gezondheid of eenzaamheid. Gemeenten en woningcorporaties werken daarom vaak samen met zorg en hulpverleners bij ernstige woningvervuiling, en ontruimen tegen de wil van een bewoner is een laatste redmiddel. Hulpverleners mogen bovendien alleen met toestemming van de bewoner opruimen. Merk je dat dit bij jou of iemand in je omgeving speelt, vraag dan ook hulp aan je gemeente of huisarts. Opruimen helpt, maar het lost de oorzaak niet altijd op.",
      },
      {
        h2: "Wat kost het?",
        p: "De prijzen hieronder gelden voor een woning met een gemiddelde inboedel. Bij een sterke vervuiling is er meer afval en kost het meer tijd, en dan ligt de prijs hoger. Met je foto's zie je wat het voor jouw woning wordt, en die prijs staat vast na onze controle.",
      },
      {
        h2: "Hoe wij omgaan met de bewoner",
        p: "Respectvol en zonder oordeel. We komen om te helpen, niet om iemand aan te spreken op zijn situatie. Is de bewoner erbij, dan nemen we de tijd om uit te leggen wat we doen. Wil iemand dat bepaalde spullen blijven, dan blijven ze. Zeg bij de boeking wat belangrijk is, dan houden we daar rekening mee.",
      },
    ],
    bronnen: [
      { naam: "Binnenlands Bestuur: eerst het hulpplan, dan pas poetsen", url: "https://www.binnenlandsbestuur.nl/sociaal/it-personeel/eerst-het-hulpplan-dan-pas-poetsen" },
      { naam: "Binnenlands Bestuur: stijgend aantal meldingen hoarding en woningvervuiling", url: "https://www.binnenlandsbestuur.nl/sociaal/stijgend-aantal-meldingen-hoarding-en-woningvervuiling" },
    ],
    woningen: [1, 3, 4, 5],
    faq: [
      { q: "Kan ik foto's sturen van een erg vervuilde woning?", a: "Ja. Hoe completer de foto's, hoe beter wij kunnen inschatten wat er moet gebeuren en wat het kost. Maak ze ook van de ruimtes waar je je het meest voor schaamt. Wij oordelen niet, en we hebben het eerder gezien. Is de situatie bijzonder, bijvoorbeeld veel afval of een lastige toegang, dan bespreken we dat voor de ontruiming met je." },
      { q: "Is een vervuilde woning duurder om te ontruimen?", a: "Vaak wel, omdat er meer afval is en het werk meer tijd kost. Een volle woning vraagt meer ritten naar de afvoer en meer mankracht. Met je foto's zie je wat het voor jouw situatie wordt. Is de woning zo vol dat de foto's niet alles tonen, dan laten wij dat vooraf weten en passen we de prijs aan, voordat we beginnen." },
      { q: "Hoe gaan jullie met de bewoner om?", a: "Respectvol en zonder oordeel. We komen om te helpen, niet om iemand aan te spreken op zijn situatie. Is de bewoner erbij, dan nemen we de tijd om uit te leggen wat we doen. Wil iemand dat bepaalde spullen blijven, dan blijven ze. Zeg bij de boeking wat belangrijk is, dan houden we daar rekening mee." },
      { q: "Doen jullie ook een diepe schoonmaak?", a: "Nee. Wij halen de woning leeg en leveren hem bezemschoon op. Een diepe schoonmaak, bijvoorbeeld bij sterke vervuiling van wanden of vloeren, valt daar niet onder. Wil je dat de vloer eruit gaat of de muren opnieuw worden geschilderd, dan kun je dat als extra bij je prijsindicatie kiezen. Je ziet de prijs per onderdeel." },
    ],
  },
];

export const SITUATIES: Situatie[] = [...BASIS, ...EXTRAS];

export const situatieBySlug = (slug: string) => SITUATIES.find((s) => s.slug === slug);
