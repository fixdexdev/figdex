import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';
import { eras as eraList } from './eras';
import { waves as waveList } from './waves';

const figures = defineCollection({
  loader: file('src/content/figures.json'),
  schema: z.object({
    name: z.string(),
    character: z.string(),
    brand: z.string(),
    wave: z.enum(waveList),
    type: z.enum(['Figure', 'Parts']),
    variant: z.string().optional(),
    eras: z.array(z.enum(eraList)).default([]),
    availability: z.enum(['In production', 'Sold out', 'One-off', 'Unknown']),
    description: z.string().optional(),
    image: z.string().optional(),
    sourceUrl: z.string().url().optional(),
  }),
});

export const collections = { figures };