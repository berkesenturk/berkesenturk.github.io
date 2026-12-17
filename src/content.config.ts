import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string().optional(),
    series: z.string().optional(),
    categories: z.array(z.string()).optional(),
    read_time: z.number().optional(),
    skills: z.array(z.string()).optional(),
    github: z.string().url().optional(),
    runtime: z.string().optional(),
    data_source: z.string().optional(),
    image: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
