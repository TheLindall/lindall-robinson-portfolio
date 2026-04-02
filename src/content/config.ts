import { defineCollection, z } from 'astro:content';

const portfolio = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()),
    heroImage: z.string(),
    video: z.string().optional(),
  }),
});

const zines = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    date: z.coerce.date(),
    camera: z.string().optional(),
    format: z.string().optional(),
    film: z.string().optional(),
    lens: z.string().optional(),
    coverImage: z.string(),
    coverColor: z.string().default('#F0EDE8'),
    imageBorder: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { portfolio, zines };
