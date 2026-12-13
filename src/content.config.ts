import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";
const categories = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/categories" }),
  schema: z.object({
    title: z.string(), level: z.enum(["大項目", "中項目", "小項目"]),
    parent: z.string().default(""), order: z.number().default(100),
    description: z.string().default("")
  })
});
const articles = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/articles" }),
  schema: z.object({
    title: z.string(), bigCategory: z.string(), middleCategory: z.string().default(""),
    smallCategory: z.string().default(""), situation: z.string().default(""),
    youtubeUrl: z.string().default(""), summary: z.string().default(""),
    updated: z.coerce.date().optional(), order: z.number().default(100)
  })
});
export const collections = { categories, articles };