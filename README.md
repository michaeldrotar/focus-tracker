# Proper Focus

Smooth, accessible focus for your whole site. We handle how it works. You choose how it looks.

See it move at [properfocus.michaeldrotar.com](https://properfocus.michaeldrotar.com).

[![Watch the video: the focus ring is on Edit, in a photo's menu](https://properfocus.michaeldrotar.com/media/proper-focus-still.jpg)](https://properfocus.michaeldrotar.com)

For specific implementations, check the nested packages:

- [proper-focus](packages/focus-tracker-js)
- [react-proper-focus](packages/react-focus-tracker)
- [vue-proper-focus](packages/vue-proper-focus)

## Releasing

Merging to `main` publishes nothing. To release the packages to npm and the docs to Vercel together, first [add the release to the What's new page](apps/docs/README.md#whats-new). Then run this from an up-to-date `main`:

```sh
npm run release
```

Sign in with `npm login` before each release, and with `npx vercel login` the first time. npm asks you to confirm each package. The docs only go live after the packages are published. If there are no new changesets, only the docs are updated.
