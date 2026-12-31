import { expect, test, type Page } from '@playwright/test'
import { expectColors, expectRing, getColors, openPage } from './ring'

const BUTTON = 'border: 0; width: 100px; height: 60px; background: green'
const ITEM = `<button style="${BUTTON}"></button>`

async function focusButton(page: Page) {
  await page.keyboard.press('Tab')
  await page.getByRole('button').focus()
  return page.getByRole('button')
}

// Each list goes from 10 pixels inside of the element to 20 pixels outside.
for (const [name, { settings, colors }] of Object.entries({
  'the ring has one color by default': {
    settings: {},
    colors: ['green 10', 'red 3', 'white 17'],
  },
  'the contrast color goes around the ring': {
    settings: { contrastColor: 'blue' },
    colors: ['green 10', 'red 3', 'blue 3', 'white 14'],
  },
  'the contrast color is as thick as the ring': {
    settings: { contrastColor: 'blue', thickness: '0.25rem', offset: '0.5rem' },
    colors: ['green 10', 'white 8', 'red 4', 'blue 4', 'white 4'],
  },
  'both colors fit inside the element': {
    settings: { contrastColor: 'blue', offset: -8 },
    colors: ['green 2', 'red 3', 'blue 3', 'green 2', 'white 20'],
  },
  'no gap shows between the colors when they round to whole pixels': {
    settings: { contrastColor: 'blue', thickness: 1.6, offset: 1.6 },
    colors: ['green 10', 'white 1', 'red 1', 'blue 2', 'white 16'],
  },
  'an offset of zero may be a string': {
    settings: { contrastColor: 'blue', offset: '0' },
    colors: ['green 10', 'red 3', 'blue 3', 'white 14'],
  },
  'the contrast color can use a variable': {
    settings: { contrastColor: 'var(--contrast)' },
    colors: ['green 10', 'red 3', 'blue 3', 'white 14'],
  },
  'a shadow shows around both colors': {
    settings: { contrastColor: 'blue', boxShadow: '0 0 0 10px yellow' },
    colors: ['green 10', 'red 3', 'blue 3', 'yellow 4', 'white 10'],
  },
})) {
  test(name, async ({ page }) => {
    await openPage(
      page,
      `<style>body { --contrast: blue }</style>${ITEM}`,
      settings,
    )
    await expectColors(await focusButton(page), colors, { inset: 10 })
  })
}

test('both colors follow round corners', async ({ page }) => {
  await openPage(
    page,
    `<button style="${BUTTON}; width: 60px; border-radius: 50%"></button>`,
    { contrastColor: 'blue' },
  )
  const button = await focusButton(page)
  await expectColors(button, ['red 3', 'blue 3', 'white 14'])
  await expectColors(button, ['white 20'], { corner: true })
})

test('a nested area can change the contrast color or turn it off', async ({
  page,
}) => {
  await openPage(
    page,
    `<div id="change">${ITEM}</div><br><br><div id="off">${ITEM}</div>`,
    { contrastColor: 'blue' },
  )
  await page.evaluate(() => {
    const areas = { change: 'black', off: 'transparent' }
    for (const [id, contrastColor] of Object.entries(areas)) {
      window.properFocus?.register(document.getElementById(id)!, {
        contrastColor,
      })
    }
  })
  await page.keyboard.press('Tab')
  await expectColors(page.locator('#change button'), [
    'red 3',
    'black 3',
    'white 14',
  ])
  await page.keyboard.press('Tab')
  await expectColors(page.locator('#off button'), ['red 3', 'white 17'])
})

test('a custom shape stays as it is', async ({ page }) => {
  await openPage(
    page,
    `<style>.shape::before { content: ''; position: absolute; inset: -5px; border: 5px solid yellow }</style>${ITEM}`,
    { contrastColor: 'blue', ringClass: 'shape', thickness: 0 },
  )
  await expectColors(await focusButton(page), ['yellow 5', 'white 15'])
})

test('a clear ring shows in high contrast', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'active', colorScheme: 'light' })
  await openPage(page, ITEM, { contrastColor: 'blue' })
  await expectColors(await focusButton(page), ['black 6', 'white 14'])
})

test('both colors match a custom shape in high contrast', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'active' })
  // The first color is inside of the element, so the second is the outer edge.
  await openPage(page, ITEM, {
    contrastColor: 'blue',
    offset: -3,
    ringClass: 'shape',
  })
  await expectRing(await focusButton(page), { color: 'Highlight' })
})

test.describe('when the ring changes', () => {
  /** Makes the ring thicker, and slows any motion enough to see it. */
  async function thicken(page: Page, motion: 'auto' | 'always') {
    const settings = { contrastColor: 'blue', motion }
    await openPage(page, ITEM, settings)
    const button = await focusButton(page)
    await expectColors(button, ['red 3', 'blue 3', 'white 14'])
    const session = await page.context().newCDPSession(page)
    await session.send('Animation.enable')
    await session.send('Animation.setPlaybackRate', { playbackRate: 0.02 })
    await page.evaluate(
      (settings) =>
        window.properFocus?.register(document.body, {
          color: '#f00',
          thickness: 9,
          ...settings,
        }),
      settings,
    )
    return button
  }

  test('both colors move together', async ({ page }) => {
    const button = await thicken(page, 'always')
    await expect
      .poll(() => getColors(button), { timeout: 9000, intervals: [100] })
      .toEqual(['red 6', 'blue 6', 'white 8'])
  })

  test('neither color moves for reduced motion', async ({ page }) => {
    const button = await thicken(page, 'auto')
    await expectColors(button, ['red 9', 'blue 9', 'white 2'])
  })
})
