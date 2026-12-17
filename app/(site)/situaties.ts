export type Situatie = {
  slug: string;
  kort: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  secties: { h2: string; p?: string; lijst?: string[] }[];
  woningen: number[]; // indexen in KOSTEN
  faq: { q: string; a: string }[];
};

export const SITUATIES: Situatie[] = [
  {
    slug: "na-overlijden",
    kort: "Ontruimen na overlijden",
    title: "Huis ontruimen na overlijden: stappen en kosten",
    description:
      "Een huis leeghalen na een overlijden: wat regel je eerst, wat doe je met de spullen en wat kost het? Respectvol en discreet, met meteen je richtprijs.",
    h1: "Huis ontruimen na overlijden",
    intro:
      "Na een overlijden moet er vaak ook een woning leeg. Dat is zwaar, en je weet niet waar je moet beginnen. Hier lees je wat je kunt regelen, en hoe je zonder huisbezoek meteen ziet wat het ongeveer kost.",
    secties: [
      {
        h2: "Waar begin je?",
        lijst: [
          "Overleg met de andere erfgenamen wat er met de woning en de spullen gebeurt. Is er een notaris betrokken, vraag dan wanneer de woning leeg mag.",
          "Zoek eerst de belangrijke dingen: papieren, sieraden, foto's, en alles wat je wilt bewaren. Zet dat apart voordat de ontruiming begint.",
          "Bepaal wat er met de rest gebeurt: wat verdeeld wordt, wat naar een goed doel gaat en wat weg kan.",
          "Plan daarna de ontruiming. Dan hoef je zelf niets meer te sjouwen of af te voeren.",
        ],
      },
      {
        h2: "Hoe wij ermee omgaan",
        p: "Een woning na een overlijden is geen gewone klus. We gaan zorgvuldig en discreet met de spullen om. Jij bepaalt wat blijft en wat weg moet, en wij voeren dat uit.",
      },
      {
        h2: "Wat kost het?",
        p: "De prijs hangt af van de hoeveelheid spullen. Hieronder zie je wat een gemiddelde woning kost. Met een paar foto's zie je binnen 1 minuut wat het voor de woning in jouw situatie kost, zonder dat er iemand langs hoeft te komen.",
      },
    ],
    woningen: [2, 3, 4, 6],
    faq: [
      {
        q: "Hoe snel moet de woning na een overlijden leeg zijn?",
        a: "Dat hangt af van de situatie. Bij een huurwoning heb je te maken met de opzegtermijn en de afspraken met de verhuurder. Bij een koopwoning bepalen de erfgenamen, eventueel samen met de notaris, wanneer de woning leeg moet.",
      },
      {
        q: "Kan ik zelf eerst spullen uitzoeken?",
        a: "Ja, en dat raden we aan. Zet apart wat je wilt bewaren. De rest halen wij weg op de afgesproken dag.",
      },
      {
        q: "Hoeveel kost het om een huis na een overlijden te ontruimen?",
        a: "Dat hangt af van de hoeveelheid inboedel. De richtprijzen per woningtype staan op deze pagina. Met foto's van de kamers zie je je eigen prijs.",
      },
      {
        q: "Moet ik zelf aanwezig zijn?",
        a: "Dat spreken we af bij de boeking. Veel mensen kiezen ervoor om er bij de start of bij de oplevering bij te zijn.",
      },
    ],
  },
  {
    slug: "senioren-verhuizing",
    kort: "Senioren: woning leeghalen",
    title: "Seniorenverhuizing: woning ontruimen bij de overstap naar zorg of kleiner wonen",
    description:
      "Naar een kleinere woning of een zorginstelling? We halen de woning leeg wanneer het jou uitkomt, met een duidelijke prijs vooraf. Bekijk de richtprijzen.",
    h1: "Woning ontruimen bij een seniorenverhuizing",
    intro:
      "Verhuis je naar een kleinere woning, een seniorenflat of een zorginstelling? Dan blijft er vaak meer achter dan je mee kunt nemen. Wij halen het leeg, zodat jij je op de verhuizing kunt richten.",
    secties: [
      {
        h2: "Wat blijft er over?",
        p: "Een kleinere woning of een zorgkamer heeft minder ruimte. Kies eerst wat er mee gaat, en de rest halen wij weg. Dat scheelt je een hoop gesjouw en gedoe.",
      },
      {
        h2: "Rustig en op jouw tempo",
        p: "We plannen de ontruiming samen met jou, bijvoorbeeld pas nadat je zelf bent verhuisd. Zo hoef je niets te haasten.",
      },
      {
        h2: "Wat kost het?",
        p: "De richtprijzen hieronder zijn voor een gemiddelde woning. Met een paar foto's zie je binnen 1 minuut je eigen prijs. Familie of een kennis kan die foto's ook voor je maken.",
      },
    ],
    woningen: [0, 2, 3, 4],
    faq: [
      {
        q: "Kan de ontruiming na mijn verhuizing plaatsvinden?",
        a: "Ja. We spreken een datum af die jou uitkomt, bijvoorbeeld als je al in je nieuwe woning zit.",
      },
      {
        q: "Wat kost het leeghalen van een seniorenflat?",
        a: "Zie de tabel op deze pagina voor de richtprijs. Met foto's van jouw woning zie je de prijs die erbij hoort.",
      },
      {
        q: "Kunnen mijn kinderen dit voor mij regelen?",
        a: "Ja. Iedereen kan de foto's maken en de prijsindicatie aanvragen. Dat hoeft niet de bewoner zelf te zijn.",
      },
    ],
  },
  {
    slug: "huurwoning-opleveren",
    kort: "Huurwoning opleveren",
    title: "Huurwoning leeg opleveren: ontruimen zonder gedoe",
    description:
      "Je huurwoning moet leeg terug naar de verhuurder? Wij halen alles weg, zodat je op tijd oplevert. Bekijk de richtprijzen en zie meteen je eigen prijs.",
    h1: "Huurwoning leeg opleveren",
    intro:
      "Als je de huur opzegt, moet je de woning leeg opleveren. Blijft er nog iets achter, dan krijg je vaak extra kosten van de verhuurder. Wij halen alles weg, zodat de woning leeg is op de dag dat je hem inlevert.",
    secties: [
      {
        h2: "Wat verwacht de verhuurder?",
        p: "Check in je huurcontract en in de afspraken met de verhuurder wat je moet achterlaten en in welke staat. Is er een opleverlijst, houd die dan bij de hand, zodat we weten wat er weg moet.",
      },
      {
        h2: "Op tijd klaar",
        p: "Plan de ontruiming ruim voor de opleverdatum. Dan is er nog tijd om iets bij te werken als dat nodig is.",
      },
      {
        h2: "Wat kost het?",
        p: "De richtprijzen hieronder zijn voor een gemiddelde woning. Met een paar foto's zie je je eigen prijs binnen 1 minuut.",
      },
    ],
    woningen: [1, 3, 4, 5],
    faq: [
      {
        q: "Wanneer moet een huurwoning leeg zijn?",
        a: "Op de datum waarop de huur eindigt. Kijk in je huurcontract en in de afspraken met de verhuurder voor de precieze datum en voorwaarden.",
      },
      {
        q: "Wat kost het ontruimen van een appartement?",
        a: "Zie de tabel op deze pagina voor een richtprijs. Met foto's van jouw woning zie je je eigen prijs.",
      },
      {
        q: "Halen jullie alles weg?",
        a: "We halen weg wat jij aangeeft. Bespreek bij de boeking wat er mag blijven, bijvoorbeeld wat je verhuurder overneemt.",
      },
    ],
  },
  {
    slug: "snel-ontruimen",
    kort: "Snel ontruimen",
    title: "Woning snel ontruimen: haast? Zie meteen je prijs",
    description:
      "Moet een woning snel leeg? Zie binnen 1 minuut je richtprijs, boek direct en bel ons voor de eerstvolgende beschikbare datum.",
    h1: "Woning snel ontruimen",
    intro:
      "Soms moet een woning snel leeg: de sleutel moet over een paar dagen in, of een koper wacht. Met onze prijsindicatie zie je meteen wat het kost, zonder te wachten op een offerte of huisbezoek.",
    secties: [
      {
        h2: "Zo ga je snel",
        lijst: [
          "Maak een paar foto's van de kamers die leeg moeten.",
          "Zie binnen 1 minuut je richtprijs.",
          "Boek direct, of bel ons als je haast hebt en liever eerst overlegt.",
        ],
      },
      {
        h2: "Hoe snel kunnen we komen?",
        p: "Dat hangt af van de drukte. Bel ons voor de eerstvolgende beschikbare datum, dan kijken we wat er kan.",
      },
      {
        h2: "Wat kost het?",
        p: "De richtprijzen hieronder zijn voor een gemiddelde woning. Met foto's zie je je eigen prijs.",
      },
    ],
    woningen: [1, 3, 4, 5],
    faq: [
      {
        q: "Hoe snel kan een woning leeg zijn?",
        a: "Dat hangt af van de planning. Bel ons voor de eerstvolgende datum.",
      },
      {
        q: "Hoeveel kost een snelle ontruiming?",
        a: "De richtprijzen staan op deze pagina. Zie je eigen prijs met foto's van de woning.",
      },
    ],
  },
  {
    slug: "vervuilde-woning",
    kort: "Vervuilde woning ontruimen",
    title: "Vervuilde woning ontruimen: kosten en aanpak",
    description:
      "Een sterk vervuilde of volgestapelde woning leeghalen? Wij ruimen op zonder oordeel. Bekijk de richtprijzen en stuur foto's voor je eigen prijs.",
    h1: "Vervuilde woning ontruimen",
    intro:
      "Een woning kan zo vol of vervuild raken dat je zelf niet meer weet waar je moet beginnen. Dat overkomt veel mensen, en je hoeft je er niet voor te schamen. Wij ruimen het op, zonder oordeel.",
    secties: [
      {
        h2: "Hoe pakken we het aan?",
        p: "Je stuurt foto's van de woning, ook van de ruimtes waar je je het meest voor schaamt. Zo zien we wat er speelt en kunnen we een goede inschatting maken. Daarna plannen we de ontruiming en halen we de woning leeg.",
      },
      {
        h2: "Waarom foto's belangrijk zijn",
        p: "Bij een vervuilde woning zit er vaak meer in dan je op het eerste gezicht ziet. Hoe completer de foto's, hoe beter de prijs klopt. Is er veel afval of is de situatie bijzonder, dan bespreken we dat voor de ontruiming met je.",
      },
      {
        h2: "Wat kost het?",
        p: "De richtprijzen hieronder gelden voor een woning met een gemiddelde inboedel. Bij een sterke vervuiling kan er meer afval zijn, en dan ligt de prijs hoger. Met je foto's zie je wat het voor jouw woning wordt.",
      },
    ],
    woningen: [1, 3, 4, 5],
    faq: [
      {
        q: "Kan ik foto's sturen van een erg vervuilde woning?",
        a: "Ja. Hoe completer de foto's, hoe beter wij kunnen inschatten wat er moet gebeuren. Je hoeft je nergens voor te schamen.",
      },
      {
        q: "Is een vervuilde woning duurder om te ontruimen?",
        a: "Vaak wel, omdat er meer afval is en het werk meer tijd kost. Met je foto's zie je de richtprijs voor jouw situatie.",
      },
      {
        q: "Hoe gaan jullie met de bewoner om?",
        a: "Respectvol en zonder oordeel. We komen om te helpen en praten niemand aan.",
      },
    ],
  },
];

export const situatieBySlug = (slug: string) => SITUATIES.find((s) => s.slug === slug);
