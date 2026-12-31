import { test } from '@playwright/test'
import { expectRing, openPage } from './ring'

for (const colorScheme of ['dark', 'light'] as const) {
  test(`a custom shape shows in ${colorScheme} high contrast`, async ({
    page,
  }) => {
    await openPage(
      page,
      `<style>.shape::before {
        content: ''; position: absolute; inset: -3px; background: currentColor
      }</style>
      <button>Item</button>`,
      { ringClass: 'shape', thickness: 0 },
    )
    const button = page.getByRole('button')
    await page.keyboard.press('Tab')
    await expectRing(button)
    await page.emulateMedia({ forcedColors: 'active', colorScheme })
    await expectRing(button, { color: 'Highlight' })
    await page.emulateMedia({ forcedColors: 'none' })
    await expectRing(button)
  })
}

test('the ring shows in high contrast', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'active' })
  await openPage(page, '<button>Item</button>')
  await page.keyboard.press('Tab')
  await expectRing(page.getByRole('button'), { color: 'CanvasText' })
})
