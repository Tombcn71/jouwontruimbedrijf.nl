"use client";

import { createContext, useActionState, useContext, useEffect, useState } from "react";
import Link from "next/link";
import { FileText } from "lucide-react";
import { AdresZoek } from "@/app/_components/adres-zoek";
import { updateCompany, type SettingsFormState } from "./actions";
import type { Company } from "@/lib/db";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const initialState: SettingsFormState = { status: "idle" };

/** De laatst verstuurde waarden: het formulier springt na opslaan (ook bij een fout) niet terug naar de oude of lege waarde. */
const WaardenCtx = createContext<Record<string, string>>({});

function Field({
  label,
  name,
  defaultValue,
  error,
  type = "text",
  hint,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  error?: string;
  type?: string;
  hint?: string;
}) {
  const vals = useContext(WaardenCtx);
  const waarde = vals[name] ?? defaultValue;
  return (
    <div className="grid gap-1.5">
      <Label htmlFor={name}>{label}</Label>
      <Input key={waarde ?? ""} id={name} type={type} name={name} defaultValue={waarde} aria-invalid={!!error} />
      {hint ? <p className="text-xs text-muted-foreground">{hint}</p> : null}
      {error ? <p className="text-xs text-destructive">{error}</p> : null}
    </div>
  );
}

