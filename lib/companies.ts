import { and, eq, isNull } from "drizzle-orm";
import { db, companies, type Company } from "@/lib/db";
import {
  DEMO_CLERK_ID,
  DEMO_COMPANY_DETAILS,
  DEMO_COMPANY_ID,
  DEMO_COMPANY_PUBLIC,
} from "@/lib/demo";
import { slugify } from "@/lib/slug";

export async function getCompanyById(id: string): Promise<Company | null> {
  const [row] = await db.select().from(companies).where(eq(companies.id, id)).limit(1);
  return row ?? null;
}

export type ServiceType = "verhuizen" | "ontruimen" | "beide";

export function normalizeServiceType(value: unknown): ServiceType {
  return value === "verhuizen" || value === "ontruimen" ? value : "beide";
}

let demoCompany: Company | null = null;

/**
 * Maakt de demo-verhuizer aan bij eerste gebruik en geeft 'm terug.
 * Gebruikt door de publieke demo-widget op de landing.
 */
export async function ensureDemoCompany(): Promise<Company> {
  if (demoCompany) return demoCompany;

  const existing = await getCompanyById(DEMO_COMPANY_ID);
  if (existing) {
    // Voorbeeldgegevens bijwerken als ze in de code zijn aangepast.
    const d = DEMO_COMPANY_DETAILS;
    const stale =
      existing.email !== d.email ||
      existing.phone !== d.phone ||
      existing.website !== d.website ||
      existing.emailSignature !== d.emailSignature;
    return (demoCompany = stale ? await updateCompanySettings(existing.id, d) : existing);
  }

  const [created] = await db
    .insert(companies)
    .values({
      id: DEMO_COMPANY_ID,
      clerkUserId: DEMO_CLERK_ID,
      name: DEMO_COMPANY_PUBLIC.name,
      primaryColor: DEMO_COMPANY_PUBLIC.primaryColor,
      serviceType: "beide",
      ...DEMO_COMPANY_DETAILS,
    })
    .onConflictDoNothing()
    .returning();
  if (created) return (demoCompany = created);

  // Race: iemand anders maakte 'm net aan.
  const row = await getCompanyById(DEMO_COMPANY_ID);
  if (!row) throw new Error("Kon de demo-verhuizer niet aanmaken.");
  return (demoCompany = row);
}

export type CompanySettingsInput = Partial<
  Pick<
    Company,
    | "name"
    | "email"
    | "phone"
    | "website"
    | "emailSignature"
    | "basePostcode"
    | "baseHouseNumber"
    | "baseAddress"
    | "baseLat"
    | "baseLon"
    | "logoUrl"
    | "primaryColor"
    | "executors"
    | "defaultExecutor"
    | "kvkNumber"
    | "vatNumber"
    | "iban"
    | "serviceType"
    | "ontruimenTariffs"
    | "quoteFollowUp"
    | "googleReviewUrl"
    | "moveFloorSurchargeCents"
    | "liftFeeCents"
    | "baseFeeCents"
    | "pricingMode"
    | "pricePerM3Cents"
    | "pricePerKmCents"
    | "hourlyRatePerMoverCents"
    | "m3PerHourPerMover"
    | "tempoM3"
    | "tempoHours"
    | "tempoMovers"
    | "crewTwoMaxM3"
    | "crewThreeMaxM3"
    | "vanRateCents"
    | "vanRateUnit"
    | "travelMode"
    | "minHours"
    | "roundingMinutes"
    | "saturdaySurchargePct"
    | "sundaySurchargePct"
    | "stairMinutesPerFloor"
    | "truckCapacityM3"
    | "truckAccessSurchargeCents"
    | "pianoFeeCents"
    | "rushSurchargeCents"
    | "packingFeeCents"
    | "assemblyFeeCents"
    | "boxPriceCents"
    | "storagePerMonthCents"
    | "minPriceCents"
    | "priceFactor"
  >
>;

export async function updateCompanySettings(
  id: string,
  values: CompanySettingsInput,
): Promise<Company> {
  const [row] = await db
    .update(companies)
    .set({ ...values, updatedAt: new Date() })
    .where(eq(companies.id, id))
    .returning();
  return row;
}

export async function getCompanyBySlug(slug: string): Promise<Company | null> {
  const [row] = await db.select().from(companies).where(eq(companies.slug, slug)).limit(1);
  return row ?? null;
}

/**
 * Korte naam voor het deellinkje (jouwontruimbedrijf.nl/offerte/<slug>), eenmalig gemaakt uit de
 * bedrijfsnaam; bezet → "-2", "-3". Blijft daarna vast, ook als de naam verandert,
 * zodat verstuurde linkjes blijven werken.
 */
export async function ensureCompanySlug(company: Company): Promise<string> {
  if (company.slug) return company.slug;
  const base = slugify(company.name);
  for (let n = 1; n < 50; n++) {
    const candidate = n === 1 ? base : `${base}-${n}`;
    const [row] = await db
      .update(companies)
      .set({ slug: candidate })
      .where(and(eq(companies.id, company.id), isNull(companies.slug)))
      .returning({ slug: companies.slug })
      .catch(() => [] as { slug: string | null }[]); // al bezet (unique) → volgende
    if (row?.slug) return row.slug;
    const fresh = await getCompanyById(company.id);
    if (fresh?.slug) return fresh.slug; // tegelijk al gezet
  }
  throw new Error("Kon geen korte link maken.");
}


/**
 * Het ene bedrijf van deze installatie. De eerste rij in de database;
 * `getSoleCompany` geeft null zolang het seed-script nog niet is gedraaid.
 */
export async function getSoleCompany(): Promise<Company | null> {
  const [row] = await db.select().from(companies).orderBy(companies.createdAt).limit(1);
  return row ?? null;
}
