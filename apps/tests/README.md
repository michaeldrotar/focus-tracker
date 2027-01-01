# Tests

What people see when they use Proper Focus, checked in a real browser with [Playwright](https://playwright.dev). `npm test` runs them without opening a window. From the root, it builds the packages first.

- **To add a behavior**, add a test in `tests`. Pass your HTML to `openPage`, press some keys, then check what shows with `expectRing`, `expectColors` or `expectNoRing`. It runs in Chromium. If it's about Firefox, add it to `tests/firefox.spec.ts` instead.
- **To add a framework**, copy a folder in `pages`, keep the same controls and look, and add its address to `tests/frameworks.spec.ts`. It's checked in Chromium and Firefox. If it needs its own server, add that to `webServer` in `playwright.config.ts`.

The tests look for the ring's red in screenshots, so don't use red for anything else.
