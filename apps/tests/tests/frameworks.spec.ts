import { expect, test } from '@playwright/test'
import { expectBrowserOutline, expectNoRing, expectRing } from './ring'

const pages = `http://localhost:${process.env.PAGES_PORT}`

// Each address has the same controls, with the ring in the look from `ring.ts`.
const frameworks = {
  JavaScript: `${pages}/javascript/`,
  React: `${pages}/react/`,
}

for (const [name, address] of Object.entries(frameworks)) {
  test.describe(name, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(address)
      await expect(page.getByRole('link', { name: 'Link' })).toBeVisible()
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
