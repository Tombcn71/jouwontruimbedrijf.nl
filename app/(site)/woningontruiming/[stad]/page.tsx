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
  const title = `Woningontruiming ${s.naam}: kosten en direct je prijs`;
  return {
    title,
    description: `Woning ontruimen in ${s.naam}? Maak een paar foto's en zie binnen 1 minuut je prijs. Boek direct, bezemschoon opgeleverd.`,
    alternates: { canonical: url },
    openGraph: { url, title, type: "article", images: OG_IMAGES },
  };
}

export default async function StadPagina({ params }: { params: Promise<{ stad: string }> }) {
  const s = stadBySlug((await params).stad);
  if (!s) notFound();
  return <HomeView stad={s} />;
}
