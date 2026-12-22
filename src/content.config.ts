import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { eras as eraList } from './eras';

const figures = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/figures' }),
  schema: z.object({
    name: z.string(),
    character: z.string(),
    brand: z.string(),
    wave: z.string().optional(),
    eras: z.array(z.enum(eraList)).min(1),
    availability: z.enum(['In production', 'Sold out', 'One-off', 'Unknown']),
    description: z.string().optional(),
    image: z.string().optional(),
    sourceUrl: z.string().url().optional(),
  }),
});

export const collections = { figures };
