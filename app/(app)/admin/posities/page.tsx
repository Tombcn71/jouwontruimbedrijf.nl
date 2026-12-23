import type { Metadata } from "next";
import { requireAdminCompany } from "@/lib/current-company";
import { gscIngesteld, zoekRijen, type ZoekRij } from "@/lib/search-console";
import { STEDEN } from "@/app/(site)/steden";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PageHeader } from "../../dashboard/page-header";

export const metadata: Metadata = { title: "Posities" };
export const dynamic = "force-dynamic";

const BASIS = ["woningontruiming", "ontruiming"];

const iso = (d: Date) => d.toISOString().slice(0, 10);
const dagen = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);

/** Positie per zoekwoord: gemiddelde over de pagina's, gewogen naar vertoningen; de pagina met de meeste vertoningen telt als "de pagina". */
function perWoord(rijen: ZoekRij[]) {
  const m = new Map<string, { imp: number; klik: number; pos: number; paginas: Map<string, { imp: number; pos: number }> }>();
  for (const r of rijen) {
    const k = r.query.toLowerCase().trim();
    const e = m.get(k) ?? { imp: 0, klik: 0, pos: 0, paginas: new Map() };
    e.imp += r.impressions;
    e.klik += r.clicks;
    e.pos += r.position * r.impressions;
    const pg = e.paginas.get(r.page) ?? { imp: 0, pos: 0 };
    pg.imp += r.impressions;
    pg.pos += r.position * r.impressions;
    e.paginas.set(r.page, pg);
    m.set(k, e);
  }
  const uit = new Map<string, { pos: number; imp: number; klik: number; pagina: string; paginas: { pagina: string; pos: number; imp: number }[] }>();
  for (const [k, e] of m) {
    const lijst = [...e.paginas.entries()].map(([pagina, v]) => ({ pagina, pos: v.imp ? v.pos / v.imp : 0, imp: v.imp })).sort((a, b) => b.imp - a.imp);
    uit.set(k, { pos: e.imp ? e.pos / e.imp : 0, imp: e.imp, klik: e.klik, pagina: lijst[0]?.pagina ?? "", paginas: lijst });
  }
  return uit;
}

/** Voorbeeldgegevens, alleen om de pagina te bekijken (?voorbeeld=1). */
function voorbeeld(): { nu: ZoekRij[]; voor: ZoekRij[] } {
  const nu: ZoekRij[] = [];
  const voor: ZoekRij[] = [];
  STEDEN.forEach((s, i) => {
    if (i % 3 === 2) return; // een deel is "nog niet gemeten"
    BASIS.forEach((b, j) => {
      const p = 8 + ((i * 7 + j * 11) % 60);
      const verschil = ((i * 5 + j * 3) % 9) - 4;
      const q = `${b} ${s.naam.toLowerCase()}`;
      const pagina = `https://www.jouwontruimbedrijf.nl/woningontruiming/${s.slug}`;
      nu.push({ query: q, page: pagina, clicks: (i + j) % 3, impressions: 20 + ((i * 13 + j) % 90), position: p });
      if ((i + j) % 5 !== 0) voor.push({ query: q, page: pagina, clicks: 0, impressions: 15, position: p + verschil });
    });
  });
  return { nu, voor };
}

const googlePagina = (pos: number) => Math.max(1, Math.ceil(pos / 10));

function PaginaBadge({ pos }: { pos: number }) {
  const p = googlePagina(pos);
  const kleur = p === 1 ? "bg-emerald-100 text-emerald-800" : p === 2 ? "bg-amber-100 text-amber-800" : "bg-slate-100 text-slate-700";
  return <span className={`rounded-full px-2.5 py-1 text-sm font-semibold whitespace-nowrap ${kleur}`}>pagina {p}</span>;
}

type Rij = { woord: string; pagina: string; paginas: { pagina: string; pos: number; imp: number }[]; pos: number; verschil: number | null; imp: number; klik: number };

function Verandering({ v }: { v: number | null }) {
  if (v === null) return <span className="rounded-full bg-sky-100 px-2 py-0.5 text-xs font-semibold text-sky-800">nieuw</span>;
  const r = Math.round(v);
  if (r > 0) return <span className="font-semibold text-emerald-600">▲ +{r}</span>;
  if (r < 0) return <span className="font-semibold text-red-600">▼ {r}</span>;
  return <span className="text-muted-foreground">= gelijk</span>;
}

