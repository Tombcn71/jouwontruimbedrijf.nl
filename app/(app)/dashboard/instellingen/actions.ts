"use server";

import type { Executor } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdminCompany } from "@/lib/current-company";
import { updateCompanySettings } from "@/lib/companies";
import { lookupAddress, normalizePostcode } from "@/lib/geo";

const schema = z.object({
  name: z.string().trim().min(1, "Bedrijfsnaam is verplicht").max(120),
  serviceType: z.enum(["verhuizen", "ontruimen", "beide"]),
  email: z.email("Ongeldig e-mailadres"),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  website: z.string().trim().max(200).optional().or(z.literal("")),
  primaryColor: z
    .string()
    .trim()
    .regex(/^#[0-9a-fA-F]{6}$/, "Gebruik een hex-kleur zoals #166534"),
  kvkNumber: z
    .string()
    .transform((v) => v.replace(/\s/g, ""))
    .refine((v) => v === "" || /^\d{8}$/.test(v), "Een KvK-nummer heeft 8 cijfers"),
  vatNumber: z
    .string()
    .transform((v) => v.replace(/[\s.]/g, "").toUpperCase())
    .refine((v) => v === "" || /^[A-Z]{2}[0-9A-Z]{8,12}$/.test(v), "Bijv. NL123456789B01"),
  iban: z
    .string()
    .transform((v) => v.replace(/\s/g, "").toUpperCase())
    .refine((v) => v === "" || /^[A-Z]{2}\d{2}[A-Z0-9]{10,30}$/.test(v), "Bijv. NL91 ABNA 0417 1643 00"),
  basePostcode: z.string().trim().max(10).optional().or(z.literal("")),
  baseHouseNumber: z.string().trim().max(10).optional().or(z.literal("")),
});

export type SettingsFormState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Record<string, string>;
  /** De ingevulde waarden, zodat het formulier ze behoudt (ook bij een foutmelding). */
  values?: Record<string, string>;
};

export async function updateCompany(
  _prev: SettingsFormState,
  formData: FormData,
): Promise<SettingsFormState> {
  const company = await requireAdminCompany();
  const values: Record<string, string> = {};
  for (const [k, v] of formData.entries()) if (typeof v === "string") values[k] = v;

  const parsed = schema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      errors[String(issue.path[0])] = issue.message;
    }
    return { status: "error", message: "Controleer de gemarkeerde velden.", errors, values };
  }

  const d = parsed.data;

  // Uitvoerende bedrijven (max. 2): naam verplicht om mee te tellen; gegevens worden gecontroleerd.
  const executors: Executor[] = [];
  const exErrors: Record<string, string> = {};
  const wanted = Number(formData.get("defaultExecutor") ?? 0);
  let defaultExecutor = 0;
  for (const i of [0, 1]) {
    const name = String(formData.get(`ex${i}Name`) ?? "").trim().slice(0, 120);
    const kvk0 = String(formData.get(`ex${i}Kvk`) ?? "").trim(), vat0 = String(formData.get(`ex${i}Vat`) ?? "").trim(), iban0 = String(formData.get(`ex${i}Iban`) ?? "").trim();
    if (!name && (kvk0 || vat0 || iban0)) { exErrors[`ex${i}Name`] = "Vul de naam van het bedrijf in, anders kunnen we de gegevens niet opslaan."; continue; }
    if (!name) continue;
    const kvk = String(formData.get(`ex${i}Kvk`) ?? "").replace(/\s/g, "");
    const vat = String(formData.get(`ex${i}Vat`) ?? "").replace(/[\s.]/g, "").toUpperCase();
    const iban = String(formData.get(`ex${i}Iban`) ?? "").replace(/\s/g, "").toUpperCase();
    if (kvk && !/^\d{8}$/.test(kvk)) exErrors[`ex${i}Kvk`] = "Een KvK-nummer heeft 8 cijfers";
    if (vat && !/^[A-Z]{2}[0-9A-Z]{8,12}$/.test(vat)) exErrors[`ex${i}Vat`] = "Bijv. NL123456789B01";
    if (iban && !/^[A-Z]{2}\d{2}[A-Z0-9]{10,30}$/.test(iban)) exErrors[`ex${i}Iban`] = "Bijv. NL91 ABNA 0417 1643 00";
    if (i === wanted) defaultExecutor = executors.length;
    executors.push({ name, kvkNumber: kvk, vatNumber: vat, iban });
  }
  if (Object.keys(exErrors).length > 0) {
    return { status: "error", message: "Controleer de gemarkeerde velden.", errors: exErrors, values };
  }

  // Vestigingsadres: leeg = geen aanrijkilometers; anders moet het bestaan.
  let base = { basePostcode: null, baseHouseNumber: null, baseAddress: null, baseLat: null, baseLon: null } as {
    basePostcode: string | null;
    baseHouseNumber: string | null;
    baseAddress: string | null;
    baseLat: number | null;
    baseLon: number | null;
  };
  if (d.basePostcode || d.baseHouseNumber) {
    const found =
      d.basePostcode && d.baseHouseNumber
        ? await lookupAddress(d.basePostcode, d.baseHouseNumber)
        : null;
    if (!found) {
      return {
        status: "error",
        message: "Controleer de gemarkeerde velden.",
        errors: { basePostcode: "Dit adres bestaat niet. Controleer postcode en huisnummer." },
        values,
      };
    }
    base = {
      basePostcode: normalizePostcode(d.basePostcode!),
      baseHouseNumber: d.baseHouseNumber!,
      baseAddress: found.label,
      baseLat: found.lat,
      baseLon: found.lon,
    };
  }

  await updateCompanySettings(company.id, {
    ...base,
    name: d.name,
    serviceType: d.serviceType,
    email: d.email,
    phone: d.phone || null,
    website: d.website || null,
    primaryColor: d.primaryColor,
    executors,
    defaultExecutor,
    kvkNumber: d.kvkNumber || null,
    vatNumber: d.vatNumber || null,
    iban: d.iban || null,
  });

  revalidatePath("/dashboard/instellingen");
  revalidatePath("/dashboard/tarieven");
  revalidatePath("/dashboard");
  return { status: "success", message: "Bedrijfsgegevens opgeslagen.", values };
}
