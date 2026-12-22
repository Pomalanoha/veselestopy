import { glob } from "astro/loaders";
import { defineCollection, z } from "astro:content";

// Články blogu
const clanky = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/clanky" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.coerce.date(),
    // slugy kategorií (viz src/data/categories.ts); první = primární
    categories: z.array(z.string()).default([]),
    // volitelný štítek nad nadpisem, např. "Nový článek" / "Zranění"
    badge: z.string().optional(),
    // cesta k úvodnímu obrázku (/images/...) nebo URL
    cover: z.string().optional(),
    readingMinutes: z.number().optional(),
    // ručně označit jako hlavní článek (velké místo pod hero)
    featured: z.boolean().default(false),
    // zobrazit u článku pravý sidebar (partneři apod.); jinak vycentrovaný
    sidebar: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

// Tréninkový deník: jeden soubor = jeden týden (např. 2025-38.md).
// Na web jde jen to, co je tady. Zdravotní údaje sem nepatří.
const denik = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/denik" }),
  schema: z.object({
    week: z.number(),
    start: z.coerce.date(),
    end: z.coerce.date(),
    title: z.string(),
    // nálepka u týdne, např. "Nemoc", "Zranění", "Odpočinek", "Dovolená"; vybírá ji vždy Jan
    label: z.string().optional(),
    km: z.number(), // jen běh
    time: z.string(), // čas všech sportů dohromady
    tss: z.number().optional(),
    days: z.array(
      z.object({
        day: z.enum(["Po", "Út", "St", "Čt", "Pá", "So", "Ne"]),
        name: z.string(),
        detail: z.string().optional(),
        kind: z.enum(["zavod", "kvalita", "dlouhy", "lehce", "sila", "jiny", "volno"]),
      }),
    ),
    // rozbor od AI a Janova vlastní poznámka
    ai: z.string(),
    feeling: z.string().optional(),
    // související článek (název souboru bez .md)
    article: z.string().optional(),
    // true = text rozboru je jen ukázka
    sample: z.boolean().default(false),
    // zveřejní se až po schválení
    approved: z.boolean().default(false),
  }),
});

export const collections = { clanky, denik };
