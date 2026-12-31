import { expect, test } from '@playwright/test'
import { expectRing, openAddress } from './ring'

const address = `http://localhost:${process.env.NUXT_PAGES_PORT}`

test('Nuxt renders on the server and the browser agrees', async ({
  page,
  request,
}) => {
  const html = await (await request.get(address)).text()
  expect(html).toContain('<div id="__nuxt"><main>')
  expect(html).toContain('<a href="#link">Link</a>')

  const problems: string[] = []
  page.on('pageerror', (error) => problems.push(error.message))
  page.on('console', (message) => problems.push(message.text()))
  await openAddress(page, address)
  await page.keyboard.press('Tab')
  await expectRing(page.getByRole('link', { name: 'Link' }))
  expect(problems).toEqual([])
})

test('Nuxt keeps the ring after moving between pages', async ({ page }) => {
  await openAddress(page, address)
  await page.keyboard.press('Tab')
  await expectRing(page.getByRole('link', { name: 'Link' }))
  for (const name of ['Other page', 'Back', 'Other page']) {
    const link = page.getByRole('link', { name })
    await link.focus()
    await expectRing(link)
    await page.keyboard.press('Enter')
    await expect(link).toHaveCount(0)
  }
})
