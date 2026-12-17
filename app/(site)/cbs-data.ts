/**
 * Woningcijfers per gemeente, rechtstreeks van het CBS (open data, opgehaald op 17-12-2026).
 * - type en oppervlakte: tabel 85035NED "Woningvoorraad; woningtype op 1 januari, regio" (peildatum 1 januari 2026)
 * - bouwjaar en eigendom: tabel 86079NED "Woningvoorraad; kenmerken woning en bewoning op 31 december, regio" (31 december 2025)
 * Niet met de hand aanpassen: haal de cijfers opnieuw op bij het CBS.
 */
export type CbsStad = {
  naam: string;
  type: Partial<Record<"totaal" | "eengezins" | "meergezins" | "vrijstaand" | "twee-onder-een-kap" | "hoek" | "tussen", { aantal: number; m2: number }>>;
  bouwjaar: Record<string, number>;
  eigendom: Partial<Record<"koop" | "corporatie" | "overige verhuurders" | "onbekend", number>>;
};

export const CBS_BRON = {
  tekst: "CBS, Woningvoorraad (open data), peildatum 1 januari 2026 en 31 december 2025",
  url: "https://opendata.cbs.nl/#/CBS/nl/dataset/85035NED/table",
};

export const CBS: Record<string, CbsStad> = {
 "den-haag": {
  "naam": "Den Haag",
  "type": {
   "totaal": {
    "aantal": 274725,
    "m2": 95
   },
   "meergezins": {
    "aantal": 216466,
    "m2": 80
   },
   "eengezins": {
    "aantal": 58259,
    "m2": 150
   },
   "vrijstaand": {
    "aantal": 2472,
    "m2": 244
   },
   "twee-onder-een-kap": {
    "aantal": 3225,
    "m2": 189
   },
   "hoek": {
    "aantal": 9672,
    "m2": 149
   },
   "tussen": {
    "aantal": 42806,
    "m2": 142
   }
  },
  "bouwjaar": {
   "tot 1945": 106985,
   "1945-1960": 31035,
   "1960-1970": 18060,
   "1970-1980": 14065,
   "1980-1990": 23595,
   "1990-2000": 24135,
   "2000-2010": 31555,
   "2010-2020": 14865,
   "2020-2030": 10425
  },
  "eigendom": {
   "koop": 119650,
   "corporatie": 83915,
   "overige verhuurders": 70325,
   "onbekend": 835
  }
 },
 "rotterdam": {
  "naam": "Rotterdam",
  "type": {
   "totaal": {
    "aantal": 330620,
    "m2": 91
   },
   "meergezins": {
    "aantal": 246600,
    "m2": 79
   },
   "eengezins": {
    "aantal": 84020,
    "m2": 125
   },
   "vrijstaand": {
    "aantal": 4510,
    "m2": 192
   },
   "twee-onder-een-kap": {
    "aantal": 3923,
    "m2": 157
   },
   "hoek": {
    "aantal": 18018,
    "m2": 121
   },
   "tussen": {
    "aantal": 57004,
    "m2": 119
   }
  },
  "bouwjaar": {
   "tot 1945": 95965,
   "1945-1960": 33310,
   "1960-1970": 36190,
   "1970-1980": 25705,
   "1980-1990": 53205,
   "1990-2000": 33110,
   "2000-2010": 24620,
   "2010-2020": 15325,
   "2020-2030": 13185
  },
  "eigendom": {
   "koop": 119175,
   "corporatie": 140530,
   "overige verhuurders": 70605,
   "onbekend": 315
  }
 },
 "leiden": {
  "naam": "Leiden",
  "type": {
   "totaal": {
    "aantal": 65784,
    "m2": 92
   },
   "meergezins": {
    "aantal": 40266,
    "m2": 70
   },
   "eengezins": {
    "aantal": 25518,
    "m2": 126
   },
   "vrijstaand": {
    "aantal": 324,
    "m2": 229
   },
   "twee-onder-een-kap": {
    "aantal": 507,
    "m2": 169
   },
   "hoek": {
    "aantal": 4762,
    "m2": 128
   },
   "tussen": {
    "aantal": 19796,
    "m2": 122
   }
  },
  "bouwjaar": {
   "tot 1945": 19910,
   "1945-1960": 5435,
   "1960-1970": 5190,
   "1970-1980": 9375,
   "1980-1990": 7640,
   "1990-2000": 5135,
   "2000-2010": 2315,
   "2010-2020": 5635,
   "2020-2030": 5150
  },
  "eigendom": {
   "koop": 27300,
   "corporatie": 20470,
   "overige verhuurders": 17930,
   "onbekend": 85
  }
 },
 "dordrecht": {
  "naam": "Dordrecht",
  "type": {
   "totaal": {
    "aantal": 58076,
    "m2": 104
   },
   "meergezins": {
    "aantal": 25998,
    "m2": 78
   },
   "eengezins": {
    "aantal": 32078,
    "m2": 125
   },
   "vrijstaand": {
    "aantal": 1614,
    "m2": 203
   },
   "twee-onder-een-kap": {
    "aantal": 2121,
    "m2": 149
   },
   "hoek": {
    "aantal": 6851,
    "m2": 122
   },
   "tussen": {
    "aantal": 21369,
    "m2": 117
   }
  },
  "bouwjaar": {
   "tot 1945": 12750,
   "1945-1960": 5660,
   "1960-1970": 7320,
   "1970-1980": 9795,
   "1980-1990": 7215,
   "1990-2000": 7480,
   "2000-2010": 3240,
   "2010-2020": 1970,
   "2020-2030": 2640
  },
  "eigendom": {
   "koop": 33995,
   "corporatie": 16095,
   "overige verhuurders": 7975,
   "onbekend": 15
  }
 },
 "zoetermeer": {
  "naam": "Zoetermeer",
  "type": {
   "totaal": {
    "aantal": 58673,
    "m2": 108
   },
   "meergezins": {
    "aantal": 25718,
    "m2": 80
   },
   "eengezins": {
    "aantal": 32955,
    "m2": 130
   },
   "vrijstaand": {
    "aantal": 1335,
    "m2": 223
   },
   "twee-onder-een-kap": {
    "aantal": 1284,
    "m2": 172
   },
   "hoek": {
    "aantal": 7016,
    "m2": 128
   },
   "tussen": {
    "aantal": 23299,
    "m2": 123
   }
  },
  "bouwjaar": {
   "tot 1945": 710,
   "1945-1960": 725,
   "1960-1970": 2080,
   "1970-1980": 17530,
   "1980-1990": 15610,
   "1990-2000": 7990,
   "2000-2010": 8580,
   "2010-2020": 3140,
   "2020-2030": 2310
  },
  "eigendom": {
   "koop": 32630,
   "corporatie": 20125,
   "overige verhuurders": 5905,
   "onbekend": 10
  }
 },
 "delft": {
  "naam": "Delft",
  "type": {
   "totaal": {
    "aantal": 54777,
    "m2": 88
   },
   "meergezins": {
    "aantal": 37096,
    "m2": 71
   },
   "eengezins": {
    "aantal": 17681,
    "m2": 123
   },
   "vrijstaand": {
    "aantal": 405,
    "m2": 225
   },
   "twee-onder-een-kap": {
    "aantal": 583,
    "m2": 157
   },
   "hoek": {
    "aantal": 3393,
    "m2": 123
   },
   "tussen": {
    "aantal": 13173,
    "m2": 118
   }
  },
  "bouwjaar": {
   "tot 1945": 11875,
   "1945-1960": 3565,
   "1960-1970": 9730,
   "1970-1980": 5980,
   "1980-1990": 8490,
   "1990-2000": 4630,
   "2000-2010": 2795,
   "2010-2020": 4225,
   "2020-2030": 3485
  },
  "eigendom": {
   "koop": 20860,
   "corporatie": 22725,
   "overige verhuurders": 11090,
   "onbekend": 100
  }
 },
 "gouda": {
  "naam": "Gouda",
  "type": {
   "totaal": {
    "aantal": 35919,
    "m2": 102
   },
   "meergezins": {
    "aantal": 15208,
    "m2": 76
   },
   "eengezins": {
    "aantal": 20711,
    "m2": 121
   },
   "vrijstaand": {
    "aantal": 615,
    "m2": 228
   },
   "twee-onder-een-kap": {
    "aantal": 805,
    "m2": 148
   },
   "hoek": {
    "aantal": 4475,
    "m2": 123
   },
   "tussen": {
    "aantal": 14642,
    "m2": 114
   }
  },
  "bouwjaar": {
   "tot 1945": 7570,
   "1945-1960": 3035,
   "1960-1970": 2690,
   "1970-1980": 7670,
   "1980-1990": 5665,
   "1990-2000": 3715,
   "2000-2010": 1310,
   "2010-2020": 2055,
   "2020-2030": 2210
  },
  "eigendom": {
   "koop": 20320,
   "corporatie": 10585,
   "overige verhuurders": 4995,
   "onbekend": 20
  }
 },
 "alphen-aan-den-rijn": {
  "naam": "Alphen aan den Rijn",
  "type": {
   "totaal": {
    "aantal": 52115,
    "m2": 116
   },
   "meergezins": {
    "aantal": 19142,
    "m2": 82
   },
   "eengezins": {
    "aantal": 32973,
    "m2": 136
   },
   "vrijstaand": {
    "aantal": 3959,
    "m2": 209
   },
   "twee-onder-een-kap": {
    "aantal": 2760,
    "m2": 156
   },
   "hoek": {
    "aantal": 7105,
    "m2": 125
   },
   "tussen": {
    "aantal": 19109,
    "m2": 121
   }
  },
  "bouwjaar": {
   "tot 1945": 4755,
   "1945-1960": 2420,
   "1960-1970": 7685,
   "1970-1980": 11280,
   "1980-1990": 8265,
   "1990-2000": 6675,
   "2000-2010": 3805,
   "2010-2020": 3960,
   "2020-2030": 3270
  },
  "eigendom": {
   "koop": 33275,
   "corporatie": 12900,
   "overige verhuurders": 5940,
   "onbekend": 10
  }
 },
 "schiedam": {
  "naam": "Schiedam",
  "type": {
   "totaal": {
    "aantal": 38744,
    "m2": 97
   },
   "meergezins": {
    "aantal": 26310,
    "m2": 80
   },
   "eengezins": {
    "aantal": 12434,
    "m2": 131
   },
   "vrijstaand": {
    "aantal": 381,
    "m2": 220
   },
   "twee-onder-een-kap": {
    "aantal": 493,
    "m2": 165
   },
   "hoek": {
    "aantal": 2442,
    "m2": 135
   },
   "tussen": {
    "aantal": 9077,
    "m2": 125
   }
  },
  "bouwjaar": {
   "tot 1945": 11095,
   "1945-1960": 4080,
   "1960-1970": 5265,
   "1970-1980": 3965,
   "1980-1990": 4675,
   "1990-2000": 4620,
   "2000-2010": 2860,
   "2010-2020": 1160,
   "2020-2030": 1020
  },
  "eigendom": {
   "koop": 19525,
   "corporatie": 11780,
   "overige verhuurders": 7360,
   "onbekend": 75
  }
 },
 "vlaardingen": {
  "naam": "Vlaardingen",
  "type": {
   "totaal": {
    "aantal": 37191,
    "m2": 93
   },
   "meergezins": {
    "aantal": 23021,
    "m2": 75
   },
   "eengezins": {
    "aantal": 14170,
    "m2": 123
   },
   "vrijstaand": {
    "aantal": 339,
    "m2": 220
   },
   "twee-onder-een-kap": {
    "aantal": 794,
    "m2": 156
   },
   "hoek": {
    "aantal": 3319,
    "m2": 123
   },
   "tussen": {
    "aantal": 9706,
    "m2": 117
   }
  },
  "bouwjaar": {
   "tot 1945": 6165,
   "1945-1960": 7300,
   "1960-1970": 5850,
   "1970-1980": 6265,
   "1980-1990": 3845,
   "1990-2000": 2210,
   "2000-2010": 1535,
   "2010-2020": 2200,
   "2020-2030": 1820
  },
  "eigendom": {
   "koop": 17735,
   "corporatie": 14990,
   "overige verhuurders": 4445,
   "onbekend": 25
  }
 },
 "amsterdam": {
  "naam": "Amsterdam",
  "type": {
   "totaal": {
    "aantal": 494449,
    "m2": 77
   },
   "meergezins": {
    "aantal": 433319,
    "m2": 71
   },
   "eengezins": {
    "aantal": 61130,
    "m2": 119
   },
   "vrijstaand": {
    "aantal": 2923,
    "m2": 186
   },
   "twee-onder-een-kap": {
    "aantal": 3003,
    "m2": 140
   },
   "hoek": {
    "aantal": 10869,
    "m2": 108
   },
   "tussen": {
    "aantal": 43986,
    "m2": 115
   }
  },
  "bouwjaar": {
   "tot 1945": 191115,
   "1945-1960": 32025,
   "1960-1970": 36115,
   "1970-1980": 26580,
   "1980-1990": 51855,
   "1990-2000": 42680,
   "2000-2010": 36380,
   "2010-2020": 42715,
   "2020-2030": 34990
  },
  "eigendom": {
   "koop": 155930,
   "corporatie": 193160,
   "overige verhuurders": 144690,
   "onbekend": 665
  }
 },
 "haarlem": {
  "naam": "Haarlem",
  "type": {
   "totaal": {
    "aantal": 80588,
    "m2": 98
   },
   "meergezins": {
    "aantal": 41774,
    "m2": 77
   },
   "eengezins": {
    "aantal": 38814,
    "m2": 121
   },
   "vrijstaand": {
    "aantal": 648,
    "m2": 232
   },
   "twee-onder-een-kap": {
    "aantal": 880,
    "m2": 177
   },
   "hoek": {
    "aantal": 6480,
    "m2": 125
   },
   "tussen": {
    "aantal": 30783,
    "m2": 117
   }
  },
  "bouwjaar": {
   "tot 1945": 38320,
   "1945-1960": 5005,
   "1960-1970": 8375,
   "1970-1980": 6235,
   "1980-1990": 6815,
   "1990-2000": 4035,
   "2000-2010": 3835,
   "2010-2020": 4485,
   "2020-2030": 3485
  },
  "eigendom": {
   "koop": 43445,
   "corporatie": 23040,
   "overige verhuurders": 14065,
   "onbekend": 35
  }
 },
 "zaanstad": {
  "naam": "Zaanstad",
  "type": {
   "totaal": {
    "aantal": 73025,
    "m2": 102
   },
   "meergezins": {
    "aantal": 28509,
    "m2": 77
   },
   "eengezins": {
    "aantal": 44516,
    "m2": 118
   },
   "vrijstaand": {
    "aantal": 3809,
    "m2": 168
   },
   "twee-onder-een-kap": {
    "aantal": 4742,
    "m2": 123
   },
   "hoek": {
    "aantal": 10539,
    "m2": 114
   },
   "tussen": {
    "aantal": 25343,
    "m2": 111
   }
  },
  "bouwjaar": {
   "tot 1945": 13615,
   "1945-1960": 5305,
   "1960-1970": 12350,
   "1970-1980": 10500,
   "1980-1990": 7920,
   "1990-2000": 6460,
   "2000-2010": 7670,
   "2010-2020": 5065,
   "2020-2030": 4140
  },
  "eigendom": {
   "koop": 39685,
   "corporatie": 26045,
   "overige verhuurders": 7265,
   "onbekend": 30
  }
 },
 "alkmaar": {
  "naam": "Alkmaar",
  "type": {
   "totaal": {
    "aantal": 55145,
    "m2": 104
   },
   "meergezins": {
    "aantal": 21461,
    "m2": 74
   },
   "eengezins": {
    "aantal": 33684,
    "m2": 124
   },
   "vrijstaand": {
    "aantal": 3384,
    "m2": 186
   },
   "twee-onder-een-kap": {
    "aantal": 2203,
    "m2": 145
   },
   "hoek": {
    "aantal": 7345,
    "m2": 119
   },
   "tussen": {
    "aantal": 20545,
    "m2": 113
   }
  },
  "bouwjaar": {
   "tot 1945": 9860,
   "1945-1960": 2405,
   "1960-1970": 6800,
   "1970-1980": 9305,
   "1980-1990": 12665,
   "1990-2000": 4650,
   "2000-2010": 3780,
   "2010-2020": 2770,
   "2020-2030": 2915
  },
  "eigendom": {
   "koop": 32470,
   "corporatie": 15295,
   "overige verhuurders": 7350,
   "onbekend": 25
  }
 },
 "amstelveen": {
  "naam": "Amstelveen",
  "type": {
   "totaal": {
    "aantal": 43730,
    "m2": 108
   },
   "meergezins": {
    "aantal": 22931,
    "m2": 80
   },
   "eengezins": {
    "aantal": 20799,
    "m2": 140
   },
   "vrijstaand": {
    "aantal": 1254,
    "m2": 237
   },
   "twee-onder-een-kap": {
    "aantal": 814,
    "m2": 192
   },
   "hoek": {
    "aantal": 4719,
    "m2": 136
   },
   "tussen": {
    "aantal": 13942,
    "m2": 129
   }
  },
  "bouwjaar": {
   "tot 1945": 3475,
   "1945-1960": 4730,
   "1960-1970": 10640,
   "1970-1980": 5060,
   "1980-1990": 5510,
   "1990-2000": 6480,
   "2000-2010": 2180,
   "2010-2020": 3990,
   "2020-2030": 1660
  },
  "eigendom": {
   "koop": 21320,
   "corporatie": 12695,
   "overige verhuurders": 9655,
   "onbekend": 55
  }
 },
 "hilversum": {
  "naam": "Hilversum",
  "type": {
   "totaal": {
    "aantal": 44213,
    "m2": 108
   },
   "meergezins": {
    "aantal": 18727,
    "m2": 74
   },
   "eengezins": {
    "aantal": 25486,
    "m2": 134
   },
   "vrijstaand": {
    "aantal": 1682,
    "m2": 266
   },
   "twee-onder-een-kap": {
    "aantal": 3211,
    "m2": 167
   },
   "hoek": {
    "aantal": 6384,
    "m2": 124
   },
   "tussen": {
    "aantal": 14093,
    "m2": 115
   }
  },
  "bouwjaar": {
   "tot 1945": 18270,
   "1945-1960": 7420,
   "1960-1970": 3525,
   "1970-1980": 4265,
   "1980-1990": 2860,
   "1990-2000": 1925,
   "2000-2010": 2355,
   "2010-2020": 2410,
   "2020-2030": 1175
  },
  "eigendom": {
   "koop": 24455,
   "corporatie": 13015,
   "overige verhuurders": 6730,
   "onbekend": 15
  }
 },
 "purmerend": {
  "naam": "Purmerend",
  "type": {
   "totaal": {
    "aantal": 43833,
    "m2": 110
   },
   "meergezins": {
    "aantal": 15018,
    "m2": 77
   },
   "eengezins": {
    "aantal": 28815,
    "m2": 128
   },
   "vrijstaand": {
    "aantal": 2770,
    "m2": 224
   },
   "twee-onder-een-kap": {
    "aantal": 1493,
    "m2": 155
   },
   "hoek": {
    "aantal": 5948,
    "m2": 118
   },
   "tussen": {
    "aantal": 18497,
    "m2": 114
   }
  },
  "bouwjaar": {
   "tot 1945": 2130,
   "1945-1960": 1315,
   "1960-1970": 4760,
   "1970-1980": 6250,
   "1980-1990": 11975,
   "1990-2000": 6055,
   "2000-2010": 5235,
   "2010-2020": 3200,
   "2020-2030": 2915
  },
  "eigendom": {
   "koop": 26375,
   "corporatie": 13875,
   "overige verhuurders": 3575,
   "onbekend": 10
  }
 },
 "haarlemmermeer": {
  "naam": "Haarlemmermeer",
  "type": {
   "totaal": {
    "aantal": 69281,
    "m2": 119
   },
   "meergezins": {
    "aantal": 18959,
    "m2": 75
   },
   "eengezins": {
    "aantal": 50322,
    "m2": 135
   },
   "vrijstaand": {
    "aantal": 5151,
    "m2": 209
   },
   "twee-onder-een-kap": {
    "aantal": 5108,
    "m2": 152
   },
   "hoek": {
    "aantal": 10456,
    "m2": 128
   },
   "tussen": {
    "aantal": 29590,
    "m2": 122
   }
  },
  "bouwjaar": {
   "tot 1945": 4735,
   "1945-1960": 2520,
   "1960-1970": 6240,
   "1970-1980": 9905,
   "1980-1990": 12115,
   "1990-2000": 10530,
   "2000-2010": 14525,
   "2010-2020": 3830,
   "2020-2030": 4880
  },
  "eigendom": {
   "koop": 46045,
   "corporatie": 15830,
   "overige verhuurders": 7380,
   "onbekend": 25
  }
 },
 "den-helder": {
  "naam": "Den Helder",
  "type": {
   "totaal": {
    "aantal": 28927,
    "m2": 104
   },
   "meergezins": {
    "aantal": 7833,
    "m2": 79
   },
   "eengezins": {
    "aantal": 21094,
    "m2": 114
   },
   "vrijstaand": {
    "aantal": 1620,
    "m2": 190
   },
   "twee-onder-een-kap": {
    "aantal": 1424,
    "m2": 143
   },
   "hoek": {
    "aantal": 4373,
    "m2": 108
   },
   "tussen": {
    "aantal": 13677,
    "m2": 104
   }
  },
  "bouwjaar": {
   "tot 1945": 5630,
   "1945-1960": 4195,
   "1960-1970": 4890,
   "1970-1980": 4665,
   "1980-1990": 4595,
   "1990-2000": 1735,
   "2000-2010": 1350,
   "2010-2020": 1170,
   "2020-2030": 700
  },
  "eigendom": {
   "koop": 16155,
   "corporatie": 10350,
   "overige verhuurders": 2395,
   "onbekend": 25
  }
 },
 "hoorn": {
  "naam": "Hoorn",
  "type": {
   "totaal": {
    "aantal": 35224,
    "m2": 112
   },
   "meergezins": {
    "aantal": 10619,
    "m2": 76
   },
   "eengezins": {
    "aantal": 24605,
    "m2": 128
   },
   "vrijstaand": {
    "aantal": 2390,
    "m2": 198
   },
   "twee-onder-een-kap": {
    "aantal": 1547,
    "m2": 154
   },
   "hoek": {
    "aantal": 5691,
    "m2": 122
   },
   "tussen": {
    "aantal": 14943,
    "m2": 116
   }
  },
  "bouwjaar": {
   "tot 1945": 3445,
   "1945-1960": 930,
   "1960-1970": 1820,
   "1970-1980": 7095,
   "1980-1990": 9295,
   "1990-2000": 5130,
   "2000-2010": 3775,
   "2010-2020": 1900,
   "2020-2030": 1830
  },
  "eigendom": {
   "koop": 21540,
   "corporatie": 10280,
   "overige verhuurders": 3390,
   "onbekend": 10
  }
 },
 "utrecht": {
  "naam": "Utrecht",
  "type": {
   "totaal": {
    "aantal": 171457,
    "m2": 94
   },
   "meergezins": {
    "aantal": 101508,
    "m2": 76
   },
   "eengezins": {
    "aantal": 69949,
    "m2": 121
   },
   "vrijstaand": {
    "aantal": 2677,
    "m2": 217
   },
   "twee-onder-een-kap": {
    "aantal": 2789,
    "m2": 154
   },
   "hoek": {
    "aantal": 12133,
    "m2": 122
   },
   "tussen": {
    "aantal": 52269,
    "m2": 114
   }
  },
  "bouwjaar": {
   "tot 1945": 47980,
   "1945-1960": 12270,
   "1960-1970": 22710,
   "1970-1980": 7340,
   "1980-1990": 12735,
   "1990-2000": 12360,
   "2000-2010": 23480,
   "2010-2020": 18665,
   "2020-2030": 13915
  },
  "eigendom": {
   "koop": 78090,
   "corporatie": 52070,
   "overige verhuurders": 41030,
   "onbekend": 270
  }
 },
 "amersfoort": {
  "naam": "Amersfoort",
  "type": {
   "totaal": {
    "aantal": 72803,
    "m2": 112
   },
   "meergezins": {
    "aantal": 27940,
    "m2": 78
   },
   "eengezins": {
    "aantal": 44863,
    "m2": 133
   },
   "vrijstaand": {
    "aantal": 2756,
    "m2": 231
   },
   "twee-onder-een-kap": {
    "aantal": 4389,
    "m2": 167
   },
   "hoek": {
    "aantal": 9896,
    "m2": 126
   },
   "tussen": {
    "aantal": 27798,
    "m2": 121
   }
  },
  "bouwjaar": {
   "tot 1945": 11160,
   "1945-1960": 5260,
   "1960-1970": 5730,
   "1970-1980": 7305,
   "1980-1990": 10605,
   "1990-2000": 13285,
   "2000-2010": 8900,
   "2010-2020": 6190,
   "2020-2030": 4365
  },
  "eigendom": {
   "koop": 42775,
   "corporatie": 21015,
   "overige verhuurders": 8995,
   "onbekend": 20
  }
 },
 "houten": {
  "naam": "Houten",
  "type": {
   "totaal": {
    "aantal": 21679,
    "m2": 124
   },
   "meergezins": {
    "aantal": 5676,
    "m2": 76
   },
   "eengezins": {
    "aantal": 16003,
    "m2": 141
   },
   "vrijstaand": {
    "aantal": 1558,
    "m2": 222
   },
   "twee-onder-een-kap": {
    "aantal": 1054,
    "m2": 179
   },
   "hoek": {
    "aantal": 3627,
    "m2": 135
   },
   "tussen": {
    "aantal": 9733,
    "m2": 127
   }
  },
  "bouwjaar": {
   "tot 1945": 600,
   "1945-1960": 210,
   "1960-1970": 630,
   "1970-1980": 1460,
   "1980-1990": 6265,
   "1990-2000": 3880,
   "2000-2010": 5870,
   "2010-2020": 1780,
   "2020-2030": 985
  },
  "eigendom": {
   "koop": 14495,
   "corporatie": 5180,
   "overige verhuurders": 2000,
   "onbekend": 10
  }
 },
 "nieuwegein": {
  "naam": "Nieuwegein",
  "type": {
   "totaal": {
    "aantal": 32217,
    "m2": 103
   },
   "meergezins": {
    "aantal": 14073,
    "m2": 74
   },
   "eengezins": {
    "aantal": 18144,
    "m2": 126
   },
   "vrijstaand": {
    "aantal": 653,
    "m2": 215
   },
   "twee-onder-een-kap": {
    "aantal": 711,
    "m2": 167
   },
   "hoek": {
    "aantal": 4455,
    "m2": 126
   },
   "tussen": {
    "aantal": 12325,
    "m2": 119
   }
  },
  "bouwjaar": {
   "tot 1945": 820,
   "1945-1960": 345,
   "1960-1970": 2535,
   "1970-1980": 10815,
   "1980-1990": 8175,
   "1990-2000": 4240,
   "2000-2010": 1535,
   "2010-2020": 1380,
   "2020-2030": 2370
  },
  "eigendom": {
   "koop": 18540,
   "corporatie": 9155,
   "overige verhuurders": 4505,
   "onbekend": 10
  }
 },
 "zeist": {
  "naam": "Zeist",
  "type": {
   "totaal": {
    "aantal": 30469,
    "m2": 119
   },
   "meergezins": {
    "aantal": 13942,
    "m2": 79
   },
   "eengezins": {
    "aantal": 16527,
    "m2": 152
   },
   "vrijstaand": {
    "aantal": 2157,
    "m2": 279
   },
   "twee-onder-een-kap": {
    "aantal": 4182,
    "m2": 165
   },
   "hoek": {
    "aantal": 3404,
    "m2": 123
   },
   "tussen": {
    "aantal": 6748,
    "m2": 119
   }
  },
  "bouwjaar": {
   "tot 1945": 7460,
   "1945-1960": 3290,
   "1960-1970": 2995,
   "1970-1980": 6950,
   "1980-1990": 2310,
   "1990-2000": 2330,
   "2000-2010": 1480,
   "2010-2020": 2590,
   "2020-2030": 1065
  },
  "eigendom": {
   "koop": 16390,
   "corporatie": 8740,
   "overige verhuurders": 5290,
   "onbekend": 50
  }
 },
 "veenendaal": {
  "naam": "Veenendaal",
  "type": {
   "totaal": {
    "aantal": 30424,
    "m2": 110
   },
   "meergezins": {
    "aantal": 12395,
    "m2": 77
   },
   "eengezins": {
    "aantal": 18029,
    "m2": 133
   },
   "vrijstaand": {
    "aantal": 1708,
    "m2": 208
   },
   "twee-onder-een-kap": {
    "aantal": 2835,
    "m2": 137
   },
   "hoek": {
    "aantal": 3933,
    "m2": 128
   },
   "tussen": {
    "aantal": 9550,
    "m2": 120
   }
  },
  "bouwjaar": {
   "tot 1945": 2505,
   "1945-1960": 2055,
   "1960-1970": 3335,
   "1970-1980": 4750,
   "1980-1990": 4485,
   "1990-2000": 5820,
   "2000-2010": 2045,
   "2010-2020": 3270,
   "2020-2030": 2155
  },
  "eigendom": {
   "koop": 18175,
   "corporatie": 9200,
   "overige verhuurders": 3045,
   "onbekend": 10
  }
 },
 "soest": {
  "naam": "Soest",
  "type": {
   "totaal": {
    "aantal": 21538,
    "m2": 121
   },
   "meergezins": {
    "aantal": 7744,
    "m2": 79
   },
   "eengezins": {
    "aantal": 13794,
    "m2": 145
   },
   "vrijstaand": {
    "aantal": 2500,
    "m2": 206
   },
   "twee-onder-een-kap": {
    "aantal": 2985,
    "m2": 154
   },
   "hoek": {
    "aantal": 2523,
    "m2": 128
   },
   "tussen": {
    "aantal": 5773,
    "m2": 122
   }
  },
  "bouwjaar": {
   "tot 1945": 3640,
   "1945-1960": 1870,
   "1960-1970": 4110,
   "1970-1980": 4075,
   "1980-1990": 2540,
   "1990-2000": 2425,
   "2000-2010": 1410,
   "2010-2020": 670,
   "2020-2030": 795
  },
  "eigendom": {
   "koop": 14020,
   "corporatie": 5075,
   "overige verhuurders": 2435,
   "onbekend": 10
  }
 },
 "woerden": {
  "naam": "Woerden",
  "type": {
   "totaal": {
    "aantal": 23386,
    "m2": 124
   },
   "meergezins": {
    "aantal": 7085,
    "m2": 79
   },
   "eengezins": {
    "aantal": 16301,
    "m2": 143
   },
   "vrijstaand": {
    "aantal": 2275,
    "m2": 236
   },
   "twee-onder-een-kap": {
    "aantal": 1463,
    "m2": 157
   },
   "hoek": {
    "aantal": 3686,
    "m2": 129
   },
   "tussen": {
    "aantal": 8863,
    "m2": 122
   }
  },
  "bouwjaar": {
   "tot 1945": 2865,
   "1945-1960": 965,
   "1960-1970": 2760,
   "1970-1980": 4075,
   "1980-1990": 4115,
   "1990-2000": 3485,
   "2000-2010": 2135,
   "2010-2020": 1860,
   "2020-2030": 1130
  },
  "eigendom": {
   "koop": 15395,
   "corporatie": 5370,
   "overige verhuurders": 2590,
   "onbekend": 30
  }
 },
 "ijsselstein": {
  "naam": "IJsselstein",
  "type": {
   "totaal": {
    "aantal": 14596,
    "m2": 116
   },
   "meergezins": {
    "aantal": 4552,
    "m2": 80
   },
   "eengezins": {
    "aantal": 10044,
    "m2": 133
   },
   "vrijstaand": {
    "aantal": 663,
    "m2": 226
   },
   "twee-onder-een-kap": {
    "aantal": 849,
    "m2": 170
   },
   "hoek": {
    "aantal": 2239,
    "m2": 128
   },
   "tussen": {
    "aantal": 6271,
    "m2": 120
   }
  },
  "bouwjaar": {
   "tot 1945": 735,
   "1945-1960": 450,
   "1960-1970": 1155,
   "1970-1980": 2725,
   "1980-1990": 2420,
   "1990-2000": 3925,
   "2000-2010": 2330,
   "2010-2020": 675,
   "2020-2030": 175
  },
  "eigendom": {
   "koop": 9375,
   "corporatie": 3560,
   "overige verhuurders": 1660,
   "onbekend": 0
  }
 },
 "vijfheerenlanden": {
  "naam": "Vijfheerenlanden",
  "type": {
   "totaal": {
    "aantal": 26546,
    "m2": 127
   },
   "meergezins": {
    "aantal": 5867,
    "m2": 85
   },
   "eengezins": {
    "aantal": 20679,
    "m2": 138
   },
   "vrijstaand": {
    "aantal": 3782,
    "m2": 203
   },
   "twee-onder-een-kap": {
    "aantal": 2355,
    "m2": 161
   },
   "hoek": {
    "aantal": 4855,
    "m2": 121
   },
   "tussen": {
    "aantal": 9662,
    "m2": 116
   }
  },
  "bouwjaar": {
   "tot 1945": 3820,
   "1945-1960": 1655,
   "1960-1970": 3205,
   "1970-1980": 5435,
   "1980-1990": 3200,
   "1990-2000": 2155,
   "2000-2010": 1795,
   "2010-2020": 2630,
   "2020-2030": 2645
  },
  "eigendom": {
   "koop": 16895,
   "corporatie": 7890,
   "overige verhuurders": 1735,
   "onbekend": 25
  }
 }
};
