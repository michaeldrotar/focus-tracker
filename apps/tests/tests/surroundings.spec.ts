import { test } from '@playwright/test'
import { expectRing, openPage } from './ring'

// The items touch the edge of what they're in, so there's only room for the
// ring if nothing cuts it off.
for (const [name, html] of Object.entries({
  'on a box that crops its picture':
    '<div style="position: relative; overflow: hidden; width: 200px; height: 100px"><svg width="300" height="200"></svg><button style="position: absolute; inset: 0">Item</button></div>',
  'in a dialog':
    '<dialog style="border: 0; padding: 0"><button style="display: block">Item</button></dialog><script>document.querySelector("dialog").showModal()</script>',
  'in a popover':
    '<div popover style="border: 0; padding: 0"><button style="display: block">Item</button></div><script>document.querySelector("[popover]").showPopover()</script>',
})) {
  test(`the ring is whole ${name}`, async ({ page }) => {
    await openPage(page, html)
    await page.keyboard.press('Tab')
    await page.getByRole('button').focus()
    await expectRing(page.getByRole('button'))
  })
}

test('the ring is whole on a link in an SVG', async ({ page }) => {
  await openPage(
    page,
    `<svg width="200" height="100">
      <a href="#link" transform="translate(50 20)"><rect width="80" height="40" fill="silver" /></a>
    </svg>`,
  )
  await page.keyboard.press('Tab')
  await expectRing(page.getByRole('link'))
})
