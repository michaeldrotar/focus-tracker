# Focus Tracker

Enhances focus tracking with transitions and customization to make the experience more accessible for users and easier for developers.

See the video demonstration below.

[![Demonstration video](https://img.youtube.com/vi/W8CgSiQ7eJA/hqdefault.jpg)](https://youtu.be/W8CgSiQ7eJA)]

For specific implementations, check the nested packages:

- [focus-tracker-js](packages/focus-tracker-js)
- [react-focus-tracker](packages/react-focus-tracker)

## Releasing

Merging to `main` publishes nothing. To release the packages to npm and the docs to Vercel together, run this from an up-to-date `main`:

```sh
npm run release
```

Sign in with `npm login` before each release, and with `npx vercel login` the first time. npm asks you to confirm each package. The docs only go live after the packages are published. If there are no new changesets, only the docs are updated.
