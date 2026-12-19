import type { MetadataRoute } from "next";
import { SITUATIES } from "@/app/(site)/situaties";
import { STEDEN } from "@/app/(site)/steden";
import { PROVINCIES, provincieSlug, stedenIn } from "@/app/(site)/steden";
import bron from "@/app/(site)/data/cbs-bron.json";
import { WIJKEN } from "@/app/(site)/wijken";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE_URL, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/kosten-woningontruiming`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    ...SITUATIES.map((s) => ({ url: `${SITE_URL}/ontruimen/${s.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...STEDEN.map((s) => ({ url: `${SITE_URL}/woningontruiming/${s.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: `${SITE_URL}/werkwijze`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 },
    ...["over-ons", "contact", "privacyverklaring", "algemene-voorwaarden"].map((pad) => ({ url: `${SITE_URL}/${pad}`, lastModified: now, changeFrequency: "yearly" as const, priority: 0.4 })),
    { url: `${SITE_URL}/werkgebied`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 },
    ...PROVINCIES.filter((p) => stedenIn(p).length).map((p) => ({ url: `${SITE_URL}/werkgebied/${provincieSlug(p)}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...STEDEN.flatMap((s) => (WIJKEN[s.slug] ?? []).map((w) => ({ url: `${SITE_URL}/woningontruiming/${s.slug}/${w.slug}`, lastModified: new Date(bron.bijgewerkt), changeFrequency: "monthly" as const, priority: 0.6 }))),
  ];
}
