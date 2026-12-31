import { test, type Locator } from '@playwright/test'
import { expectNoRing, expectRing, openPage } from './ring'

const TALL = '<div style="height: 800px"></div>'

/** Scrolls an area without moving focus. */
async function scroll(area: Locator, top: number) {
  await area.evaluate((element, y) => element.scrollTo(0, y), top)
}

for (const [name, item] of Object.entries({
  'a plain item': '<button>Item</button>',
  'a relative item': '<button style="position: relative">Item</button>',
  'a transformed item':
    '<button style="transform: translateY(5px)">Item</button>',
  'an item in a sticky parent':
    '<div style="height: 30px"><div style="position: sticky; top: -10px"><button>Item</button></div></div>',
  'an item in a transformed parent':
    '<div style="transform: translateX(5px)"><button>Item</button></div>',
})) {
  test(`a scroll area cuts off the ring on ${name}`, async ({ page }) => {
    await openPage(
      page,
      `<div id="area" style="height: 150px; overflow: auto">${item}${TALL}</div>`,
    )
    const area = page.locator('#area')
    const button = page.getByRole('button')
    await page.keyboard.press('Tab')
    await button.focus()
    await scroll(area, 10)
    await expectRing(button, { within: [area] })
    await scroll(area, 100)
    await expectNoRing(page)
  })
}

test('nested scroll areas all cut off the ring', async ({ page }) => {
  await openPage(
    page,
    `<div id="outer" style="height: 200px; overflow: auto">
      <div id="inner" style="position: relative; height: 150px; width: 300px; overflow: auto">
        <button style="height: 100px; width: 500px; margin-left: 20px">Item</button>
        ${TALL}
      </div>
      ${TALL}
    </div>`,
  )
  const outer = page.locator('#outer')
  const inner = page.locator('#inner')
  const button = page.getByRole('button')
  await page.keyboard.press('Tab')
  await button.focus()
  await scroll(outer, 50)
  await expectRing(button, { within: [outer, inner] })
  await scroll(outer, 0)
  await scroll(inner, 50)
  await expectRing(button, { within: [outer, inner] })
})

for (const position of ['absolute', 'fixed']) {
  const item = `<button style="position: ${position}; top: 50px; left: 100px">Item</button>`
  const style = 'height: 150px; overflow: auto'

  test(`a scroll area that doesn't contain its ${position} item leaves its ring whole`, async ({
    page,
  }) => {
    await openPage(page, `<div style="${style}">${item}${TALL}</div>`)
    await page.keyboard.press('Tab')
    await page.getByRole('button').focus()
    await expectRing(page.getByRole('button'))
  })

  test(`a scroll area that contains its ${position} item cuts off its ring`, async ({
    page,
  }) => {
    await openPage(
      page,
      `<div id="area" style="${style}">
        <div style="transform: translateX(0)">${item}${TALL}</div>
      </div>`,
    )
    const area = page.locator('#area')
    await page.keyboard.press('Tab')
    await page.getByRole('button').focus()
    await scroll(area, 60)
    await expectRing(page.getByRole('button'), { within: [area] })
  })
}

test('a carousel cuts off the ring on an item that is partly out of view', async ({
  page,
}) => {
  await openPage(
    page,
    `<div id="carousel" style="position: relative; width: 200px; padding: 10px 0; overflow: hidden">
      <button style="width: 200px; transform: translateX(150px)">Item</button>
    </div>`,
  )
  await page.keyboard.press('Tab')
  await page.locator('#carousel').evaluate((element) => element.scrollTo(0, 0))
  await expectRing(page.getByRole('button'), {
    within: [page.locator('#carousel')],
  })
})
