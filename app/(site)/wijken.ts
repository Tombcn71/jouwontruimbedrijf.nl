/** Wijken per stad (CBS, Kerncijfers wijken en buurten 2025; alleen wijken met minstens 500 woningen). */
export type WijkLink = { naam: string; slug: string };

export const WIJKEN: Record<string, WijkLink[]> = {
"den-haag": [
{
"naam": "Archipelbuurt",
"slug": "archipelbuurt"
},
{
"naam": "Belgisch Park",
"slug": "belgisch-park"
},
{
"naam": "Benoordenhout",
"slug": "benoordenhout"
},
{
"naam": "Bezuidenhout",
"slug": "bezuidenhout"
},
{
"naam": "Binckhorst",
"slug": "binckhorst"
},
{
"naam": "Bohemen en Meer en Bos",
"slug": "bohemen-en-meer-en-bos"
},
{
"naam": "Bomen- en Bloemenbuurt",
"slug": "bomen-en-bloemenbuurt"
},
{
"naam": "Bouwlust",
"slug": "bouwlust"
},
{
"naam": "Centrum",
"slug": "centrum"
},
{
"naam": "Duindorp",
"slug": "duindorp"
},
{
"naam": "Duinoord",
"slug": "duinoord"
},
{
"naam": "Geuzen- en Statenkwartier",
"slug": "geuzen-en-statenkwartier"
},
{
"naam": "Groente- en Fruitmarkt",
"slug": "groente-en-fruitmarkt"
},
{
"naam": "Kijkduin en Ockenburgh",
"slug": "kijkduin-en-ockenburgh"
},
{
"naam": "Kraayenstein en Vroondaal",
"slug": "kraayenstein-en-vroondaal"
},
{
"naam": "Laakkwartier en Spoorwijk",
"slug": "laakkwartier-en-spoorwijk"
},
{
"naam": "Leidschenveen",
"slug": "leidschenveen"
},
{
"naam": "Leyenburg",
"slug": "leyenburg"
},
{
"naam": "Loosduinen",
"slug": "loosduinen"
},
{
"naam": "Mariahoeve en Marlot",
"slug": "mariahoeve-en-marlot"
},
{
"naam": "Moerwijk",
"slug": "moerwijk"
},
{
"naam": "Morgenstond",
"slug": "morgenstond"
},
{
"naam": "Regentessekwartier",
"slug": "regentessekwartier"
},
{
"naam": "Rustenburg en Oostbroek",
"slug": "rustenburg-en-oostbroek"
},
{
"naam": "Scheveningen",
"slug": "scheveningen"
},
{
"naam": "Schildersbuurt",
"slug": "schildersbuurt"
},
{
"naam": "Stationsbuurt",
"slug": "stationsbuurt"
},
{
"naam": "Transvaalkwartier",
"slug": "transvaalkwartier"
},
{
"naam": "Valkenboskwartier",
"slug": "valkenboskwartier"
},
{
"naam": "Vogelwijk",
"slug": "vogelwijk"
},
{
"naam": "Vruchtenbuurt",
"slug": "vruchtenbuurt"
},
{
"naam": "Waldeck",
"slug": "waldeck"
},
{
"naam": "Wateringse Veld",
"slug": "wateringse-veld"
},
{
"naam": "Westbroekpark en Duttendel",
"slug": "westbroekpark-en-duttendel"
},
{
"naam": "Willemspark",
"slug": "willemspark"
},
{
"naam": "Ypenburg",
"slug": "ypenburg"
},
{
"naam": "Zeeheldenkwartier",
"slug": "zeeheldenkwartier"
}
],
"rotterdam": [
{
"naam": "Charlois",
"slug": "charlois"
},
{
"naam": "Delfshaven",
"slug": "delfshaven"
},
{
"naam": "Feijenoord",
"slug": "feijenoord"
},
{
"naam": "Hillegersberg-Schiebroek",
"slug": "hillegersberg-schiebroek"
},
{
"naam": "Hoek van Holland",
"slug": "hoek-van-holland"
},
{
"naam": "Hoogvliet",
"slug": "hoogvliet"
},
{
"naam": "IJsselmonde",
"slug": "ijsselmonde"
},
{
"naam": "Kralingen-Crooswijk",
"slug": "kralingen-crooswijk"
},
{
"naam": "Nieuw Mathenesse",
"slug": "nieuw-mathenesse"
},
{
"naam": "Noord",
"slug": "noord"
},
{
"naam": "Overschie",
"slug": "overschie"
},
{
"naam": "Pernis",
"slug": "pernis"
},
{
"naam": "Prins Alexander",
"slug": "prins-alexander"
},
{
"naam": "Rotterdam Centrum",
"slug": "rotterdam-centrum"
},
{
"naam": "Rozenburg",
"slug": "rozenburg"
}
],
"leiden": [
{
"naam": "Binnenstad-Noord",
"slug": "binnenstad-noord"
},
{
"naam": "Binnenstad-Zuid",
"slug": "binnenstad-zuid"
},
{
"naam": "Boerhaavedistrict",
"slug": "boerhaavedistrict"
},
{
"naam": "Bos- en Gasthuisdistrict",
"slug": "bos-en-gasthuisdistrict"
},
{
"naam": "Leiden-Noord",
"slug": "leiden-noord"
},
{
"naam": "Merenwijkdistrict",
"slug": "merenwijkdistrict"
},
{
"naam": "Morsdistrict",
"slug": "morsdistrict"
},
{
"naam": "Roodenburgerdistrict",
"slug": "roodenburgerdistrict"
},
{
"naam": "Stationsdistrict",
"slug": "stationsdistrict"
},
{
"naam": "Stevenshofdistrict",
"slug": "stevenshofdistrict"
}
],
"dordrecht": [
{
"naam": "Binnenstad",
"slug": "binnenstad"
},
{
"naam": "Crabbehof/Zuidhoven",
"slug": "crabbehof-zuidhoven"
},
{
"naam": "Dubbeldam",
"slug": "dubbeldam"
},
{
"naam": "Het Reeland",
"slug": "het-reeland"
},
{
"naam": "Nieuw-krispijn",
"slug": "nieuw-krispijn"
},
{
"naam": "Noordflank",
"slug": "noordflank"
},
{
"naam": "Oud Krispijn",
"slug": "oud-krispijn"
},
{
"naam": "Staart",
"slug": "staart"
},
{
"naam": "Stadspolders",
"slug": "stadspolders"
},
{
"naam": "Sterrenburg",
"slug": "sterrenburg"
},
{
"naam": "Wielwijk",
"slug": "wielwijk"
}
],
"zoetermeer": [
{
"naam": "Buytenwegh",
"slug": "buytenwegh"
},
{
"naam": "De Leyens",
"slug": "de-leyens"
},
{
"naam": "Dorp",
"slug": "dorp"
},
{
"naam": "Driemanspolder",
"slug": "driemanspolder"
},
{
"naam": "Meerzicht",
"slug": "meerzicht"
},
{
"naam": "Noordhove",
"slug": "noordhove"
},
{
"naam": "Oosterheem",
"slug": "oosterheem"
},
{
"naam": "Palenstein",
"slug": "palenstein"
},
{
"naam": "Rokkeveen",
"slug": "rokkeveen"
},
{
"naam": "Seghwaert",
"slug": "seghwaert"
},
{
"naam": "Stadscentrum",
"slug": "stadscentrum"
}
],
"delft": [
{
"naam": "Binnenstad",
"slug": "binnenstad"
},
{
"naam": "Buitenhof",
"slug": "buitenhof"
},
{
"naam": "Hof van Delft",
"slug": "hof-van-delft"
},
{
"naam": "Schieweg",
"slug": "schieweg"
},
{
"naam": "Tanthof-Oost",
"slug": "tanthof-oost"
},
{
"naam": "Tanthof-West",
"slug": "tanthof-west"
},
{
"naam": "Voordijkshoorn",
"slug": "voordijkshoorn"
},
{
"naam": "Voorhof",
"slug": "voorhof"
},
{
"naam": "Vrijenban",
"slug": "vrijenban"
},
{
"naam": "Wippolder",
"slug": "wippolder"
}
],
"gouda": [
{
"naam": "Binnenstad",
"slug": "binnenstad"
},
{
"naam": "Bloemendaal",
"slug": "bloemendaal"
},
{
"naam": "De Korte Akkeren",
"slug": "de-korte-akkeren"
},
{
"naam": "Goverwelle",
"slug": "goverwelle"
},
{
"naam": "Kort Haarlem",
"slug": "kort-haarlem"
},
{
"naam": "Noord",
"slug": "noord"
},
{
"naam": "Plaswijck",
"slug": "plaswijck"
},
{
"naam": "Westergouwe",
"slug": "westergouwe"
}
],
"alphen-aan-den-rijn": [
{
"naam": "Aarlanderveen",
"slug": "aarlanderveen"
},
{
"naam": "Benthuizen",
"slug": "benthuizen"
},
{
"naam": "Boskoop",
"slug": "boskoop"
},
{
"naam": "Hazerswoude-Dorp",
"slug": "hazerswoude-dorp"
},
{
"naam": "Hazerswoude-Rijndijk",
"slug": "hazerswoude-rijndijk"
},
{
"naam": "Hoge Zijde",
"slug": "hoge-zijde"
},
{
"naam": "Hoorn",
"slug": "hoorn"
},
{
"naam": "Kerk en Zanen",
"slug": "kerk-en-zanen"
},
{
"naam": "Koudekerk aan den Rijn",
"slug": "koudekerk-aan-den-rijn"
},
{
"naam": "Lage Zijde",
"slug": "lage-zijde"
},
{
"naam": "Oudshoorn",
"slug": "oudshoorn"
},
{
"naam": "Ridderveld",
"slug": "ridderveld"
},
{
"naam": "Rietveld",
"slug": "rietveld"
},
{
"naam": "Steekterpolder",
"slug": "steekterpolder"
},
{
"naam": "Zegersloot",
"slug": "zegersloot"
},
{
"naam": "Zwammerdam",
"slug": "zwammerdam"
}
],
"schiedam": [
{
"naam": "Centrum",
"slug": "centrum"
},
{
"naam": "Groenoord",
"slug": "groenoord"
},
{
"naam": "Kethel",
"slug": "kethel"
},
{
"naam": "Nieuwland",
"slug": "nieuwland"
},
{
"naam": "Oost",
"slug": "oost"
},
{
"naam": "Spaland en Sveaparken",
"slug": "spaland-en-sveaparken"
},
{
"naam": "West",
"slug": "west"
},
{
"naam": "Woudhoek",
"slug": "woudhoek"
},
{
"naam": "Zuid",
"slug": "zuid"
}
],
"vlaardingen": [
{
"naam": "Centrum",
"slug": "centrum"
},
{
"naam": "Holy Noord",
"slug": "holy-noord"
},
{
"naam": "Holy Zuid",
"slug": "holy-zuid"
},
{
"naam": "Oostwijk",
"slug": "oostwijk"
},
{
"naam": "Vettenoordse Polder",
"slug": "vettenoordse-polder"
},
{
"naam": "Vlaardinger Ambacht",
"slug": "vlaardinger-ambacht"
},
{
"naam": "Westwijk",
"slug": "westwijk"
}
],
"amsterdam": [
{
"naam": "Aetsveld/Oostelijke Vechtoever",
"slug": "aetsveld-oostelijke-vechtoever"
},
{
"naam": "Amstel III/Bullewijk",
"slug": "amstel-iii-bullewijk"
},
{
"naam": "Amsterdamse Poort e.o.",
"slug": "amsterdamse-poort-e-o"
},
{
"naam": "Apollobuurt",
"slug": "apollobuurt"
},
{
"naam": "Banne Buiksloot",
"slug": "banne-buiksloot"
},
{
"naam": "Bellamybuurt",
"slug": "bellamybuurt"
},
{
"naam": "Betondorp",
"slug": "betondorp"
},
{
"naam": "Bijlmermuseum",
"slug": "bijlmermuseum"
},
{
"naam": "Bloemendalerpolder",
"slug": "bloemendalerpolder"
},
{
"naam": "Buikslotermeer",
"slug": "buikslotermeer"
},
{
"naam": "Buitenveldert-Oost",
"slug": "buitenveldert-oost"
},
{
"naam": "Buitenveldert-West",
"slug": "buitenveldert-west"
},
{
"naam": "Burgwallen-Nieuwe Zijde",
"slug": "burgwallen-nieuwe-zijde"
},
{
"naam": "Burgwallen-Oude Zijde",
"slug": "burgwallen-oude-zijde"
},
{
"naam": "Centrale Markt",
"slug": "centrale-markt"
},
{
"naam": "Chassébuurt",
"slug": "chassebuurt"
},
{
"naam": "Da Costabuurt",
"slug": "da-costabuurt"
},
{
"naam": "Dapperbuurt",
"slug": "dapperbuurt"
},
{
"naam": "De Aker",
"slug": "de-aker"
},
{
"naam": "De Kolenkit",
"slug": "de-kolenkit"
},
{
"naam": "De Punt",
"slug": "de-punt"
},
{
"naam": "De Weteringschans",
"slug": "de-weteringschans"
},
{
"naam": "Driemond",
"slug": "driemond"
},
{
"naam": "Elzenhagen",
"slug": "elzenhagen"
},
{
"naam": "Erasmuspark",
"slug": "erasmuspark"
},
{
"naam": "Frankendael",
"slug": "frankendael"
},
{
"naam": "Frederik Hendrikbuurt",
"slug": "frederik-hendrikbuurt"
},
{
"naam": "Ganzenhoef e.o.",
"slug": "ganzenhoef-e-o"
},
{
"naam": "Geerdinkhof/Kantershof",
"slug": "geerdinkhof-kantershof"
},
{
"naam": "Gein",
"slug": "gein"
},
{
"naam": "Geuzenbuurt",
"slug": "geuzenbuurt"
},
{
"naam": "Geuzenveld",
"slug": "geuzenveld"
},
{
"naam": "Grachtengordel-West",
"slug": "grachtengordel-west"
},
{
"naam": "Grachtengordel-Zuid",
"slug": "grachtengordel-zuid"
},
{
"naam": "H-buurt",
"slug": "h-buurt"
},
{
"naam": "Haarlemmerbuurt",
"slug": "haarlemmerbuurt"
},
{
"naam": "Helmersbuurt",
"slug": "helmersbuurt"
},
{
"naam": "Holendrecht",
"slug": "holendrecht"
},
{
"naam": "Hoofddorppleinbuurt",
"slug": "hoofddorppleinbuurt"
},
{
"naam": "Hoofdweg e.o.",
"slug": "hoofdweg-e-o"
},
{
"naam": "Houthavens",
"slug": "houthavens"
},
{
"naam": "IJburg-Oost",
"slug": "ijburg-oost"
},
{
"naam": "IJburg-West",
"slug": "ijburg-west"
},
{
"naam": "IJburg-Zuid",
"slug": "ijburg-zuid"
},
{
"naam": "IJplein/Vogelbuurt",
"slug": "ijplein-vogelbuurt"
},
{
"naam": "IJselbuurt",
"slug": "ijselbuurt"
},
{
"naam": "Indische Buurt-Oost",
"slug": "indische-buurt-oost"
},
{
"naam": "Indische Buurt-West",
"slug": "indische-buurt-west"
},
{
"naam": "Jordaan",
"slug": "jordaan"
},
{
"naam": "K-buurt",
"slug": "k-buurt"
},
{
"naam": "Kadoelen",
"slug": "kadoelen"
},
{
"naam": "Landlust",
"slug": "landlust"
},
{
"naam": "Middenmeer",
"slug": "middenmeer"
},
{
"naam": "Museumkwartier",
"slug": "museumkwartier"
},
{
"naam": "Nellestein",
"slug": "nellestein"
},
{
"naam": "Nieuwe Pijp",
"slug": "nieuwe-pijp"
},
{
"naam": "Nieuwendammerdijk/Buiksloterdijk",
"slug": "nieuwendammerdijk-buiksloterdijk"
},
{
"naam": "Nieuwmarkt/Lastage",
"slug": "nieuwmarkt-lastage"
},
{
"naam": "Noordelijke IJ-oevers-West",
"slug": "noordelijke-ij-oevers-west"
},
{
"naam": "Omval/Overamstel",
"slug": "omval-overamstel"
},
{
"naam": "Oostelijk Havengebied",
"slug": "oostelijk-havengebied"
},
{
"naam": "Oostelijke Eilanden/Kadijken",
"slug": "oostelijke-eilanden-kadijken"
},
{
"naam": "Oosterparkbuurt",
"slug": "oosterparkbuurt"
},
{
"naam": "Oostzanerwerf",
"slug": "oostzanerwerf"
},
{
"naam": "Osdorp-Midden",
"slug": "osdorp-midden"
},
{
"naam": "Osdorp-Oost",
"slug": "osdorp-oost"
},
{
"naam": "Oude Pijp",
"slug": "oude-pijp"
},
{
"naam": "Overtoomse Sluis",
"slug": "overtoomse-sluis"
},
{
"naam": "Overtoomse Veld",
"slug": "overtoomse-veld"
},
{
"naam": "Prinses Irenebuurt e.o.",
"slug": "prinses-irenebuurt-e-o"
},
{
"naam": "Reigersbos",
"slug": "reigersbos"
},
{
"naam": "Rijnbuurt",
"slug": "rijnbuurt"
},
{
"naam": "Scheldebuurt",
"slug": "scheldebuurt"
},
{
"naam": "Schinkelbuurt",
"slug": "schinkelbuurt"
},
{
"naam": "Sloten/Nieuw-Sloten",
"slug": "sloten-nieuw-sloten"
},
{
"naam": "Sloterdijk Nieuw-West",
"slug": "sloterdijk-nieuw-west"
},
{
"naam": "Sloterdijk-West",
"slug": "sloterdijk-west"
},
{
"naam": "Slotermeer-Noordoost",
"slug": "slotermeer-noordoost"
},
{
"naam": "Slotermeer-West",
"slug": "slotermeer-west"
},
{
"naam": "Slotermeer-Zuidoost",
"slug": "slotermeer-zuidoost"
},
{
"naam": "Slotervaart-Noord",
"slug": "slotervaart-noord"
},
{
"naam": "Slotervaart-Zuid",
"slug": "slotervaart-zuid"
},
{
"naam": "Spaarndammerbuurt/Zeeheldenbuurt",
"slug": "spaarndammerbuurt-zeeheldenbuurt"
},
{
"naam": "Staatsliedenbuurt",
"slug": "staatsliedenbuurt"
},
{
"naam": "Stadionbuurt",
"slug": "stadionbuurt"
},
{
"naam": "Transvaalbuurt",
"slug": "transvaalbuurt"
},
{
"naam": "Tuindorp Buiksloot",
"slug": "tuindorp-buiksloot"
},
{
"naam": "Tuindorp Nieuwendam",
"slug": "tuindorp-nieuwendam"
},
{
"naam": "Tuindorp Oostzaan",
"slug": "tuindorp-oostzaan"
},
{
"naam": "Van Galenbuurt",
"slug": "van-galenbuurt"
},
{
"naam": "Van Lennepbuurt",
"slug": "van-lennepbuurt"
},
{
"naam": "Venserpolder",
"slug": "venserpolder"
},
{
"naam": "Volewijck",
"slug": "volewijck"
},
{
"naam": "Vondelparkbuurt",
"slug": "vondelparkbuurt"
},
{
"naam": "Waterland",
"slug": "waterland"
},
{
"naam": "Waterlandpleinbuurt",
"slug": "waterlandpleinbuurt"
},
{
"naam": "Weesp Binnenstad/Zuid",
"slug": "weesp-binnenstad-zuid"
},
{
"naam": "Weesp-Noordwest",
"slug": "weesp-noordwest"
},
{
"naam": "Weesperbuurt/Plantage",
"slug": "weesperbuurt-plantage"
},
{
"naam": "Weesperzijde",
"slug": "weesperzijde"
},
{
"naam": "Westindische Buurt",
"slug": "westindische-buurt"
},
{
"naam": "Westlandgracht",
"slug": "westlandgracht"
},
{
"naam": "Willemspark",
"slug": "willemspark"
},
{
"naam": "Zeeburgereiland/Bovendiep",
"slug": "zeeburgereiland-bovendiep"
},
{
"naam": "Zuid Pijp",
"slug": "zuid-pijp"
},
{
"naam": "Zuidas",
"slug": "zuidas"
}
],
"haarlem": [
{
"naam": "Amsterdamsewijk",
"slug": "amsterdamsewijk"
},
{
"naam": "Boerhaavewijk",
"slug": "boerhaavewijk"
},
{
"naam": "Delftwijk",
"slug": "delftwijk"
},
{
"naam": "Duinwijk",
"slug": "duinwijk"
},
{
"naam": "Europawijk",
"slug": "europawijk"
},
{
"naam": "Haarlemmerhoutkwartier",
"slug": "haarlemmerhoutkwartier"
},
{
"naam": "Houtvaartkwartier",
"slug": "houtvaartkwartier"
},
{
"naam": "Indischewijk",
"slug": "indischewijk"
},
{
"naam": "Meerwijk",
"slug": "meerwijk"
},
{
"naam": "Molenwijk",
"slug": "molenwijk"
},
{
"naam": "Oude Stad",
"slug": "oude-stad"
},
{
"naam": "Parkwijk",
"slug": "parkwijk"
},
{
"naam": "Slachthuiswijk",
"slug": "slachthuiswijk"
},
{
"naam": "Te Zaanenkwartier",
"slug": "te-zaanenkwartier"
},
{
"naam": "Ter Kleefkwartier",
"slug": "ter-kleefkwartier"
},
{
"naam": "Transvaalwijk",
"slug": "transvaalwijk"
},
{
"naam": "Vogelenwijk",
"slug": "vogelenwijk"
},
{
"naam": "Vondelkwartier",
"slug": "vondelkwartier"
},
{
"naam": "Waarder- en Veerpolder",
"slug": "waarder-en-veerpolder"
},
{
"naam": "Zijlwegkwartier",
"slug": "zijlwegkwartier"
}
],
"zaanstad": [
{
"naam": "Assendelft-Noord",
"slug": "assendelft-noord"
},
{
"naam": "Assendelft-Zuid",
"slug": "assendelft-zuid"
},
{
"naam": "Kogerveldwijk",
"slug": "kogerveldwijk"
},
{
"naam": "Krommenie Oost",
"slug": "krommenie-oost"
},
{
"naam": "Krommenie West",
"slug": "krommenie-west"
},
{
"naam": "Nieuw West",
"slug": "nieuw-west"
},
{
"naam": "Oud Koog a/d Zaan",
"slug": "oud-koog-a-d-zaan"
},
{
"naam": "Oud Zaandijk",
"slug": "oud-zaandijk"
},
{
"naam": "Oude Haven",
"slug": "oude-haven"
},
{
"naam": "Pelders- en Hoornseveld",
"slug": "pelders-en-hoornseveld"
},
{
"naam": "Poelenburg",
"slug": "poelenburg"
},
{
"naam": "Rooswijk",
"slug": "rooswijk"
},
{
"naam": "Rosmolenwijk",
"slug": "rosmolenwijk"
},
{
"naam": "Westerkoog",
"slug": "westerkoog"
},
{
"naam": "Westzaan",
"slug": "westzaan"
},
{
"naam": "Wormerveer",
"slug": "wormerveer"
},
{
"naam": "Zaandam Noord",
"slug": "zaandam-noord"
},
{
"naam": "Zaandam West",
"slug": "zaandam-west"
},
{
"naam": "Zaandam Zuid",
"slug": "zaandam-zuid"
}
],
"alkmaar": [
{
"naam": "Centrum",
"slug": "centrum"
},
{
"naam": "Daalmeer/Koedijk",
"slug": "daalmeer-koedijk"
},
{
"naam": "De Mare",
"slug": "de-mare"
},
{
"naam": "Graft-De Rijp",
"slug": "graft-de-rijp"
},
{
"naam": "Huiswaard",
"slug": "huiswaard"
},
{
"naam": "Oudorp",
"slug": "oudorp"
},
{
"naam": "Overdie",
"slug": "overdie"
},
{
"naam": "Schermer",
"slug": "schermer"
},
{
"naam": "Vroonermeer",
"slug": "vroonermeer"
},
{
"naam": "West",
"slug": "west"
},
{
"naam": "Zuid",
"slug": "zuid"
}
],
"amstelveen": [
{
"naam": "Bankras, Kostverloren",
"slug": "bankras-kostverloren"
},
{
"naam": "Bovenkerk - Westwijk Noord",
"slug": "bovenkerk-westwijk-noord"
},
{
"naam": "Buitengebied Zuid",
"slug": "buitengebied-zuid"
},
{
"naam": "Elsrijk",
"slug": "elsrijk"
},
{
"naam": "Groenelaan",
"slug": "groenelaan"
},
{
"naam": "Keizer Karelpark",
"slug": "keizer-karelpark"
},
{
"naam": "Patrimonium",
"slug": "patrimonium"
},
{
"naam": "Randwijck",
"slug": "randwijck"
},
{
"naam": "Stadshart",
"slug": "stadshart"
},
{
"naam": "Uilenstede, Kronenburg",
"slug": "uilenstede-kronenburg"
},
{
"naam": "Waardhuizen, Middenhoven",
"slug": "waardhuizen-middenhoven"
},
{
"naam": "Westwijk Zuid",
"slug": "westwijk-zuid"
}
],
"hilversum": [
{
"naam": "Centrum",
"slug": "centrum"
},
{
"naam": "Hilversumse Meent",
"slug": "hilversumse-meent"
},
{
"naam": "Noordoost",
"slug": "noordoost"
},
{
"naam": "Noordwest",
"slug": "noordwest"
},
{
"naam": "Oost",
"slug": "oost"
},
{
"naam": "Zuid",
"slug": "zuid"
},
{
"naam": "Zuidoost",
"slug": "zuidoost"
},
{
"naam": "Zuidwest",
"slug": "zuidwest"
}
],
"purmerend": [
{
"naam": "Beemster",
"slug": "beemster"
},
{
"naam": "Centrum",
"slug": "centrum"
},
{
"naam": "Gors",
"slug": "gors"
},
{
"naam": "Overwhere",
"slug": "overwhere"
},
{
"naam": "Purmer-Noord",
"slug": "purmer-noord"
},
{
"naam": "Purmer-Zuid",
"slug": "purmer-zuid"
},
{
"naam": "Weidevenne",
"slug": "weidevenne"
},
{
"naam": "Wheermolen",
"slug": "wheermolen"
}
],
"haarlemmermeer": [
{
"naam": "Abbenes / Buitenkaag",
"slug": "abbenes-buitenkaag"
},
{
"naam": "Badhoevedorp",
"slug": "badhoevedorp"
},
{
"naam": "Cruquius",
"slug": "cruquius"
},
{
"naam": "Halfweg",
"slug": "halfweg"
},
{
"naam": "Hoofddorp",
"slug": "hoofddorp"
},
{
"naam": "Lisserbroek",
"slug": "lisserbroek"
},
{
"naam": "Nieuw-Vennep",
"slug": "nieuw-vennep"
},
{
"naam": "Rijsenhout",
"slug": "rijsenhout"
},
{
"naam": "Spaarndam",
"slug": "spaarndam"
},
{
"naam": "Vijfhuizen",
"slug": "vijfhuizen"
},
{
"naam": "Zwaanshoek",
"slug": "zwaanshoek"
},
{
"naam": "Zwanenburg",
"slug": "zwanenburg"
}
],
"den-helder": [
{
"naam": "De Schooten",
"slug": "de-schooten"
},
{
"naam": "Het Koegras",
"slug": "het-koegras"
},
{
"naam": "Julianadorp",
"slug": "julianadorp"
},
{
"naam": "Nieuw Den Helder-Oost",
"slug": "nieuw-den-helder-oost"
},
{
"naam": "Nieuw Den Helder-West",
"slug": "nieuw-den-helder-west"
},
{
"naam": "Stad binnen de Linie-Oost",
"slug": "stad-binnen-de-linie-oost"
},
{
"naam": "Stad binnen de Linie-West",
"slug": "stad-binnen-de-linie-west"
}
],
"hoorn": [
{
"naam": "Bangert en Oosterpolder",
"slug": "bangert-en-oosterpolder"
},
{
"naam": "Binnenstad",
"slug": "binnenstad"
},
{
"naam": "Blokker",
"slug": "blokker"
},
{
"naam": "Grote Waal",
"slug": "grote-waal"
},
{
"naam": "Hoorn-Noord",
"slug": "hoorn-noord"
},
{
"naam": "Kersenboogerd-Noord",
"slug": "kersenboogerd-noord"
},
{
"naam": "Kersenboogerd-Zuid",
"slug": "kersenboogerd-zuid"
},
{
"naam": "Nieuwe Steen",
"slug": "nieuwe-steen"
},
{
"naam": "Risdam-Noord",
"slug": "risdam-noord"
},
{
"naam": "Risdam-Zuid",
"slug": "risdam-zuid"
},
{
"naam": "Venenlaan-kwartier",
"slug": "venenlaan-kwartier"
},
{
"naam": "Zwaag",
"slug": "zwaag"
}
],
"utrecht": [
{
"naam": "Binnenstad",
"slug": "binnenstad"
},
{
"naam": "Leidsche Rijn",
"slug": "leidsche-rijn"
},
{
"naam": "Noordoost",
"slug": "noordoost"
},
{
"naam": "Noordwest",
"slug": "noordwest"
},
{
"naam": "Oost",
"slug": "oost"
},
{
"naam": "Overvecht",
"slug": "overvecht"
},
{
"naam": "Vleuten-De Meern",
"slug": "vleuten-de-meern"
},
{
"naam": "West",
"slug": "west"
},
{
"naam": "Zuid",
"slug": "zuid"
},
{
"naam": "Zuidwest",
"slug": "zuidwest"
}
],
"amersfoort": [
{
"naam": "De Berg-Noord",
"slug": "de-berg-noord"
},
{
"naam": "De Berg-Zuid",
"slug": "de-berg-zuid"
},
{
"naam": "De Koppel",
"slug": "de-koppel"
},
{
"naam": "Hoogland",
"slug": "hoogland"
},
{
"naam": "Hooglanderveen",
"slug": "hooglanderveen"
},
{
"naam": "Kattenbroek",
"slug": "kattenbroek"
},
{
"naam": "Kruiskamp",
"slug": "kruiskamp"
},
{
"naam": "Leusderkwartier",
"slug": "leusderkwartier"
},
{
"naam": "Liendert",
"slug": "liendert"
},
{
"naam": "Nederberg",
"slug": "nederberg"
},
{
"naam": "Nieuwland",
"slug": "nieuwland"
},
{
"naam": "Randenbroek",
"slug": "randenbroek"
},
{
"naam": "Rustenburg",
"slug": "rustenburg"
},
{
"naam": "Schothorst-Noord",
"slug": "schothorst-noord"
},
{
"naam": "Schothorst-Zuid",
"slug": "schothorst-zuid"
},
{
"naam": "Schuilenburg",
"slug": "schuilenburg"
},
{
"naam": "Soesterkwartier",
"slug": "soesterkwartier"
},
{
"naam": "Stadskern",
"slug": "stadskern"
},
{
"naam": "Vathorst-Centrum",
"slug": "vathorst-centrum"
},
{
"naam": "Vathorst-De Bron",
"slug": "vathorst-de-bron"
},
{
"naam": "Vathorst-De Laak",
"slug": "vathorst-de-laak"
},
{
"naam": "Vathorst-De Velden",
"slug": "vathorst-de-velden"
},
{
"naam": "Vermeerkwartier",
"slug": "vermeerkwartier"
},
{
"naam": "Zielhorst",
"slug": "zielhorst"
}
],
"houten": [
{
"naam": "Houten Noord-Oost",
"slug": "houten-noord-oost"
},
{
"naam": "Houten Noord-West",
"slug": "houten-noord-west"
},
{
"naam": "Houten Zuid-Oost",
"slug": "houten-zuid-oost"
},
{
"naam": "Houten Zuid-West",
"slug": "houten-zuid-west"
},
{
"naam": "Schalkwijk",
"slug": "schalkwijk"
}
],
"nieuwegein": [
{
"naam": "Batau Noord",
"slug": "batau-noord"
},
{
"naam": "Batau Zuid",
"slug": "batau-zuid"
},
{
"naam": "Blokhoeve",
"slug": "blokhoeve"
},
{
"naam": "Doorslag",
"slug": "doorslag"
},
{
"naam": "Fokkesteeg",
"slug": "fokkesteeg"
},
{
"naam": "Galecop",
"slug": "galecop"
},
{
"naam": "Hoogzandveld",
"slug": "hoogzandveld"
},
{
"naam": "Jutphaas Wijkersloot",
"slug": "jutphaas-wijkersloot"
},
{
"naam": "Lekboulevard",
"slug": "lekboulevard"
},
{
"naam": "Merwestein",
"slug": "merwestein"
},
{
"naam": "Rijnhuizen",
"slug": "rijnhuizen"
},
{
"naam": "Stadscentrum",
"slug": "stadscentrum"
},
{
"naam": "Vreeswijk",
"slug": "vreeswijk"
},
{
"naam": "Zandveld",
"slug": "zandveld"
},
{
"naam": "Zuilenstein",
"slug": "zuilenstein"
}
],
"zeist": [
{
"naam": "Den Dolder e.o.",
"slug": "den-dolder-e-o"
},
{
"naam": "Zeist Centrum",
"slug": "zeist-centrum"
},
{
"naam": "Zeist-Noord",
"slug": "zeist-noord"
},
{
"naam": "Zeist-Oost",
"slug": "zeist-oost"
},
{
"naam": "Zeist-West",
"slug": "zeist-west"
}
],
"veenendaal": [
{
"naam": "Centrum",
"slug": "centrum"
},
{
"naam": "Noordoost",
"slug": "noordoost"
},
{
"naam": "Noordwest",
"slug": "noordwest"
},
{
"naam": "West",
"slug": "west"
},
{
"naam": "Zuidoost",
"slug": "zuidoost"
},
{
"naam": "Zuidwest",
"slug": "zuidwest"
}
],
"soest": [
{
"naam": "'t Hart-Soestdijk",
"slug": "t-hart-soestdijk"
},
{
"naam": "Boerenstreek",
"slug": "boerenstreek"
},
{
"naam": "Klaarwater",
"slug": "klaarwater"
},
{
"naam": "Overhees",
"slug": "overhees"
},
{
"naam": "Smitsveen",
"slug": "smitsveen"
},
{
"naam": "Soest-Zuid",
"slug": "soest-zuid"
},
{
"naam": "Soesterberg",
"slug": "soesterberg"
},
{
"naam": "de Eng-Soest-Midden",
"slug": "de-eng-soest-midden"
}
],
"woerden": [
{
"naam": "Harmelen",
"slug": "harmelen"
},
{
"naam": "Kamerik",
"slug": "kamerik"
},
{
"naam": "Woerden-Midden",
"slug": "woerden-midden"
},
{
"naam": "Woerden-Oost",
"slug": "woerden-oost"
},
{
"naam": "Woerden-West",
"slug": "woerden-west"
},
{
"naam": "Zegveld",
"slug": "zegveld"
}
],
"ijsselstein": [
{
"naam": "IJsselstein",
"slug": "ijsselstein"
}
],
"vijfheerenlanden": [
{
"naam": "Amaliastein",
"slug": "amaliastein"
},
{
"naam": "Ameide",
"slug": "ameide"
},
{
"naam": "De Hagen",
"slug": "de-hagen"
},
{
"naam": "Hoef en Haag",
"slug": "hoef-en-haag"
},
{
"naam": "Leerdam centrum",
"slug": "leerdam-centrum"
},
{
"naam": "Leerdam-Noord",
"slug": "leerdam-noord"
},
{
"naam": "Leerdam-Oost",
"slug": "leerdam-oost"
},
{
"naam": "Leerdam-West",
"slug": "leerdam-west"
},
{
"naam": "Lexmond",
"slug": "lexmond"
},
{
"naam": "Meerkerk",
"slug": "meerkerk"
},
{
"naam": "Monnikenhof",
"slug": "monnikenhof"
},
{
"naam": "Vianen centrum",
"slug": "vianen-centrum"
}
]
};

export const wijkBySlug = (stad: string, slug: string) => WIJKEN[stad]?.find((w) => w.slug === slug);