export default async function PositiesPagina({ searchParams }: { searchParams: Promise<{ voorbeeld?: string }> }) {
  await requireAdminCompany();
  const demo = (await searchParams).voorbeeld === "1";

  if (!demo && !gscIngesteld()) {
    return (
      <>
        <PageHeader title="Posities" description="Waar sta je in Google, en ga je omhoog of omlaag?" />
        <Card>
          <CardHeader>
            <CardTitle>De koppeling met Google is nog niet ingesteld</CardTitle>
            <CardDescription>
              Eenmalig, gratis, ongeveer 10 minuten. Wil je eerst zien hoe de pagina eruit komt te zien?{" "}
              <a className="underline" href="/admin/posities?voorbeeld=1">Bekijk het voorbeeld</a>.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ol className="list-decimal space-y-2 pl-5 text-sm">
              <li>Ga naar <b>console.cloud.google.com</b>, maak een nieuw project en zet de <b>Google Search Console API</b> aan.</li>
              <li>Ga naar <b>IAM en beheer → Serviceaccounts</b>, maak een serviceaccount, en maak daarbij een <b>sleutel (JSON)</b>. Er wordt een bestand gedownload.</li>
              <li>Ga naar <b>Search Console → Instellingen → Gebruikers en machtigingen → Gebruiker toevoegen</b>. Vul het e-mailadres van het serviceaccount in (staat in het bestand bij <code>client_email</code>), met rechten <b>Beperkt</b>.</li>
              <li>Zet in <b>Vercel → Settings → Environment Variables</b> twee sleutels: <code>GSC_CLIENT_EMAIL</code> (het e-mailadres) en <code>GSC_PRIVATE_KEY</code> (de tekst bij <code>private_key</code>, precies zoals hij in het bestand staat).</li>
              <li>Zet de site opnieuw live. Daarna zie je hier je posities.</li>
            </ol>
          </CardContent>
        </Card>
      </>
    );
  }

  const einde = dagen(new Date(), -3); // Search Console loopt 2 tot 3 dagen achter
  const start = dagen(einde, -6);
  const eindeVoor = dagen(start, -1);
  const startVoor = dagen(eindeVoor, -6);

  let nuRijen: ZoekRij[] = [];
  let voorRijen: ZoekRij[] = [];
  try {
    if (demo) {
      const v = voorbeeld();
      nuRijen = v.nu;
      voorRijen = v.voor;
    } else {
      [nuRijen, voorRijen] = await Promise.all([zoekRijen(iso(start), iso(einde)), zoekRijen(iso(startVoor), iso(eindeVoor))]);
    }
  } catch (e) {
    return (
      <>
        <PageHeader title="Posities" />
        <Card>
          <CardHeader>
            <CardTitle>De gegevens konden niet worden opgehaald</CardTitle>
            <CardDescription>{e instanceof Error ? e.message : "Onbekende fout."} Controleer of het serviceaccount toegang heeft gekregen in Search Console.</CardDescription>
          </CardHeader>
        </Card>
      </>
    );
  }

  const nu = perWoord(nuRijen);
  const voor = perWoord(voorRijen);
  const woorden = STEDEN.flatMap((s) => BASIS.map((b) => `${b} ${s.naam.toLowerCase()}`));
  const gemeten: Rij[] = [];
  const nietGemeten: string[] = [];
  for (const w of woorden) {
    const n = nu.get(w);
    if (!n || !n.imp) { nietGemeten.push(w); continue; }
    const v = voor.get(w);
    gemeten.push({ woord: w, pagina: n.pagina, paginas: n.paginas, pos: n.pos, verschil: v && v.imp ? v.pos - n.pos : null, imp: n.imp, klik: n.klik });
  }
  gemeten.sort((a, b) => a.pos - b.pos);

  const impTot = gemeten.reduce((a, r) => a + r.imp, 0);
  const posTot = impTot ? gemeten.reduce((a, r) => a + r.pos * r.imp, 0) / impTot : 0;
  const metVoor = gemeten.filter((r) => voor.get(r.woord)?.imp);
  const impVoor = metVoor.reduce((a, r) => a + (voor.get(r.woord)?.imp ?? 0), 0);
  const posVoor = impVoor ? metVoor.reduce((a, r) => a + (voor.get(r.woord)?.pos ?? 0) * (voor.get(r.woord)?.imp ?? 0), 0) / impVoor : 0;
  const posNuZelfdeSet = metVoor.length ? metVoor.reduce((a, r) => a + r.pos * (voor.get(r.woord)?.imp ?? 0), 0) / (impVoor || 1) : 0;
  const totaalVerschil = impVoor ? posVoor - posNuZelfdeSet : null;
  const top = (n: number) => gemeten.filter((r) => r.pos <= n).length;
  const stijgers = gemeten.filter((r) => r.verschil !== null && Math.round(r.verschil) > 0).length;
  const dalers = gemeten.filter((r) => r.verschil !== null && Math.round(r.verschil) < 0).length;

  const kpis = [
    { label: "Gemiddelde positie (alles)", waarde: gemeten.length ? posTot.toFixed(1) : "–", extra: <span className="flex items-center gap-2">{gemeten.length > 0 && <PaginaBadge pos={posTot} />}<Verandering v={totaalVerschil} /></span> },
    { label: "Op pagina 1 / 2 / 3 of lager", waarde: `${gemeten.filter((r) => googlePagina(r.pos) === 1).length} / ${gemeten.filter((r) => googlePagina(r.pos) === 2).length} / ${gemeten.filter((r) => googlePagina(r.pos) >= 3).length}`, extra: <span className="text-muted-foreground">zoekwoorden per Google-pagina</span> },
    { label: "Gestegen / gezakt", waarde: `${stijgers} / ${dalers}`, extra: <span className="text-muted-foreground">t.o.v. vorige week</span> },
    { label: "Zoekwoorden gemeten", waarde: `${gemeten.length} van ${woorden.length}`, extra: <span className="text-muted-foreground">de rest staat nog niet in Google</span> },
  ];

  return (
    <>
      <PageHeader
        title="Posities"
        description={`Gemiddelde plek in Google over ${start.toLocaleDateString("nl-NL", { day: "numeric", month: "long" })} t/m ${einde.toLocaleDateString("nl-NL", { day: "numeric", month: "long" })}, vergeleken met de week ervoor.${demo ? " DIT IS EEN VOORBEELD MET NEPGEGEVENS." : ""}`}
      />

      <div className="mb-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k) => (
          <Card key={k.label} className="gap-2">
            <CardHeader>
              <CardDescription>{k.label}</CardDescription>
              <CardTitle className="text-2xl tabular-nums">{k.waarde}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm">{k.extra}</CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Hitparade</CardTitle>
          <CardDescription>Positie 1 tot 10 is pagina 1 van Google, 11 tot 20 is pagina 2, enzovoort. Groen is gestegen, rood is gezakt. De positie is een gemiddelde van de week.</CardDescription>
        </CardHeader>
        <CardContent>
          {gemeten.length === 0 ? (
            <p className="text-sm text-muted-foreground">Nog geen zoekwoord gemeten. Google toont je site hier nog niet voor. Dat is normaal bij een nieuwe site.</p>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-10">#</TableHead>
                    <TableHead>Zoekwoord</TableHead>
                    <TableHead>Onze pagina</TableHead>
                    <TableHead className="text-right">Positie</TableHead>
                    <TableHead>In Google op</TableHead>
                    <TableHead>Verandering</TableHead>
                    <TableHead className="text-right">Vertoningen</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {gemeten.map((r, i) => (
                    <TableRow key={r.woord}>
                      <TableCell className="tabular-nums text-muted-foreground">{i + 1}</TableCell>
                      <TableCell className="font-medium">{r.woord}</TableCell>
                      <TableCell className="text-sm">
                        <a className="font-medium underline" href={r.pagina} target="_blank" rel="noreferrer">{r.pagina.replace(/^https?:\/\/[^/]+/, "") || "/"}</a>
                        {r.paginas.length > 1 && (
                          <div className="mt-1 space-y-0.5 text-xs text-muted-foreground">
                            <div>Ook getoond:</div>
                            {r.paginas.slice(1, 4).map((x) => (
                              <div key={x.pagina}>{x.pagina.replace(/^https?:\/\/[^/]+/, "")} (positie {Math.round(x.pos)})</div>
                            ))}
                            {r.paginas.length > 4 && <div>en {r.paginas.length - 4} meer</div>}
                          </div>
                        )}
                      </TableCell>
                      <TableCell className="text-right text-lg font-semibold tabular-nums">{Math.round(r.pos)}</TableCell>
                      <TableCell><PaginaBadge pos={r.pos} /></TableCell>
                      <TableCell><Verandering v={r.verschil} /></TableCell>
                      <TableCell className="text-right tabular-nums text-muted-foreground">{r.imp}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
          {nietGemeten.length > 0 && (
            <details className="mt-4 text-sm">
              <summary className="cursor-pointer font-medium">Nog niet gemeten ({nietGemeten.length})</summary>
              <p className="mt-2 text-muted-foreground">Voor deze zoekwoorden is je site (nog) niet getoond in Google, dus er is nog geen positie.</p>
              <ul className="mt-2 grid gap-1 sm:grid-cols-2 lg:grid-cols-3">
                {nietGemeten.map((w) => <li key={w}>{w}</li>)}
              </ul>
            </details>
          )}
        </CardContent>
      </Card>
    </>
  );
}
