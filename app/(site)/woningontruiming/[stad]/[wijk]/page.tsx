import type { Metadata } from "next";
import { OG_IMAGES } from "@/lib/site";
import { notFound } from "next/navigation";
import { STEDEN, stadBySlug } from "../../../steden";
import { WIJKEN, wijkBySlug } from "../../../wijken";
import { HomeView } from "../../../home-view";
import { wijkMeta } from "../../../wijk-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return STEDEN.flatMap((s) => (WIJKEN[s.slug] ?? []).map((w) => ({ stad: s.slug, wijk: w.slug })));
}

type P = { params: Promise<{ stad: string; wijk: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { stad: ss, wijk: ws } = await params;
  const stad = stadBySlug(ss);
  const wijk = stad && wijkBySlug(ss, ws);
  if (!stad || !wijk) return {};
  const url = `/woningontruiming/${stad.slug}/${wijk.slug}`;
  const { title, description } = wijkMeta(stad.slug, wijk.slug, wijk.naam, stad.naam);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { url, title, type: "article", images: OG_IMAGES },
  };
}

export default async function WijkPagina({ params }: P) {
  const { stad: ss, wijk: ws } = await params;
  const stad = stadBySlug(ss);
  const wijk = stad && wijkBySlug(ss, ws);
  if (!stad || !wijk) notFound();
  return <HomeView stad={stad} wijk={wijk} />;
}
