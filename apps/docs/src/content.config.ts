import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

const docs = defineCollection({
  // One folder for each language.
  loader: glob({ base: './src/content/docs', pattern: '**/*.mdx' }),
  schema: z.object({ title: z.string(), description: z.string() }),
})

/** Each change is a line of Markdown. */
const changes = z.array(z.string())

const releases = defineCollection({
  // One folder for each language, and one file for each release.
  loader: glob({ base: './src/content/releases', pattern: '**/*.mdx' }),
  schema: z.object({
    version: z.string(),
    summary: z.string(),
    new: changes,
    changed: changes,
    breaking: changes,
    fixed: changes,
  }),
})

export const collections = { docs, releases }
