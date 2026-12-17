/** Eigen tekst per stad. Een stad staat pas op de site (menu, sitemap, pagina) als hier een tekst voor is. */
import type { StadTekst } from "./teksten/types";
import { DEN_HAAG_ROTTERDAM } from "./teksten/den-haag-rotterdam";
import { ZUID_HOLLAND_2 } from "./teksten/zuid-holland-2";
import { ZUID_HOLLAND_3 } from "./teksten/zuid-holland-3";

export type { StadTekst };

export const TEKSTEN: Record<string, StadTekst> = {
  ...DEN_HAAG_ROTTERDAM,
  ...ZUID_HOLLAND_2,
  ...ZUID_HOLLAND_3,
};
