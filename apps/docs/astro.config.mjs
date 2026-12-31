import mdx from '@astrojs/mdx'
import react from '@astrojs/react'
import sitemap from '@astrojs/sitemap'
import { defineConfig } from 'astro/config'
import { codeStyle } from './src/lib/code'

export default defineConfig({
  // The only place the site's address is set.
  site: 'https://properfocus.michaeldrotar.com',
  i18n: { locales: ['en'], defaultLocale: 'en' },
  integrations: [mdx(), react(), sitemap()],
  markdown: { shikiConfig: codeStyle },
})
