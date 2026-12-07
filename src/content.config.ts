import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

export const regions = [
  'japan',
  'east-asia',
  'south-asia',
  'southeast-asia',
  'middle-east',
  'nordic',
  'western-europe',
  'mediterranean',
  'eastern-europe',
  'africa',
  'americas',
  'oceania',
  'philosophy',
  'modern',
] as const;

const region = z.enum(regions);

const source = z.object({
  citation: z.string(),
  href: z.string().optional(),
  note: z.string().optional(),
});

const scores = z.object({
  community: z.number(),
  nature: z.number(),
  contentment: z.number(),
  purpose: z.number(),
  rest: z.number(),
  food: z.number(),
  work: z.number(),
});

const quiz = z.object({
  social: z.number(),
  active: z.number(),
  structure: z.number(),
  nature: z.number(),
  spiritual: z.number(),
  family: z.number(),
});

const lessons = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/lessons' }),
  schema: z.object({
    title: z.string(),
    term: z.string(),
    script: z.string().optional(),
    lang: z.string().optional(),
    pronunciation: z.string(),
    region,
    meaning: z.string(),
    evidence: z.enum(['A', 'B', 'C', 'D']),
    flags: z.array(z.enum(['commercialised', 'contested', 'sacred'])).default([]),
    care: z.enum(['sacred', 'religious']).optional(),
    motif: z.string(),
    related: z.array(z.string()).default([]),
    alsoRegions: z.array(region).default([]),
    scores,
    quiz,
    sources: z.array(source).default([]),
    kids: z.object({
      title: z.string(),
      intro: z.string(),
      tryThis: z.string(),
      story: z.string(),
      draw: z.string(),
    }),
  }),
});

const science = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/science' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    order: z.number(),
    motif: z.string(),
    sources: z.array(source).default([]),
  }),
});

const comparisons = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/comparisons' }),
  schema: z.object({
    title: z.string(),
    question: z.string(),
    summary: z.string(),
    order: z.number(),
    motif: z.string(),
    members: z.array(z.string()),
  }),
});

export const collections = { lessons, science, comparisons };
