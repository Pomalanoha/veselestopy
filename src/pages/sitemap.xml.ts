import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { categories } from "../data/categories";
import { getWeeks } from "../utils/denik";

export const GET: APIRoute = async ({ site }) => {
  const articles = await getCollection("clanky", ({ data }) => !data.draft);
  const weeks = await getWeeks();
  const paths = [
    "/", "/denik/", "/kalendar/", "/clanky/", "/ai-trener/", "/o-mne/", "/kontakt/", "/soukromi/",
    ...categories.map((c) => `/kategorie/${c.slug}/`),
    ...articles.map((a) => `/clanky/${a.id}/`),
    ...weeks.map((w) => `/denik/${w.id}/`),
  ];
  const urls = paths.map((p) => `  <url><loc>${new URL(p, site).href}</loc></url>`).join("\n");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml" } },
  );
};
