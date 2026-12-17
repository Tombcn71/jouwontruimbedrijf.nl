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

export const STEDEN: Stad[] = [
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
    corporaties: ["Portaal", "De Sleutels"],
    bijzonder: "In de Leidse binnenstad zijn de straten smal en de trappen steil, en de bus kan niet altijd voor de deur staan. Dat bekijken we vooraf met je. Leiden is ook een studentenstad: voor het leeghalen van een kamer of klein appartement zie je de richtprijs binnen een minuut.",
    buren: ["den-haag", "alphen-aan-den-rijn", "delft"],
  },
  {
    slug: "dordrecht", naam: "Dordrecht", provincie: "Zuid-Holland",
    kenmerk: "een oude binnenstad en rustige woonwijken",
    wijken: ["Binnenstad", "Crabbehof", "Sterrenburg", "Dubbeldam", "Stadspolders", "Oud-Krispijn"],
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
    wijken: ["Binnenstad", "Wippolder", "Tanthof", "Voorhof", "Buitenhof"],
    corporaties: ["DUWO"],
    bijzonder: "Delft heeft een historisch centrum langs de grachten, waar de bus niet altijd voor de deur kan staan. Er wonen veel studenten, en elk jaar worden er kamers leeg opgeleverd. Buiten het centrum, in wijken zoals Tanthof en Voorhof, staan veel flats en rijtjeshuizen.",
    buren: ["den-haag", "rotterdam", "schiedam"],
  },
  {
    slug: "gouda", naam: "Gouda", provincie: "Zuid-Holland",
    kenmerk: "een compacte oude binnenstad met rustige woonwijken eromheen",
    wijken: ["Binnenstad", "Goverwelle", "Bloemendaal", "Korte Akkeren", "Kort Haarlem"],
    bijzonder: "In de Goudse binnenstad staan oude panden met smalle trappen, en de bus kan niet overal voor de deur komen. In wijken als Goverwelle en Bloemendaal staan meer eengezinswoningen en flats die makkelijker bereikbaar zijn.",
    buren: ["zoetermeer", "alphen-aan-den-rijn"],
  },
  {
    slug: "alphen-aan-den-rijn", naam: "Alphen aan den Rijn", provincie: "Zuid-Holland",
    kenmerk: "een groene gemeente met dorpen langs de Rijn",
    wijken: ["Ridderveld", "Kerk en Zanen", "Hazerswoude-Dorp", "Boskoop", "Zwammerdam"],
    corporaties: ["Rijnhart Wonen"],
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
    wijken: ["Westwijk", "Holy", "Babberspolder", "Ambacht", "Vettenoord"],
    corporaties: ["Waterweg Wonen"],
    bijzonder: "In Vlaardingen vind je een mix van oudere woningen bij de haven en naoorlogse wijken met flats en rijtjeshuizen, zoals Westwijk en Holy. De meeste woningen zijn goed bereikbaar.",
    buren: ["schiedam", "rotterdam"],
  },
];

export const stadBySlug = (slug: string) => STEDEN.find((s) => s.slug === slug);
