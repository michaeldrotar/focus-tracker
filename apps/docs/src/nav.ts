import type { SvgComponent } from 'astro/types'
import type { en } from './i18n/en'
import astro from './icons/astro.svg'
import javascript from './icons/javascript.svg'
import nextjs from './icons/nextjs.svg'
import nuxt from './icons/nuxt.svg'
import preact from './icons/preact.svg'
import react from './icons/react.svg'
import scriptTag from './icons/script-tag.svg'
import turbo from './icons/turbo.svg'
import vue from './icons/vue.svg'

type NavPage = { title: string; href: string; icon?: SvgComponent }
type NavSection = { title: string; pages: NavPage[] }

export function getNav({ nav }: typeof en): NavSection[] {
  return [
    {
      title: nav.getStarted,
      pages: [
        { title: nav.overview, href: '/get-started/' },
        // The homepage lists these too.
        {
          title: nav.javascript,
          href: '/get-started/module',
          icon: javascript,
        },
        { title: nav.react, href: '/get-started/react', icon: react },
        { title: nav.nextjs, href: '/get-started/nextjs', icon: nextjs },
        { title: nav.preact, href: '/get-started/preact', icon: preact },
        { title: nav.vue, href: '/get-started/vue', icon: vue },
        { title: nav.nuxt, href: '/get-started/nuxt', icon: nuxt },
        { title: nav.astro, href: '/get-started/astro', icon: astro },
        { title: nav.turbo, href: '/get-started/turbo', icon: turbo },
        {
          title: nav.scriptTag,
          href: '/get-started/browser',
          icon: scriptTag,
        },
      ],
    },
    {
      title: nav.guides,
      pages: [
        { title: nav.overview, href: '/guides/' },
        { title: nav.userFocusRing, href: '/guides/user-focus-ring' },
        { title: nav.nested, href: '/guides/nested-configurations' },
        { title: nav.anyBackground, href: '/guides/any-background' },
        { title: nav.customShapes, href: '/guides/custom-shapes' },
        { title: nav.reducedMotion, href: '/guides/reduced-motion' },
        { title: nav.additional, href: '/guides/additional-focus-rings' },
      ],
    },
    {
      title: nav.api,
      pages: [
        { title: nav.overview, href: '/api/' },
        { title: nav.configuration, href: '/api/configuration' },
        { title: nav.functions, href: '/api/functions' },
        { title: nav.components, href: '/api/react' },
        { title: nav.vueComponents, href: '/api/vue' },
      ],
    },
  ]
}

export function isSamePage(a: string, b: string) {
  return a.replace(/\/$/, '') === b.replace(/\/$/, '')
}