export function SettingsForm({ company }: { company: Company }) {
  const [state, formAction, pending] = useActionState(updateCompany, initialState);
  const e = state.errors ?? {};
  const [color, setColor] = useState(company.primaryColor);
  const [adres, setAdres] = useState({
    tekst: company.basePostcode ? (company.baseAddress ?? "") : "",
    postcode: company.basePostcode ?? "",
    huisnummer: company.baseHouseNumber ?? "",
  });

  // Vanuit "Maak je gegevens af" (…#kvkNumber): spring naar dat veld en zet de cursor erin.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const t = setTimeout(() => {
      const el = document.getElementById(id);
      el?.scrollIntoView({ block: "center" });
      el?.focus({ preventScroll: true });
    }, 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <WaardenCtx.Provider value={state.values ?? {}}>
    <form action={formAction} className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Bedrijfsgegevens</CardTitle>
          <CardDescription>
            Deze gegevens ziet de klant bij je prijs en in de bevestigingsmail.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-5 sm:grid-cols-2">
          <Field label="Bedrijfsnaam" name="name" defaultValue={company.name} error={e.name} />
          <input type="hidden" name="serviceType" value="ontruimen" />
          <Field
            label="Contact-e-mail"
            name="email"
            type="email"
            defaultValue={company.email}
            error={e.email}
            hint="Hierheen sturen we nieuwe boekingen."
          />
          <Field label="Telefoonnummer" name="phone" defaultValue={company.phone ?? ""} error={e.phone} />
          <Field
            label="Website"
            name="website"
            defaultValue={company.website ?? ""}
            error={e.website}
            hint="Bijv. https://jouwbedrijf.nl"
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Factuurgegevens</CardTitle>
          <CardDescription>
            Komt op je factuur. Je klant kan het restbedrag overmaken of betalen met een Tikkie.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="space-y-4">
            <div>
              <p className="text-sm font-semibold">Uitvoerend bedrijf</p>
              <p className="text-sm text-muted-foreground">
                Het bedrijf dat de ontruiming uitvoert en factureert. Het staat onder &ldquo;{company.name}&rdquo; op offerte en
                factuur, met zijn eigen KvK, btw en IBAN. Je kunt er twee invullen en aanvinken welke standaard geldt; per aanvraag
                kun je dat wijzigen.
              </p>
            </div>
            {[0, 1].map((i) => {
              const ex = company.executors?.[i];
              return (
                <div key={i} className="space-y-4 rounded-lg border p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-medium">Bedrijf {i + 1}</p>
                    <label className="flex cursor-pointer items-center gap-2 text-sm">
                      <input
                        type="radio"
                        name="defaultExecutor"
                        value={i}
                        defaultChecked={state.values?.defaultExecutor !== undefined ? Number(state.values.defaultExecutor) === i : (company.defaultExecutor ?? 0) === i}
                      />
                      Voert standaard uit
                    </label>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Naam" name={`ex${i}Name`} defaultValue={ex?.name ?? ""} error={e[`ex${i}Name`]} hint="Bijv. Jansen Ontruimingen BV" />
                    <Field label="KvK-nummer" name={`ex${i}Kvk`} defaultValue={ex?.kvkNumber ?? ""} error={e[`ex${i}Kvk`]} />
                    <Field label="Btw-nummer" name={`ex${i}Vat`} defaultValue={ex?.vatNumber ?? ""} error={e[`ex${i}Vat`]} hint="Bijv. NL123456789B01" />
                    <Field label="IBAN" name={`ex${i}Iban`} defaultValue={ex?.iban ?? ""} error={e[`ex${i}Iban`]} hint="Bijv. NL91 ABNA 0417 1643 00" />
                  </div>
                </div>
              );
            })}
            <p className="text-sm font-medium">Zonder uitvoerend bedrijf (reserve)</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="KvK-nummer" name="kvkNumber" defaultValue={company.kvkNumber ?? ""} error={e.kvkNumber} />
            <Field label="Btw-nummer" name="vatNumber" defaultValue={company.vatNumber ?? ""} error={e.vatNumber} hint="Bijv. NL123456789B01" />
            <Field label="IBAN" name="iban" defaultValue={company.iban ?? ""} error={e.iban} hint="Bijv. NL91 ABNA 0417 1643 00" />
          </div>
          <Button asChild variant="outline">
            <Link href="/dashboard/instellingen/factuur">
              <FileText /> Bekijk factuur
            </Link>
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Huisstijl</CardTitle>
          <CardDescription>Je bedrijfsnaam en factuur krijgen deze kleur.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-5 sm:grid-cols-2">
          <div className="grid content-start gap-1.5">
            <Label htmlFor="primaryColor">Huisstijlkleur</Label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                aria-label="Kleur kiezen"
                value={/^#[0-9a-fA-F]{6}$/.test(color) ? color : "#166534"}
                onChange={(ev) => setColor(ev.target.value)}
                className="size-9 shrink-0 cursor-pointer rounded-md border bg-transparent p-0.5"
              />
              <Input
                id="primaryColor"
                name="primaryColor"
                value={color}
                onChange={(ev) => setColor(ev.target.value)}
                aria-invalid={!!e.primaryColor}
                className="font-mono"
              />
            </div>
            <p className="text-xs text-muted-foreground">Kies een kleur of vul een hex-code in.</p>
            {e.primaryColor ? <p className="text-xs text-destructive">{e.primaryColor}</p> : null}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Vestigingsadres</CardTitle>
          <CardDescription>
            Waar je wagens vertrekken. Hiermee rekenen we ook de aan- en afrijkilometers
            (vestiging → ophaaladres, en na afloop terug), tegen je prijs per km. Leeg laten =
            geen aanrijkilometers.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-1.5">
            <Label htmlFor="basePostcode">Adres</Label>
            <AdresZoek
              id="basePostcode"
              className="h-9 w-full rounded-md border border-input bg-transparent px-3 text-base outline-none focus-visible:border-ring md:text-sm"
              value={adres.tekst}
              onType={(tekst) => setAdres({ tekst, postcode: "", huisnummer: "" })}
              onPick={(a) => setAdres({ tekst: a.tekst, postcode: a.postcode, huisnummer: `${a.huisnummer}${a.toevoeging}` })}
            />
            <input type="hidden" name="basePostcode" value={adres.postcode} />
            <input type="hidden" name="baseHouseNumber" value={adres.huisnummer} />
            {adres.tekst && !adres.postcode && <p className="text-xs text-destructive">Kies je adres uit de lijst, anders wordt het niet bewaard.</p>}
            {e.basePostcode ? <p className="text-xs text-destructive">{e.basePostcode}</p> : null}
          </div>
        </CardContent>
      </Card>

      {/* Opslaan blijft onderin in beeld bij een lang formulier. */}
      <div className="sticky bottom-0 -mx-4 flex items-center gap-4 border-t bg-background/95 px-4 py-3 backdrop-blur md:-mx-8 md:px-8">
        <Button type="submit" disabled={pending}>
          {pending ? "Opslaan…" : "Opslaan"}
        </Button>
        {state.status === "success" && (
          <span className="text-sm font-medium text-emerald-600">{state.message}</span>
        )}
        {state.status === "error" && (
          <span className="text-sm font-medium text-destructive">{state.message}</span>
        )}
      </div>
    </form>
    </WaardenCtx.Provider>
  );
}
