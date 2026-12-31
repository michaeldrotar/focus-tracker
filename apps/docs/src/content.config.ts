import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

const docs = defineCollection({
  // One folder for each language.
  loader: glob({ base: './src/content/docs', pattern: '**/*.mdx' }),
  schema: z.object({ title: z.string(), description: z.string() }),
})

export const collections = { docs }
