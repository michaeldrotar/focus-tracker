// Checks the built site: every link inside it works, and so does every address the old site had.
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const { redirects } = JSON.parse(readFileSync(join(root, 'vercel.json')))

const oldAddresses = [
  '/',
  '/api/',
  '/api/configuration',
  '/api/configuration#boxshadow',
  '/api/configuration#color',
  '/api/configuration#offset',
  '/api/configuration#target',
  '/api/configuration#thickness',
  '/blog',
  '/blog/archive',
  '/blog/tags/docusaurus',
  '/blog/welcome',
  '/generator',
  '/get-started/',
  '/get-started/browser',
  '/get-started/module',
  '/get-started/module#astro',
  '/get-started/module#sites-that-block-inline-styles',
  '/get-started/module#turbo',
  '/get-started/react',
  '/get-started/react#nextjs-app-router',
  '/get-started/react#preact',
  '/get-started/vue#nuxt',
  '/guides/',
  '/guides/nested-configurations',
  '/guides/nested-configurations#color-contrast',
  '/guides/user-focus-tracker',
  '/img/logo.svg',
  '/img/social-banner.png',
  '/markdown-page',
]

function redirect(path) {
  const match = redirects.find(({ source }) =>
    new RegExp(`^${source.replace('/:path*', '(/.*)?')}$`).test(path),
  )
  return match?.destination ?? path
}

function getProblem(address) {
  const { pathname, hash } = new URL(address, 'https://site.test')
  const path = redirect(pathname)
  const file = [join(dist, path, 'index.html'), join(dist, path)].find(
    (name) => existsSync(name) && !name.endsWith('/'),
  )
  if (!file) return 'has no page'
  if (hash && !readFileSync(file, 'utf8').includes(`id="${hash.slice(1)}"`))
    return `has no ${hash}`
}

const problems = oldAddresses.flatMap((address) => {
  const problem = getProblem(address)
  return problem ? [`Old address ${address} ${problem}`] : []
})
const pages = readdirSync(dist, { recursive: true }).filter((name) =>
  name.endsWith('.html'),
)
for (const page of pages) {
  const url = `/${page.replace(/index\.html$/, '')}`
  const html = readFileSync(join(dist, page), 'utf8')
  for (const [, link] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    if (/^[a-z]+:/.test(link)) continue
    const address = link.startsWith('#') ? url + link : link
    const problem = getProblem(address)
    if (problem) problems.push(`${url} links to ${link}, which ${problem}`)
  }
}

if (problems.length) {
  console.error(problems.join('\n'))
  process.exit(1)
}
console.log(
  `Checked ${pages.length} pages and ${oldAddresses.length} old addresses.`,
)
