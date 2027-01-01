import { createOtherFocusRing } from 'proper-focus/createOtherFocusRing'
import { createApp, defineComponent, h, ref } from 'vue'
import { FocusRingArea } from 'vue-proper-focus/FocusRingArea'
import type { en } from '../i18n/en'

type Text = typeof en.whatsNew.demos.shop

const backgrounds = ['#12372a', '#4a1942', '#14284f']

/**
 * Shows a small Vue app with a few pages. The function it gives back moves the
 * focus ring one step: to a link, to its page, then to the button there.
 */
export function startShop(element: HTMLElement, { address, pages }: Text) {
  const current = ref(0)

  const Page = defineComponent({
    props: { index: { type: Number, required: true } },
    setup: (props) => () => {
      const { title, action } = pages[props.index]!
      return h('div', { class: 'content' }, [
        h('p', title),
        h('button', { type: 'button' }, action),
      ])
    },
  })

  const App = defineComponent(
    () => () =>
      h(FocusRingArea, { color: 'tomato', thickness: 4, offset: 3 }, () =>
        h(
          'div',
          { class: 'page', style: { background: backgrounds[current.value] } },
          [
            h(
              'div',
              { class: 'address' },
              address + pages[current.value]!.path,
            ),
            h(
              'nav',
              pages.map(({ name }, index) =>
                h(
                  'a',
                  {
                    'aria-current':
                      index === current.value ? 'page' : undefined,
                  },
                  name,
                ),
              ),
            ),
            h(Page, { key: current.value, index: current.value }),
          ],
        ),
      ),
  )
  createApp(App).mount(element)

  const ring = createOtherFocusRing()
  const focus = (selector: string) =>
    ring.focus(element.querySelector<HTMLElement>(selector)!)
  const steps = pages.flatMap((_, index) => {
    const page = (index + 1) % pages.length
    return [
      () => focus(`nav a:nth-child(${page + 1})`),
      () => (current.value = page),
      () => focus('button'),
    ]
  })
  let step = 0
  const next = () => steps[step++ % steps.length]!()
  next()
  return next
}
