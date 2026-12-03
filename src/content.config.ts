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

// A versioned policy: version, status and last-updated date. A form that the
// source document marks in its status line (for example "Public reference
// form; not itself an executed agreement") states that mark in "statusNote".
// The page shows it as a note block under the status lines.
const policy = z
  .object({
    kind: z.literal('policy'),
    ...page,
    version: z.string().regex(/^\d+\.\d+\.\d+$/),
    status: z.enum(['Active', 'Draft', 'Superseded']),
    statusNote: z.string().min(1).optional(),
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

// A Governance decision. The number comes from the file name. The kicker, the
// lead and the description are derived from the kind, the number, the title
// and the status. The lifecycle lines follow Documentation Standards §5.2.
// A link states its text and its address as written on the page.
const link = z
  .object({
    text: z.string().regex(/^decision \d{4}$/),
    href: z.string().regex(/^\/governance\/decisions\/\d{4}-[a-z0-9-]+$/),
  })
  .strict()
  .refine((l) => l.text.slice(-4) === l.href.split('/').pop()?.slice(0, 4), {
    message: 'The link text and the link address name different decisions.',
  });

const decision = z
  .object({
    kind: z.literal('decision'),
    title: z.string().min(1),
    status: z.enum(['Accepted', 'Superseded']),
    date: z.date().optional(),
    supersededBy: z.array(link).min(1).optional(),
    supersededInPartBy: z.array(link).min(1).optional(),
  })
  .strict()
  .superRefine((d, ctx) => {
    const fail = (message: string) => ctx.addIssue({ code: 'custom', message });
    if (d.status === 'Accepted') {
      if (!d.date) fail('An Accepted decision states its acceptance date.');
      if (d.supersededBy) fail('An Accepted decision is not "supersededBy".');
    } else {
      if (d.date) fail('A Superseded decision carries no acceptance date.');
      if (!d.supersededBy) fail('A Superseded decision names "supersededBy".');
      if (d.supersededInPartBy)
        fail('A Superseded decision is not "supersededInPartBy".');
    }
  });

const docs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/docs' }),
  schema: z.discriminatedUnion('kind', [policy, plain, decision]),
});

export const collections = { docs };
