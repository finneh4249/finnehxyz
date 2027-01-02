import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const work = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/work" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string().max(180),
      outcome: z.string().optional(),
      outcomeDetail: z.string().optional(),
      role: z.string(),
      timeline: z.string(),
      status: z.enum([
        "live",
        "open-source",
        "research",
        "development",
        "maintained",
        "internal",
        "archived",
      ]),
      statusLabel: z.string().optional(),
      stack: z.array(z.string()).min(1).max(8),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      repo: z.url().optional(),
      live: z.url().optional(),
      methodology: z.url().optional(),
      featured: z.boolean().default(false),
      order: z.number().default(999),
      year: z.number(),
      discipline: z.enum(["Systems", "AI", "Integrations", "Product"]),
      service: z.enum(["custom-software", "ai-systems", "integrations", "modernisation"]).optional(),
      evidence: z.array(z.string()).default([]),
    }),
});

const writing = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/writing" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const notes = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/notes" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const architecture = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/architecture" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    status: z.enum(["PROPOSED", "ACCEPTED", "REJECTED", "SUPERSEDED"]),
    date: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default("Ethan Cornwill"),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { work, writing, notes, architecture };
