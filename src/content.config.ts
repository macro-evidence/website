import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Normative documents written as Markdown (Governance decision 0014).
// The build fails when a field is missing, unknown or invalid.
const docs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/docs' }),
  schema: z
    .object({
      title: z.string().min(1),
      kicker: z.string().min(1),
      lead: z.string().min(1),
      description: z.string().min(1),
      version: z.string().regex(/^\d+\.\d+\.\d+$/),
      status: z.enum(['Active', 'Draft', 'Superseded']),
      updated: z.date(),
    })
    .strict(),
});

export const collections = { docs };
