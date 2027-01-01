import { getCollection, render } from 'astro:content'

/** Gets every release with its page, newest first. */
export async function getReleases(locale: string) {
  const entries = await getCollection('releases', ({ id }) =>
    id.startsWith(`${locale}/`),
  )
  return Promise.all(
    entries
      .sort((a, b) =>
        b.data.version.localeCompare(a.data.version, 'en', { numeric: true }),
      )
      .map(async (entry) => {
        const { Content, headings } = await render(entry)
        const href = `/whats-new/${entry.data.version}`
        return { ...entry.data, Content, highlights: headings, href }
      }),
  )
}
