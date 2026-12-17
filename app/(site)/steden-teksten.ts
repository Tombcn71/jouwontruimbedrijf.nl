/** Eigen tekst per stad. Een stad staat pas op de site (menu, sitemap, pagina) als hier een tekst voor is. */
import type { StadTekst } from "./teksten/types";
import { DEN_HAAG_ROTTERDAM } from "./teksten/den-haag-rotterdam";
import { ZUID_HOLLAND_2 } from "./teksten/zuid-holland-2";
import { ZUID_HOLLAND_3 } from "./teksten/zuid-holland-3";
import { NOORD_HOLLAND_1 } from "./teksten/noord-holland-1";
import { NOORD_HOLLAND_2 } from "./teksten/noord-holland-2";
import { UTRECHT_1 } from "./teksten/utrecht-1";
import { UTRECHT_2 } from "./teksten/utrecht-2";

export type { StadTekst };

export const TEKSTEN: Record<string, StadTekst> = {
  ...DEN_HAAG_ROTTERDAM,
  ...ZUID_HOLLAND_2,
  ...ZUID_HOLLAND_3,
  ...NOORD_HOLLAND_1,
  ...NOORD_HOLLAND_2,
  ...UTRECHT_1,
  ...UTRECHT_2,
};
