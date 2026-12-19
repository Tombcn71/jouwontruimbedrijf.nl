import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const DISALLOW = ["/dashboard", "/inloggen", "/admin", "/api/", "/boeken/", "/offerte/"];

/** Zoekmachines en AI-zoekbots mogen de hele site lezen, behalve het dashboard en persoonlijke pagina's. */
export default function robots(): MetadataRoute.Robots {
  const bots = ["Googlebot", "Bingbot", "OAI-SearchBot", "GPTBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "PerplexityBot", "Google-Extended", "Applebot", "Applebot-Extended", "Perplexity-User", "DuckAssistBot", "Meta-ExternalAgent", "Meta-ExternalFetcher", "Amazonbot", "MistralAI-User", "cohere-ai", "YouBot"];
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: DISALLOW },
      ...bots.map((userAgent) => ({ userAgent, allow: "/", disallow: DISALLOW })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
