import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays, Inbox, Lock, Phone, Trophy, Wallet } from "lucide-react";
import { requireCompany } from "@/lib/current-company";
import { getLeadStats, listLeadsForCompany } from "@/lib/leads";
import { isLeadLocked } from "@/lib/plans";
import { profileGaps } from "@/lib/profile-check";
import { formatEuroCents, formatDateTime } from "@/lib/format";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PageHeader } from "./page-header";
import { StatusBadge } from "./status-badge";

export const metadata: Metadata = { title: "Overzicht" };

export default async function DashboardOverviewPage() {
  const company = await requireCompany();
  const [stats, leads] = await Promise.all([
    getLeadStats(company.id),
    listLeadsForCompany(company.id, 5),
  ]);
  const teBellen = (await listLeadsForCompany(company.id, 100)).filter((l) => l.status === "akkoord");

  const gaps = profileGaps(company);

  const kpis = [
    { label: "Boekingen totaal", value: String(stats.total), icon: Inbox },
    { label: "Laatste 30 dagen", value: String(stats.last30Days), icon: CalendarDays },
    { label: "Openstaande waarde", value: formatEuroCents(stats.pipelineValueCents), icon: Wallet },
    { label: "Afgerond", value: formatEuroCents(stats.wonValueCents), icon: Trophy },
  ];

  return (
    <>
      <PageHeader title="Overzicht" description={`Welkom terug bij ${company.name}.`} />

      {teBellen.length > 0 && (
        <Card className="mb-4 border-red-300 bg-red-50">
          <CardHeader>
            <CardTitle>
              {teBellen.length === 1 ? "Nieuwe boeking, bel direct" : `${teBellen.length} nieuwe boekingen, bel direct`}
            </CardTitle>
            <CardDescription className="text-slate-800">Deze klanten hebben akkoord gegeven en wachten op je telefoontje.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {teBellen.map((l) => (
                <li key={l.id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-white px-3 py-2.5 ring-1 ring-red-200">
                  <Link href={`/dashboard/leads/${l.id}`} className="min-w-0 text-sm">
                    <span className="block font-semibold">{l.customerName}</span>
                    <span className="text-muted-foreground">
                      {formatEuroCents(l.totalCents)}
                      {l.acceptedAt ? ` · ${formatDateTime(l.acceptedAt)}` : ""}
                    </span>
                  </Link>
                  {l.customerPhone && (
                    <a
                      href={`tel:${l.customerPhone.replace(/[^\d+]/g, "")}`}
                      className="inline-flex items-center gap-2 rounded-full bg-[#166534] px-5 py-2.5 text-sm font-bold text-white"
                    >
                      <Phone className="size-4" /> Bel {l.customerPhone}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {stats.total > 0 && gaps.length > 0 && (
        <Card className="mb-4 border-amber-300 bg-amber-50">
          <CardHeader>
            <CardTitle>Maak je gegevens af</CardTitle>
            <CardDescription className="text-slate-800">
              Dit heb je nodig voor je offertes en facturen.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {gaps.map((g) => (
                <li key={g.key}>
                  <Link href={g.href} className="flex items-center justify-between rounded-lg bg-white px-3 py-2 text-sm font-medium ring-1 ring-amber-200">
                    {g.label}
                    <ArrowRight className="size-4 text-muted-foreground" />
                  </Link>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k) => (
          <Card key={k.label} className="gap-2">
            <CardHeader>
              <CardDescription>{k.label}</CardDescription>
              <CardAction>
                <k.icon className="size-4 text-muted-foreground" />
              </CardAction>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-semibold tabular-nums">{k.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="mt-4">
        <CardHeader>
          <CardTitle>Recente boekingen</CardTitle>
          <CardAction>
            <Button asChild variant="ghost" size="sm">
              <Link href="/dashboard/leads">
                Alles bekijken <ArrowRight />
              </Link>
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          {leads.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted-foreground">
              Nog geen boekingen. Zodra een klant je via Jouw Ontruimbedrijf boekt, zie je die hier.
            </p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Klant</TableHead>
                  <TableHead className="hidden sm:table-cell">Datum</TableHead>
                  <TableHead className="hidden md:table-cell">Volume</TableHead>
                  <TableHead className="text-right">Bedrag</TableHead>
                  <TableHead className="text-right">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {leads.map((lead) => {
                  const locked = isLeadLocked(company, lead);
                  return (
                    <TableRow key={lead.id}>
                      <TableCell className="font-medium">
                        <Link href={`/dashboard/leads/${lead.id}`} className="hover:underline">
                          {locked ? (
                            <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                              <Lock className="size-3.5" /> Nieuwe boeking
                            </span>
                          ) : (
                            lead.customerName
                          )}
                        </Link>
                      </TableCell>
                      <TableCell className="hidden text-muted-foreground sm:table-cell">
                        {formatDateTime(lead.createdAt)}
                      </TableCell>
                      <TableCell className="hidden text-muted-foreground md:table-cell">
                        {Number(lead.totalVolumeM3).toFixed(1)} m³
                      </TableCell>
                      <TableCell className="text-right font-medium tabular-nums">
                        {locked ? "—" : lead.totalCents > 0 ? formatEuroCents(lead.totalCents) : "Geen prijs"}
                      </TableCell>
                      <TableCell className="text-right">
                        <StatusBadge status={lead.status} source={lead.source} />
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </>
  );
}
