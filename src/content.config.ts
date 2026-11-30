import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      order: z.number(),
      name: z.string(),
      description: z.string(),
      category: z.string(),
      tags: z.array(z.string()),
      image: image(),
      links: z.array(z.object({ label: z.string(), href: z.string().url() })),
    }),
});

export const collections = { blog, projects };
