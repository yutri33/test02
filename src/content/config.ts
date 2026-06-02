import { defineCollection, z } from "astro:content";
import { CATEGORIES } from "../consts";

const categoryKeys = CATEGORIES.map((c) => c.key) as [string, ...string[]];

const projects = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: z.enum(categoryKeys),
    createdAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "格式需為 YYYY-MM-DD"),
    tools: z.array(z.string()).default([]),
    responsibilities: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    cover: z.string().optional(),
    links: z
      .array(
        z.object({
          label: z.string(),
          url: z.string().url()
        })
      )
      .default([])
  })
});

export const collections = { projects };

