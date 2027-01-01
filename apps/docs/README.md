# Website

The Proper Focus website, built with [Astro](https://astro.build). Run these from this folder:

- `npm run dev` starts the site at http://localhost:3002. Search needs a built site.
- `npm run build` builds it into `dist`, with its search index.
- `npm run preview` serves the built site.
- `npm run lint` checks types.
- `npm test` checks the built site's links, and that the addresses people may have saved still work.

The packages need to be built first, with `npx turbo run build --filter='./packages/*'` from the root.

## The video

`npm run dev` also serves the promo video as a page, at http://localhost:3002/film. It plays the gallery's real pages, so record it again when they change:

1. Keep `npm run dev` running.
2. Run `npm run record`. It needs Chrome and [FFmpeg](https://ffmpeg.org). Set `FFMPEG_PATH` if FFmpeg isn't on your path.

It replaces the video, its poster and the still for the READMEs in `public/media`.

## Where things are

- `src/content/docs/en` has the guides. Each language gets a folder.
- `src/samples` has the longer code samples in the guides, so they're checked against the packages.
- `src/icons` has the frameworks' logos, from [Simple Icons](https://simpleicons.org).
- `src/film` has the promo video's scenes and timing.
- `src/i18n/en.ts` has all other text.
- `src/nav.ts` has the order of the docs.
- `src/lib/api.ts` builds the API reference from the comments in the packages' code, so edit it there.
- `astro.config.mjs` sets the site's address.
- `vercel.json` has the redirects. When a page moves, add its old address there and to `scripts/check-links.mjs`.

Page visits are counted without cookies, and only on the live site.

The website is [released together with the packages](../../README.md#releasing).
