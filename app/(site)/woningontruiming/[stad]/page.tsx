import type { Metadata } from "next";
import { OG_IMAGES } from "@/lib/site";
import { notFound } from "next/navigation";
import { STEDEN, stadBySlug } from "../../steden";
import { HomeView } from "../../home-view";

export const dynamicParams = false;

export function generateStaticParams() {
  return STEDEN.map((s) => ({ stad: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ stad: string }> }): Promise<Metadata> {
  const s = stadBySlug((await params).stad);
  if (!s) return {};
  const url = `/woningontruiming/${s.slug}`;
  // Google kapt titels rond de 60 tekens af: bij een lange stadsnaam het kortere woord.
  const title = `${s.naam.length > 18 ? "Ontruiming" : "Woningontruiming"} ${s.naam}: direct je prijs met AI`;
  return {
    title,
    description: `Maak foto's en zie direct je prijs met AI. Geen voorinspectie nodig. Bezemschoon leeg in ${s.naam}.`,
    alternates: { canonical: url },
    openGraph: { url, title, type: "article", images: OG_IMAGES },
  };
}

export default async function StadPagina({ params }: { params: Promise<{ stad: string }> }) {
  const s = stadBySlug((await params).stad);
  if (!s) notFound();
  return <HomeView stad={s} />;
}
