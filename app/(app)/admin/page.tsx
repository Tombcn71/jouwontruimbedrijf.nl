import type { Metadata } from "next";
import Link from "next/link";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "../dashboard/page-header";

export const metadata: Metadata = { title: "Marketing" };

export default function AdminStart() {
  return (
    <>
      <PageHeader title="Marketing" description="Houd bij hoe je site het doet in Google." />
      <div className="grid gap-4 sm:grid-cols-2">
        <Link href="/admin/posities">
          <Card className="h-full transition hover:border-primary">
            <CardHeader>
              <CardTitle>Posities</CardTitle>
              <CardDescription>De hitparade: op welke plek sta je in Google voor &ldquo;woningontruiming Den Haag&rdquo; en alle andere steden, en ga je omhoog of omlaag?</CardDescription>
            </CardHeader>
          </Card>
        </Link>
        <Card className="h-full opacity-70">
          <CardHeader>
            <CardTitle>Campagnes <span className="ml-2 rounded-full bg-muted px-2 py-0.5 text-xs font-medium">binnenkort</span></CardTitle>
            <CardDescription>Een logboek van je Google Ads-campagnes: wat draai je, sinds wanneer, en wat levert het op.</CardDescription>
          </CardHeader>
        </Card>
      </div>
    </>
  );
}
