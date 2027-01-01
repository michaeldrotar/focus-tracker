import { test } from '@playwright/test'
import { expectRing, openPage } from './ring'

// Firefox has no name for its own focus color, which is the default color.
const HTML = `<style>
    :root { color-scheme: light dark }
    button { width: 100px; height: 40px }
    .shape::before { content: ''; position: absolute; inset: -3px; background: currentColor }
  </style>
  <button>Item</button>`

for (const [name, settings] of Object.entries({
  'no settings': { thickness: undefined },
  'a thickness': {},
  'an offset': { thickness: undefined, offset: 1 },
  'a contrast color': { contrastColor: 'yellow' },
  'a shadow': { thickness: 0, boxShadow: '0 0 0 3px currentColor' },
  'a custom shape': { thickness: 0, ringClass: 'shape' },
})) {
  test(`the ring shows without a color, with ${name}`, async ({ page }) => {
    await openPage(page, HTML, { color: undefined, ...settings })
    await page.keyboard.press('Tab')
    for (const colorScheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme })
      await expectRing(page.getByRole('button'), { color: 'AccentColor' })
    }
  })
}

test('the ring shows without a color in high contrast', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'active' })
  await openPage(page, HTML, { color: undefined })
  await page.keyboard.press('Tab')
  await expectRing(page.getByRole('button'), { color: 'Highlight' })
})
