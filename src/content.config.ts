// Articles du blog (FR uniquement), affichés sur /blog/<slug>/ et listés sur /ressources/.
import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const blog = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    h1: z.string(),
    card: z.string(),
    order: z.number(),
    datePublished: z.coerce.date(),
    dateModified: z.coerce.date(),
  }),
});

export const collections = { blog };
