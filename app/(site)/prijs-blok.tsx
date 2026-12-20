import { AiPrijzen } from "./ai-prijzen";

/** Overal waar we prijzen tonen: onze prijs per woningtype naast wat Google AI zegt. */
export function PrijsBlok({ naam, extra, zonderLink }: { naam?: string; extra?: string; zonderLink?: boolean }) {
  return <AiPrijzen naam={naam} extra={extra} zonderLink={zonderLink} />;
}
