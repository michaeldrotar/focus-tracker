import type { en } from './i18n/en'

type NavPage = { title: string; href: string }
type NavSection = { title: string; pages: NavPage[] }

export function getNav({ nav }: typeof en): NavSection[] {
  return [
    {
      title: nav.getStarted,
      pages: [
        { title: nav.overview, href: '/get-started/' },
        { title: nav.browser, href: '/get-started/browser' },
        { title: nav.module, href: '/get-started/module' },
        { title: nav.react, href: '/get-started/react' },
        { title: nav.vue, href: '/get-started/vue' },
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
