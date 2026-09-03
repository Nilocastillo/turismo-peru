import { defineCollection } from "astro:content";
import { z } from "zod";
import { glob } from "astro/loaders";

const tours = defineCollection({
  // Plain Markdown accepts HTML. Keep MDX enabled for entries that import Astro
  // components, while also accepting simpler `.md` tour entries.
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/tours" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      seoTitle: z.string().optional(),
      seoDescription: z.string().optional(),
      seoH1: z.string().optional(),
      duration: z.string(),
      location: z.string(),
      departure: z.string(),
      category: z.string(),
      description: z.string(),
      image: image(),
      alt: z.string(),
    }),
});

export const collections = { tours };
