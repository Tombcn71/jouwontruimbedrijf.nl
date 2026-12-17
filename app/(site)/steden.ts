import { TEKSTEN } from "./steden-teksten";

export type Stad = {
  slug: string;
  naam: string;
  provincie: "Zuid-Holland" | "Noord-Holland" | "Utrecht";
  /** Eén zin die de stad kenmerkt, voor de introductie. */
  kenmerk: string;
  wijken: string[];
  corporaties?: string[];
  /** Eigen alinea over woningen en ontruimen in deze stad. */
  bijzonder: string;
  buren: string[]; // slugs
};

export const PROVINCIES = ["Zuid-Holland", "Noord-Holland", "Utrecht"] as const;

const ALLE_STEDEN: Stad[] = [
  // ---------------------------------------------------------------- Zuid-Holland
  {
    slug: "den-haag", naam: "Den Haag", provincie: "Zuid-Holland",
    kenmerk: "van herenhuizen in het Statenkwartier tot flats in Escamp",
    wijken: ["Scheveningen", "Segbroek", "Laak", "Escamp", "Loosduinen", "Centrum"],
    corporaties: ["Staedion", "Haag Wonen"],
    bijzonder: "Den Haag heeft veel verschillende soorten woningen: ruime herenhuizen en villa's in de statige wijken, dichtbebouwde stadsbuurten, en veel flats en portiekwoningen in onder andere Escamp en Laak. Bij flats is het belangrijk of er een lift is. In veel Haagse straten is parkeren beperkt, dus plannen we de plek voor de bus van tevoren.",
    buren: ["delft", "zoetermeer", "leiden"],
  },
  {
    slug: "rotterdam", naam: "Rotterdam", provincie: "Zuid-Holland",
    kenmerk: "van wederopbouwflats tot ruime woningen in Kralingen",
    wijken: ["Kralingen", "Delfshaven", "Charlois", "IJsselmonde", "Feijenoord", "Hoogvliet", "Prins Alexander", "Overschie"],
    corporaties: ["Woonstad Rotterdam", "Havensteder"],
    bijzonder: "Rotterdam is na de oorlog opnieuw opgebouwd, en dat zie je aan de woningen: veel flats en portiekwoningen, vaak zonder lift, met smalle trappen. Dat maakt een ontruiming zwaarder en dat zit in de prijs verwerkt. In de ruimere wijken, zoals Kralingen en Prins Alexander, vind je veel eengezinswoningen.",
    buren: ["schiedam", "vlaardingen", "dordrecht"],
  },
  {
    slug: "leiden", naam: "Leiden", provincie: "Zuid-Holland",
    kenmerk: "een historische binnenstad en veel studentenkamers",
    wijken: ["Binnenstad", "Merenwijk", "Stevenshof", "Roomburg", "Zuid-West"],
    corporaties: ["Portaal", "De Sleutels", "Ons Doel"],
    bijzonder: "In de Leidse binnenstad zijn de straten smal en de trappen steil, en de bus kan niet altijd voor de deur staan. Dat bekijken we vooraf met je. Leiden is ook een studentenstad: voor het leeghalen van een kamer of klein appartement zie je de richtprijs binnen een minuut.",
    buren: ["den-haag", "alphen-aan-den-rijn", "delft"],
  },
  {
    slug: "dordrecht", naam: "Dordrecht", provincie: "Zuid-Holland",
    kenmerk: "een oude binnenstad en rustige woonwijken",
    wijken: ["Binnenstad", "Krispijn", "Wielwijk", "Crabbehof", "Sterrenburg", "Dubbeldam", "Stadspolders"],
    corporaties: ["Woonbron", "Trivire"],
    bijzonder: "Dordrecht heeft een oude binnenstad met smalle straten en panden met steile trappen. Buiten het centrum staan veel naoorlogse woningen in wijken als Sterrenburg en Dubbeldam, meestal goed bereikbaar voor de bus.",
    buren: ["rotterdam", "schiedam"],
  },
  {
    slug: "zoetermeer", naam: "Zoetermeer", provincie: "Zuid-Holland",
    kenmerk: "veel rijtjeshuizen en flats uit de groeiperiode van de stad",
    wijken: ["Rokkeveen", "Seghwaert", "Meerzicht", "Palenstein", "Buytenwegh"],
    bijzonder: "Zoetermeer is vanaf de jaren zeventig snel gegroeid. Daardoor vind je er veel rijtjeshuizen en flats uit dezelfde periode, vaak in wijken met goede parkeerplekken. Dat maakt het meestal makkelijk om met een bus voor de deur te staan.",
    buren: ["den-haag", "gouda", "leiden"],
  },
  {
    slug: "delft", naam: "Delft", provincie: "Zuid-Holland",
    kenmerk: "grachten, een historisch centrum en een grote studentenpopulatie",
    wijken: ["Centrum", "Voorhof", "Buitenhof", "Tanthof", "Harnaschpolder"],
    corporaties: ["Vidomes", "Woonbron", "Stedelink", "DUWO"],
    bijzonder: "Delft heeft een historisch centrum langs de grachten, waar de bus niet altijd voor de deur kan staan. Er wonen veel studenten, en elk jaar worden er kamers leeg opgeleverd. Buiten het centrum, in wijken zoals Tanthof en Voorhof, staan veel flats en rijtjeshuizen.",
    buren: ["den-haag", "rotterdam", "schiedam"],
  },
  {
    slug: "gouda", naam: "Gouda", provincie: "Zuid-Holland",
    kenmerk: "een compacte oude binnenstad met rustige woonwijken eromheen",
    wijken: ["Binnenstad", "Goverwelle", "Bloemendaal", "Korte Akkeren", "Westergouwe"],
    corporaties: ["Mozaïek Wonen", "Woonpartners Midden-Holland"],
    bijzonder: "In de Goudse binnenstad staan oude panden met smalle trappen, en de bus kan niet overal voor de deur komen. In wijken als Goverwelle en Bloemendaal staan meer eengezinswoningen en flats die makkelijker bereikbaar zijn.",
    buren: ["zoetermeer", "alphen-aan-den-rijn"],
  },
  {
    slug: "alphen-aan-den-rijn", naam: "Alphen aan den Rijn", provincie: "Zuid-Holland",
    kenmerk: "een groene gemeente met dorpen langs de Rijn",
    wijken: ["Alphen aan den Rijn", "Boskoop", "Hazerswoude", "Koudekerk aan den Rijn", "Zwammerdam", "Aarlanderveen", "Benthuizen"],
    bijzonder: "Alphen aan den Rijn en de dorpen eromheen hebben een mix van nieuwbouwwijken, rijtjeshuizen en oudere woningen langs het water. De meeste woningen zijn goed bereikbaar voor de bus.",
    buren: ["leiden", "gouda", "zoetermeer"],
  },
  {
    slug: "schiedam", naam: "Schiedam", provincie: "Zuid-Holland",
    kenmerk: "een oude havenstad vlak naast Rotterdam",
    wijken: ["Nieuwland", "Groenoord", "Kethel", "Woudhoek", "Oost"],
    corporaties: ["Woonplus"],
    bijzonder: "Schiedam is een oude havenstad. Er staan veel flats, zoals in Groenoord, en panden met smalle trappen in de oude binnenstad. Bij flats kijken we altijd of er een lift is, want dat scheelt veel tijd.",
    buren: ["rotterdam", "vlaardingen", "delft"],
  },
  {
    slug: "vlaardingen", naam: "Vlaardingen", provincie: "Zuid-Holland",
    kenmerk: "een havenstad aan de Nieuwe Maas",
    wijken: ["Westwijk", "Holy", "Babberspolder", "Vlaardinger Ambacht"],
    corporaties: ["Waterweg Wonen"],
    bijzonder: "In Vlaardingen vind je een mix van oudere woningen bij de haven en naoorlogse wijken met flats en rijtjeshuizen, zoals Westwijk en Holy. De meeste woningen zijn goed bereikbaar.",
    buren: ["schiedam", "rotterdam"],
  },
  // ---------------------------------------------------------------- Noord-Holland
  {
    slug: "amsterdam", naam: "Amsterdam", provincie: "Noord-Holland",
    kenmerk: "van grachtenpanden tot flats in Nieuw-West",
    wijken: ["Centrum", "Zuid", "West", "Oost", "Noord", "Nieuw-West", "Zuidoost", "IJburg"],
    corporaties: ["Ymere", "Eigen Haard", "Stadgenoot", "De Key", "Rochdale", "De Alliantie"],
    bijzonder: "In Amsterdam staan veel oude panden met smalle, steile trappen. Grote spullen gaan daar vaak via het raam naar beneden, met een hijsbalk, en dat kost meer tijd. In nieuwere wijken zoals Nieuw-West en IJburg staan juist ruimere appartementen, vaak met een lift. Parkeren en laden en lossen vragen in de stad extra planning.",
    buren: ["amstelveen", "zaanstad", "haarlem"],
  },
  {
    slug: "haarlem", naam: "Haarlem", provincie: "Noord-Holland",
    kenmerk: "een gezellige binnenstad en groene woonwijken",
    wijken: ["Centrum", "Schalkwijk", "Haarlem-Noord", "Zuid-West", "Heemstede"],
    corporaties: ["Elan Wonen", "Pré Wonen"],
    bijzonder: "In het centrum van Haarlem zijn de straten smal en de huizen oud, met steile trappen. In wijken als Schalkwijk staan veel flats en eengezinswoningen, meestal goed bereikbaar. Bij flats kijken we of er een lift is.",
    buren: ["amsterdam", "zaanstad", "haarlemmermeer"],
  },
  {
    slug: "zaanstad", naam: "Zaanstad", provincie: "Noord-Holland",
    kenmerk: "de Zaanse dorpen langs de Zaan",
    wijken: ["Zaandam", "Zaandijk", "Koog aan de Zaan", "Wormerveer", "Krommenie", "Assendelft"],
    corporaties: ["Parteon", "Rochdale", "ZVH"],
    bijzonder: "Zaanstad bestaat uit meerdere plaatsen, van Zaandam tot Krommenie. Je vindt er rijtjeshuizen, flats en oudere woningen. Rond het centrum van Zaandam zijn veel flats en appartementen, in de dorpen meer eengezinswoningen.",
    buren: ["amsterdam", "haarlem", "purmerend"],
  },
  {
    slug: "alkmaar", naam: "Alkmaar", provincie: "Noord-Holland",
    kenmerk: "een oude binnenstad met grachten en ruime woonwijken",
    wijken: ["Binnenstad", "Overdie", "Oudorp", "Daalmeer", "Boekelermeer", "Westerhout"],
    corporaties: ["Woonwaard"],
    bijzonder: "In de binnenstad van Alkmaar staan oude panden met smalle trappen, waar de bus niet altijd voor de deur kan staan. De wijken eromheen, zoals Overdie en Oudorp, bestaan uit rijtjeshuizen en flats die makkelijker bereikbaar zijn.",
    buren: ["hoorn", "zaanstad", "den-helder"],
  },
  {
    slug: "amstelveen", naam: "Amstelveen", provincie: "Noord-Holland",
    kenmerk: "veel appartementen en ruime woningen",
    wijken: ["Bovenkerk", "Westwijk", "Randwijck", "Keizer Karelpark", "Elsrijk", "Groenelaan"],
    bijzonder: "In Amstelveen staan veel appartementen, vaak met een lift, en ruimere woningen in wijken als Elsrijk en het Keizer Karelpark. Veel flats hebben een inpandige berging, die ook leeg moet. Die tellen we mee in de prijs.",
    buren: ["amsterdam", "haarlemmermeer", "haarlem"],
  },
  {
    slug: "hilversum", naam: "Hilversum", provincie: "Noord-Holland",
    kenmerk: "ruime villa's en groene wijken in het Gooi",
    wijken: ["Kerkelanden", "Liebergen", "Anna's Hoeve", "Hilversum-Noord", "Hilversum-Zuid"],
    corporaties: ["Dudok Wonen", "De Alliantie", "Habion"],
    bijzonder: "In Hilversum en het Gooi staan veel ruime woningen en villa's, vaak met zolder, kelder en tuinberging. Dan is er meer inboedel dan je op het eerste gezicht denkt. Met foto's van elke ruimte zie je wat het kost.",
    buren: ["amsterdam", "purmerend"],
  },
  {
    slug: "purmerend", naam: "Purmerend", provincie: "Noord-Holland",
    kenmerk: "een snel gegroeide stad met veel rijtjeshuizen en flats",
    wijken: ["Weidevenne", "Overwhere", "Wheermolen", "Gors", "Binnenstad"],
    corporaties: ["Intermaris", "Rochdale", "Wooncompagnie"],
    bijzonder: "Purmerend is vanaf de jaren zeventig flink gegroeid. Daardoor vind je er veel rijtjeshuizen en flats uit dezelfde periode, vaak goed bereikbaar voor de bus.",
    buren: ["zaanstad", "amsterdam", "hoorn"],
  },
  {
    slug: "haarlemmermeer", naam: "Haarlemmermeer", provincie: "Noord-Holland",
    kenmerk: "Hoofddorp, Nieuw-Vennep en de dorpen in de polder",
    wijken: ["Hoofddorp", "Nieuw-Vennep", "Badhoevedorp", "Floriande", "Overbos", "Toolenburg"],
    bijzonder: "In Haarlemmermeer staan veel nieuwere woningen: eengezinswoningen en appartementen, vaak met een lift en goede parkeerplek. Dat maakt een ontruiming meestal overzichtelijk.",
    buren: ["haarlem", "amstelveen", "amsterdam"],
  },
  {
    slug: "den-helder", naam: "Den Helder", provincie: "Noord-Holland",
    kenmerk: "een kuststad aan de top van Noord-Holland",
    wijken: ["Julianadorp", "Huisduinen", "Nieuw Den Helder", "De Schooten", "Oud Den Helder"],
    corporaties: ["Woningstichting Den Helder"],
    bijzonder: "In Den Helder en Julianadorp staan veel rijtjeshuizen en flats, vaak met een berging of garage. Die tellen mee in de ontruiming.",
    buren: ["alkmaar", "hoorn"],
  },
  {
    slug: "hoorn", naam: "Hoorn", provincie: "Noord-Holland",
    kenmerk: "een historische havenstad in West-Friesland",
    wijken: ["Binnenstad", "Kersenboogerd", "Risdam", "Grote Waal", "Blokker"],
    corporaties: ["Intermaris"],
    bijzonder: "In de binnenstad van Hoorn staan oude panden met smalle trappen, waar de bus niet altijd voor de deur kan staan. In wijken als Kersenboogerd staan veel eengezinswoningen die goed bereikbaar zijn.",
    buren: ["alkmaar", "purmerend", "zaanstad"],
  },
  // ---------------------------------------------------------------- Utrecht
  {
    slug: "utrecht", naam: "Utrecht", provincie: "Utrecht",
    kenmerk: "van de oude binnenstad tot Leidsche Rijn",
    wijken: ["Binnenstad", "Overvecht", "Zuilen", "Kanaleneiland", "Ondiep", "Leidsche Rijn"],
    corporaties: ["Woonin", "Portaal", "Bo-Ex", "SSH", "GroenWest"],
    bijzonder: "Utrecht heeft een oude binnenstad met werven en smalle trappen, en grote wijken daaromheen, van Overvecht en Kanaleneiland tot Leidsche Rijn.",
    buren: ["nieuwegein", "houten", "zeist"],
  },
  {
    slug: "amersfoort", naam: "Amersfoort", provincie: "Utrecht",
    kenmerk: "een oude binnenstad met de Koppelpoort en grote woonwijken",
    wijken: ["Binnenstad", "Liendert", "Randenbroek", "Kruiskamp", "Rustenburg", "Schuilenburg"],
    corporaties: ["De Alliantie", "Portaal", "Omnia Wonen"],
    bijzonder: "Amersfoort heeft een middeleeuwse binnenstad en wijken uit verschillende tijden. De Alliantie en Portaal verhuren de meeste corporatiewoningen.",
    buren: ["soest", "utrecht", "veenendaal"],
  },
  {
    slug: "houten", naam: "Houten", provincie: "Utrecht",
    kenmerk: "een Vinex-stad met Castellum en Houten-Noord",
    wijken: ["Houten-Noord", "Houten-Zuid", "Castellum"],
    bijzonder: "Houten is opgedeeld in Houten-Noord en de Vinex-wijk Houten-Zuid, met Castellum bij het station.",
    buren: ["utrecht", "nieuwegein"],
  },
  {
    slug: "nieuwegein", naam: "Nieuwegein", provincie: "Utrecht",
    kenmerk: "21 wijken, van Jutphaas tot Batau",
    wijken: ["Jutphaas-Wijkersloot", "Fokkesteeg", "Galecop", "Batau-Noord", "Batau-Zuid", "Merwestein"],
    corporaties: ["Woonin", "Portaal", "Jutphaas Wonen"],
    bijzonder: "Nieuwegein heeft 21 wijken. Woonin, Portaal en Jutphaas Wonen verhuren woningen in de stad.",
    buren: ["utrecht", "houten", "ijsselstein"],
  },
  {
    slug: "zeist", naam: "Zeist", provincie: "Utrecht",
    kenmerk: "een groene gemeente aan de rand van de Utrechtse Heuvelrug",
    wijken: ["Zeist-West", "Zeist-Oost", "Zeist-Centrum", "Kerckebosch"],
    corporaties: ["Woongoed Zeist"],
    bijzonder: "Zeist heeft Zeist-West, Zeist-Oost en het centrum. Woongoed Zeist, voorheen Seyster Veste, is de woningcorporatie.",
    buren: ["utrecht", "soest", "houten"],
  },
  {
    slug: "veenendaal", naam: "Veenendaal", provincie: "Utrecht",
    kenmerk: "een stad in de Gelderse Vallei",
    wijken: ["Noordoost", "Oost", "Zuid", "West"],
    bijzonder: "Veenendaal ligt in de regio Foodvalley.",
    buren: ["amersfoort", "woerden"],
  },
  {
    slug: "soest", naam: "Soest", provincie: "Utrecht",
    kenmerk: "twee kernen: Soest en Soesterberg",
    wijken: ["Soest", "Soestdijk", "Soesterberg"],
    corporaties: ["Portaal", "De Alliantie"],
    bijzonder: "Soest bestaat uit de dorpen Soest en Soesterberg. Portaal en De Alliantie verhuren woningen in de gemeente.",
    buren: ["amersfoort", "zeist"],
  },
  {
    slug: "woerden", naam: "Woerden", provincie: "Utrecht",
    kenmerk: "een vestingstad met dorpen eromheen",
    wijken: ["Woerden", "Harmelen", "Kamerik", "Zegveld"],
    corporaties: ["GroenWest", "Woningstichting Kamerik"],
    bijzonder: "Woerden bestaat uit de stad en de dorpen Harmelen, Kamerik en Zegveld.",
    buren: ["utrecht", "nieuwegein"],
  },
  {
    slug: "ijsselstein", naam: "IJsselstein", provincie: "Utrecht",
    kenmerk: "een compacte stad aan de Hollandse IJssel",
    wijken: ["IJsselveld-West", "Centrum"],
    corporaties: ["Provides"],
    bijzonder: "IJsselstein is een compacte stad. Provides is de woningcorporatie.",
    buren: ["nieuwegein", "utrecht"],
  },
  {
    slug: "vijfheerenlanden", naam: "Vijfheerenlanden", provincie: "Utrecht",
    kenmerk: "Leerdam, Vianen en de dorpen daaromheen",
    wijken: ["Leerdam", "Vianen", "Lexmond", "Meerkerk", "Ameide", "Schoonrewoerd"],
    bijzonder: "Vijfheerenlanden is in 2019 ontstaan uit Leerdam, Vianen en Zederik.",
    buren: ["nieuwegein", "ijsselstein"],
  },
];

/** Alleen steden met een eigen, uitgebreide tekst staan op de site. */
export const STEDEN: Stad[] = ALLE_STEDEN.filter((s) => s.slug in TEKSTEN);

export const stadBySlug = (slug: string) => STEDEN.find((s) => s.slug === slug);

export const provincieSlug = (p: string) => p.toLowerCase().replace(/\s+/g, "-");
export const provincieBySlug = (slug: string) => PROVINCIES.find((p) => provincieSlug(p) === slug);
export const stedenIn = (provincie: string) => STEDEN.filter((s) => s.provincie === provincie);
