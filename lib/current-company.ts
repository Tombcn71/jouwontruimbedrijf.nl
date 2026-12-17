import { redirect } from "next/navigation";
import { requireSession } from "@/lib/auth";
import { getSoleCompany } from "@/lib/companies";
import type { Company } from "@/lib/db";

/** Het bedrijf van de ingelogde beheerder. Zonder sessie → /inloggen. */
export async function requireCompany(): Promise<Company> {
  await requireSession();
  const company = await getSoleCompany();
  if (!company) redirect("/inloggen?fout=geen-bedrijf");
  return company;
}

/** Er is één beheerder, dus altijd admin. */
export async function isOrgAdmin(): Promise<boolean> {
  return true;
}

export async function requireAdminCompany(): Promise<Company> {
  return requireCompany();
}
