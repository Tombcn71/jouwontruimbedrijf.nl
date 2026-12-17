import type { MetadataRoute } from "next";
import { SITUATIES } from "@/app/(site)/situaties";
import { STEDEN } from "@/app/(site)/steden";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE_URL, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/kosten-woningontruiming`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    ...SITUATIES.map((s) => ({ url: `${SITE_URL}/ontruimen/${s.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...STEDEN.map((s) => ({ url: `${SITE_URL}/woningontruiming/${s.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
