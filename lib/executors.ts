import type { Company, Executor } from "@/lib/db";

/**
 * Het uitvoerende bedrijf voor een offerte of factuur: de keuze bij de aanvraag, anders het
 * standaardbedrijf, anders het eerste. Null als er geen is ingevuld.
 */
export function executorOf(
  company: Pick<Company, "executors" | "defaultExecutor">,
  idx?: number | null,
): Executor | null {
  const list = company.executors ?? [];
  if (list.length === 0) return null;
  const i = idx ?? company.defaultExecutor ?? 0;
  return list[i] ?? list[0] ?? null;
}

/** Naam van het bedrijf dat jij zelf invult, om klein onder de bedrijfsnaam op een offerte te tonen. Null als er geen is ingevuld. */
export function uitvoerderNaam(
  company: Pick<Company, "executors" | "defaultExecutor">,
  idx?: number | null,
): string | null {
  const ex = executorOf(company, idx);
  return ex?.name?.trim() || null;
}
