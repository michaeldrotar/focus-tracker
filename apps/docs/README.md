# Website

The Proper Focus website, built with [Astro](https://astro.build). Run these from this folder:

- `npm run dev` starts the site at http://localhost:3002. Search needs a built site.
- `npm run build` builds it into `dist`, with its search index.
- `npm run preview` serves the built site.
- `npm run lint` checks types.
- `npm test` checks the built site's links, and that the addresses people may have saved still work.

The packages need to be built first, with `npx turbo run build --filter='./packages/*'` from the root.

## Where things are

- `src/content/docs/en` has the guides. Each language gets a folder.
- `src/samples` has the longer code samples in the guides, so they're checked against the packages.
- `src/i18n/en.ts` has all other text.
- `src/nav.ts` has the order of the docs.
- `src/lib/api.ts` builds the API reference from the comments in the packages' code, so edit it there.
- `astro.config.mjs` sets the site's address.
- `vercel.json` has the redirects. When a page moves, add its old address there and to `scripts/check-links.mjs`.

Page visits are counted without cookies, and only on the live site.

The website is [released together with the packages](../../README.md#releasing).
