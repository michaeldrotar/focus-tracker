import { expect, test } from '@playwright/test'
import {
  expectBrowserOutline,
  expectColors,
  expectNoRing,
  expectRing,
  openAddress,
} from './ring'

const pages = `http://localhost:${process.env.PAGES_PORT}`

// Each address has the same controls, with the ring in the look from `ring.ts`
// and a blue contrast color.
const frameworks = {
  JavaScript: `${pages}/javascript/`,
  React: `${pages}/react/`,
  Vue: `http://localhost:${process.env.VUE_PORT}`,
  Nuxt: `http://localhost:${process.env.NUXT_PAGES_PORT}`,
}

for (const [name, address] of Object.entries(frameworks)) {
  test.describe(name, () => {
    test.beforeEach(async ({ page }) => {
      await openAddress(page, address)
    })

    test('Tab shows the ring on each control', async ({ page }) => {
      for (const control of [
        page.getByRole('link', { name: 'Link' }),
        page.getByRole('button', { name: 'Button' }),
        page.getByRole('textbox', { name: 'Text box' }),
      ]) {
        await page.keyboard.press('Tab')
        await expect(control).toBeFocused()
        await expectRing(control)
        await expectBrowserOutline(control, false)
      }
    })

    test('the ring has both colors', async ({ page }) => {
      const link = page.getByRole('link', { name: 'Link' })
      await page.keyboard.press('Tab')
      await expectColors(link, ['red 3', 'blue 3', 'white 2'])
    })

    test('a mouse press hides the ring', async ({ page }) => {
      await page.keyboard.press('Tab')
      await expectRing(page.getByRole('link', { name: 'Link' }))
      const textBox = page.getByRole('textbox', { name: 'Text box' })
      await textBox.click()
      await expect(textBox).toBeFocused()
      await expectNoRing(page)
    })

    test("turning it off brings back the browser's outline", async ({
      page,
    }) => {
      const turnOff = page.getByRole('button', { name: 'Turn off' })
      for (let i = 0; i < 4; i++) await page.keyboard.press('Tab')
      await expectRing(turnOff)
      await page.keyboard.press('Enter')
      await expectNoRing(page)
      await expectBrowserOutline(turnOff, true)
    })
  })
}
