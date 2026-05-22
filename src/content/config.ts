import { z, defineCollection } from 'astro:content';

const controlSchema = z.object({
  domain: z.string(),
  order: z.number(),
  description: z.string(),
  requirements: z.array(z.string()),
  evidence_examples: z.array(z.object({
    artifact: z.string(),
    owner: z.string(),
    frequency: z.string(),
  })),
  criteria: z.array(z.string()),
});

export const collections = {
  controls: defineCollection({ type: 'content', schema: controlSchema }),
};
