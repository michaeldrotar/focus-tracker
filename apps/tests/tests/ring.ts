import { expect, type Locator, type Page } from '@playwright/test'
import { PNG } from 'pngjs'
import type {} from 'proper-focus' // Adds the type of window.properFocus.

// The look of the ring in every test. Nothing else on the page may be this red.
export const LOOK = { color: '#f00', thickness: 3 }

type Edges = { left: number; top: number; right: number; bottom: number }

/** Opens a page with this HTML in its body and the ring turned on. */
export async function openPage(page: Page, html: string) {
  await page.setContent(
    `<!doctype html><style>body { margin: 0; padding: 100px }</style>${html}`,
  )
  await page.addScriptTag({
    path: '../../packages/focus-tracker-js/dist/index.global.js',
  })
  await page.evaluate((look) => {
    window.properFocus?.register(document.body, look)
    window.properFocus?.start()
  }, LOOK)
}

/** Finds the ring in a screenshot, so it only counts if people can see it. */
async function findRing(page: Page): Promise<Edges | null> {
  const { data, width, height } = PNG.sync.read(await page.screenshot())
  const ring = { left: width, top: height, right: 0, bottom: 0 }
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const pixel = (y * width + x) * 4
      const [red = 0, green = 0, blue = 0] = data.subarray(pixel, pixel + 3)
      if (red < 200 || green > 100 || blue > 100) continue
      ring.left = Math.min(ring.left, x)
      ring.top = Math.min(ring.top, y)
      ring.right = Math.max(ring.right, x + 1)
      ring.bottom = Math.max(ring.bottom, y + 1)
    }
  }
  return ring.right ? ring : null
}

async function getEdges(locator: Locator): Promise<Edges> {
  const box = await locator.boundingBox()
  if (!box) throw new Error(`${locator} isn't on the page`)
  const { x, y, width, height } = box
  return { left: x, top: y, right: x + width, bottom: y + height }
}

/**
 * Checks that the ring is around an element. If it's in scroll areas that cut
 * it off, list them in `within`.
 */
export async function expectRing(
  element: Locator,
  { within = [] }: { within?: Locator[] } = {},
) {
  await expect(async () => {
    const { left, top, right, bottom } = await getEdges(element)
    const expected = {
      left: left - LOOK.thickness,
      top: top - LOOK.thickness,
      right: right + LOOK.thickness,
      bottom: bottom + LOOK.thickness,
    }
    for (const area of await Promise.all(within.map(getEdges))) {
      expected.left = Math.max(expected.left, area.left)
      expected.top = Math.max(expected.top, area.top)
      expected.right = Math.min(expected.right, area.right)
      expected.bottom = Math.min(expected.bottom, area.bottom)
    }

    const ring = await findRing(element.page())
    if (!ring) throw new Error('There is no ring')
    for (const edge of ['left', 'top', 'right', 'bottom'] as const) {
      // Elements may start between pixels.
      expect(
        Math.abs(ring[edge] - expected[edge]),
        `${edge} of the ring is ${ring[edge]}, expected ${expected[edge]}`,
      ).toBeLessThanOrEqual(1)
    }
  }).toPass({ timeout: 3000 })
}

export async function expectNoRing(page: Page) {
  await expect.poll(() => findRing(page), { timeout: 3000 }).toBeNull()
}

export async function expectBrowserOutline(element: Locator, isShown: boolean) {
  const outline = expect(element)
  await (isShown ? outline.not : outline).toHaveCSS('outline-style', 'none')
}
