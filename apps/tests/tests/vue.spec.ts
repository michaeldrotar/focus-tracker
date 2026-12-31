import { expect, test } from '@playwright/test'
import {
  expectBrowserOutline,
  expectNoRing,
  expectRing,
  openAddress,
} from './ring'

test.beforeEach(async ({ page }) => {
  await openAddress(page, `http://localhost:${process.env.VUE_PORT}/areas.html`)
  await page.keyboard.press('Tab')
})

test('changing a prop changes the ring', async ({ page }) => {
  const button = page.getByRole('button', { name: 'Change color' })
  await expect(button).toBeFocused()
  await expectNoRing(page)
  await page.keyboard.press('Enter')
  await expectRing(button)
})

test('an area works after its content is removed and added back', async ({
  page,
}) => {
  const toggle = page.getByRole('button', { name: 'Hide or show' })
  const content = page.getByRole('button', { name: 'Hidden or shown' })
  await toggle.focus()
  await page.keyboard.press('Enter')
  await expect(content).toHaveCount(0)
  await expectBrowserOutline(toggle, true)
  await page.keyboard.press('Enter')
  await page.keyboard.press('Tab')
  await expect(content).toBeFocused()
  await expectRing(content)
})

test('an area follows a component that replaces its own element', async ({
  page,
}) => {
  const edit = page.getByRole('button', { name: 'Edit' })
  await edit.focus()
  await expectRing(edit)
  await page.keyboard.press('Enter')
  const save = page.getByRole('button', { name: 'Save' })
  await save.focus()
  await expectRing(save)
})

test('an area in a Teleport covers a modal', async ({ page }) => {
  await page.getByRole('button', { name: 'Open' }).focus()
  await page.keyboard.press('Enter')
  const button = page.getByRole('button', { name: 'In a modal' })
  await button.focus()
  await expectRing(button)
})

test('an area with several children says what to do', async ({ page }) => {
  const message = page.waitForEvent('console', {
    predicate: (entry) => entry.type() === 'error',
  })
  await page.getByRole('button', { name: 'Break' }).click()
  expect((await message).text()).toContain('FocusRingArea needs one child')
})
