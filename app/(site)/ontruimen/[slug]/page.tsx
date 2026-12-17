import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITUATIES, situatieBySlug } from "../../situaties";
import { DienstPagina } from "../../dienst-pagina";

export const dynamicParams = false;

export function generateStaticParams() {
  return SITUATIES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = situatieBySlug((await params).slug);
  if (!s) return {};
  const url = `/ontruimen/${s.slug}`;
  return { title: s.title, description: s.description, alternates: { canonical: url }, openGraph: { url, title: s.title, type: "article" } };
}

export default async function SituatiePagina({ params }: { params: Promise<{ slug: string }> }) {
  const s = situatieBySlug((await params).slug);
  if (!s) notFound();
  return <DienstPagina s={s} />;
}
