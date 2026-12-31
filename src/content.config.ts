import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

// The build stops if a publication is missing its title, authors, year or venue.
const publications = defineCollection({
  loader: file('src/data/publications.json'),
  schema: z.object({
    order: z.number(),
    kind: z.enum(['journal', 'proceedings', 'dissertation']),
    title: z.string().min(5),
    authors: z.string().min(5),
    venue: z.string().min(3),
    details: z.string().optional(),
    year: z.number().int().min(2015),
    doi: z.string().startsWith('10.').optional(),
  }),
});

const writing = defineCollection({
  loader: glob({ pattern: '*.md', base: 'src/content/writing' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
  }),
});

export const collections = { publications, writing };
