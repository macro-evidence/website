import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Normative documents written as Markdown (Governance decision 0014).
// Each document states its kind. The kind decides the fields and the status
// block that the page shows. The build fails when a field is missing,
// unknown or invalid.
const page = {
  title: z.string().min(1),
  kicker: z.string().min(1),
  lead: z.string().min(1),
  description: z.string().min(1),
};

// A versioned policy: version, status and last-updated date.
const policy = z
  .object({
    kind: z.literal('policy'),
    ...page,
    version: z.string().regex(/^\d+\.\d+\.\d+$/),
    status: z.enum(['Active', 'Draft', 'Superseded']),
    updated: z.date(),
  })
  .strict();

// A document with no status block, for example the Code of Conduct.
const plain = z
  .object({
    kind: z.literal('plain'),
    ...page,
  })
  .strict();

const docs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/docs' }),
  schema: z.discriminatedUnion('kind', [policy, plain]),
});

export const collections = { docs };
