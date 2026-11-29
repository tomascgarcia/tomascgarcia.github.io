import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const experience = defineCollection({
  // Files starting with `_` are ignored, so `_template.md` stays as a reference.
  loader: glob({ pattern: '**/[!_]*.md', base: './src/content/experience' }),
  schema: z.object({
    project: z.string(),
    company: z.string(),
    role: z.string(),
    period: z.string(),
    location: z.string().optional(),
    summary: z.string(),
    highlights: z.array(z.string()).default([]),
    stack: z.array(z.string()).default([]),
    /** Enterprise work: the code is not public, so no repo or demo links. */
    confidential: z.boolean().default(true),
    order: z.number().default(0),
  }),
});

export const collections = { experience };
