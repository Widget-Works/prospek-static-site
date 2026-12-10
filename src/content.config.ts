import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Shared front matter for blog posts and use cases. See README.md "Add a blog post or use case".
const entry = z.object({
  title: z.string().min(3),
  description: z.string().min(10).max(200),
  date: z.coerce.date(),
  // Drafts are never built: every page filters them out with isPublished().
  draft: z.boolean().default(true),
  lang: z.enum(['id', 'en']).default('id'),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/blog' }),
  schema: entry,
});

const useCases = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/use-cases' }),
  schema: entry,
});

export const collections = { blog, 'use-cases': useCases };
