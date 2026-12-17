import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { stadBySlug } from "../../../steden";
import { HomeView } from "../../../home-view";
import { alleWijkPaden, wijkBySlug } from "../../../wijk-logica";

export const dynamicParams = false;

export function generateStaticParams() {
  return alleWijkPaden();
}

type P = { params: Promise<{ stad: string; wijk: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { stad: ss, wijk: ws } = await params;
  const stad = stadBySlug(ss);
  const wijk = stad && wijkBySlug(ss, ws);
  if (!stad || !wijk) return {};
  const url = `/woningontruiming/${stad.slug}/${wijk.slug}`;
  const title = `Woningontruiming ${wijk.naam}, ${stad.naam}: kosten en direct je prijs`;
  return {
    title,
    description: `Woning ontruimen in ${wijk.naam} in ${stad.naam}? Maak een paar foto's en zie binnen 1 minuut je richtprijs. Met de woningcijfers van de wijk. Bezemschoon opgeleverd.`,
    alternates: { canonical: url },
    openGraph: { url, title, type: "article" },
  };
}

export default async function WijkPagina({ params }: P) {
  const { stad: ss, wijk: ws } = await params;
  const stad = stadBySlug(ss);
  const wijk = stad && wijkBySlug(ss, ws);
  if (!stad || !wijk) notFound();
  return <HomeView stad={stad} wijk={wijk} />;
}
