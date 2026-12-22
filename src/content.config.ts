import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const guides = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    shortTitle: z.string().optional(),
    description: z.string(),
    category: z.enum([
      'getting-started',
      'builds',
      'combat',
      'weapons',
      'progression',
      'resources',
    ]),
    publishedDate: z.string(),
    updatedDate: z.string(),
    readingTime: z.string().default('5 min read'),
    featured: z.boolean().default(false),
    trendingBadge: z.string().optional(),
    order: z.number().default(50),
    keywords: z.array(z.string()).default([]),
    faqs: z
      .array(
        z.object({
          q: z.string(),
          a: z.string(),
        })
      )
      .default([]),
    sources: z
      .array(
        z.object({
          label: z.string(),
          note: z.string(),
        })
      )
      .default([]),
  }),
});

export const collections = { guides };
