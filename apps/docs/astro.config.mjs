import mdx from '@astrojs/mdx'
import react from '@astrojs/react'
import sitemap from '@astrojs/sitemap'
import { defineConfig } from 'astro/config'
import { codeStyle } from './src/lib/code'

/** Adds the promo video's pages, but only while developing. */
const film = {
  name: 'film',
  hooks: {
    'astro:config:setup'({ command, injectRoute }) {
      if (command !== 'dev') return
      for (const page of ['index', 'app', 'looks']) {
        injectRoute({
          pattern: page === 'index' ? '/film' : `/film/${page}`,
          entrypoint: `./src/film/${page}.astro`,
        })
      }
    },
  },
}

export default defineConfig({
  // The only place the site's address is set.
  site: 'https://properfocus.michaeldrotar.com',
  i18n: { locales: ['en'], defaultLocale: 'en' },
  integrations: [mdx(), react(), sitemap(), film],
  markdown: { shikiConfig: codeStyle },
})
