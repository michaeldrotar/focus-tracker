import { expect, type Locator, type Page } from '@playwright/test'
import { PNG } from 'pngjs'
import type {} from 'proper-focus' // Adds the type of window.properFocus.

// The look of the ring in every test. Nothing else on the page may be this red.
export const LOOK = { color: '#f00', thickness: 3 }

type Edges = { left: number; top: number; right: number; bottom: number }

/**
 * Opens a page with this HTML in its body and the ring turned on. Pass a `look`
 * to change more than the usual color and thickness.
 */
export async function openPage(page: Page, html: string, look = {}) {
  await page.setContent(
    `<!doctype html><style>body { margin: 0; padding: 100px }</style>${html}`,
  )
  await page.addScriptTag({
    path: '../../packages/focus-tracker-js/dist/index.global.js',
  })
  await page.evaluate(
    (look) => {
      window.properFocus?.register(document.body, look)
      window.properFocus?.start()
    },
    { ...LOOK, ...look },
  )
}

/** Opens an address and waits for the ring, since a server can send the page before its code runs. */
export async function openAddress(page: Page, address: string) {
  await page.goto(address)
  await page
    .locator('[data-focus-ring-disable-default-focus-styles]')
    .waitFor({ state: 'attached' })
}

/** Finds the ring in a screenshot, so it only counts if people can see it. */
async function findRing(page: Page, color = LOOK.color): Promise<Edges | null> {
  const [red = 0, green = 0, blue = 0] = await getPixelColor(page, color)
  const { data, width, height } = PNG.sync.read(await page.screenshot())
  const ring = { left: width, top: height, right: 0, bottom: 0 }
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const pixel = (y * width + x) * 4
      const isRing =
        Math.abs(data.readUInt8(pixel) - red) < 50 &&
        Math.abs(data.readUInt8(pixel + 1) - green) < 50 &&
        Math.abs(data.readUInt8(pixel + 2) - blue) < 50
      if (!isRing) continue
      ring.left = Math.min(ring.left, x)
      ring.top = Math.min(ring.top, y)
      ring.right = Math.max(ring.right, x + 1)
      ring.bottom = Math.max(ring.bottom, y + 1)
    }
  }
  return ring.right ? ring : null
}

/** Gets the red, green and blue of any CSS color, such as `Highlight`. */
async function getPixelColor(page: Page, color: string) {
  const computed = await page.evaluate((value) => {
    const probe = document.createElement('i')
    probe.style.cssText = `color: ${value}; forced-color-adjust: none`
    document.body.append(probe)
    const result = getComputedStyle(probe).color
    probe.remove()
    return result
  }, color)
  return computed.match(/\d+/g)?.map(Number) ?? []
}

async function getEdges(locator: Locator): Promise<Edges> {
  const box = await locator.boundingBox()
  if (!box) throw new Error(`${locator} isn't on the page`)
  const { x, y, width, height } = box
  return { left: x, top: y, right: x + width, bottom: y + height }
}

/**
 * Checks that the ring is around an element. If it's in scroll areas that cut
 * it off, list them in `within`. If it isn't in its usual color, pass `color`.
 */
export async function expectRing(
  element: Locator,
  { within = [], color }: { within?: Locator[]; color?: string } = {},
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

    const ring = await findRing(element.page(), color)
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

// Every color that `expectColors` can tell apart.
const COLORS = {
  red: [255, 0, 0],
  blue: [0, 0, 255],
  yellow: [255, 255, 0],
  green: [0, 128, 0],
  black: [0, 0, 0],
  white: [255, 255, 255],
}

/**
 * Lists the colors in a line that goes left from an element's left edge, up to
 * 20 pixels away. A ring that is 3 pixels thick is `['red 3', 'white 17']`.
 *
 * Use `inset` to start inside of the element, or `corner` to go up and left from
 * its top left corner.
 */
export async function getColors(
  element: Locator,
  { inset = 0, corner = false }: { inset?: number; corner?: boolean } = {},
) {
  const { left, top, bottom } = await getEdges(element)
  const { data, width } = PNG.sync.read(await element.page().screenshot())
  const runs: { name: string; size: number }[] = []
  const start = Math.round(left) + inset - 1
  for (let x = start; x >= Math.max(0, left - 20); x--) {
    const y = Math.round(corner ? top + x - left : (top + bottom) / 2)
    const pixel = (y * width + x) * 4
    const getDistance = (color: number[]) =>
      Math.hypot(...color.map((value, i) => value - (data[pixel + i] ?? 0)))
    const [name] = Object.entries(COLORS).reduce((a, b) =>
      getDistance(b[1]) < getDistance(a[1]) ? b : a,
    )
    const last = runs.at(-1)
    if (last?.name === name) last.size++
    else runs.push({ name, size: 1 })
  }
  return runs.map(({ name, size }) => `${name} ${size}`)
}

/** Checks the colors that `getColors` lists. */
export async function expectColors(
  element: Locator,
  colors: string[],
  options?: Parameters<typeof getColors>[1],
) {
  await expect
    .poll(() => getColors(element, options), { timeout: 3000 })
    .toEqual(colors)
}

export async function expectNoRing(page: Page) {
  await expect.poll(() => findRing(page), { timeout: 3000 }).toBeNull()
}

export async function expectBrowserOutline(element: Locator, isShown: boolean) {
  const outline = expect(element)
  await (isShown ? outline.not : outline).toHaveCSS('outline-style', 'none')
}
