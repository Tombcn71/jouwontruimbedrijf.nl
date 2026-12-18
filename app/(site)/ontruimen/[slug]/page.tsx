import type { Metadata } from "next";
import { OG_IMAGES } from "@/lib/site";
import { notFound } from "next/navigation";
import { SITUATIES, situatieBySlug } from "../../situaties";
import { HomeView } from "../../home-view";
import { artikelLd } from "../../json-ld";

export const dynamicParams = false;

export function generateStaticParams() {
  return SITUATIES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = situatieBySlug((await params).slug);
  if (!s) return {};
  const url = `/ontruimen/${s.slug}`;
  return { title: s.title, description: s.description, alternates: { canonical: url }, openGraph: { url, title: s.title, type: "article", images: OG_IMAGES } };
}

export default async function SituatiePagina({ params }: { params: Promise<{ slug: string }> }) {
  const s = situatieBySlug((await params).slug);
  if (!s) notFound();
  return <HomeView dienst={{ h1: s.h1, h1Exact: s.h1Exact, sub: s.sub, ld: [artikelLd({ titel: s.title, pad: `/ontruimen/${s.slug}`, beschrijving: s.description })], crumb: { naam: s.kort, href: `/ontruimen/${s.slug}` }, faq: s.faq, situatie: s }} />;
}
