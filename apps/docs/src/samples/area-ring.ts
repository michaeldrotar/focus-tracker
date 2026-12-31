import { registerFocusRingArea } from 'proper-focus/registerFocusRingArea'

for (const section of document.querySelectorAll('section')) {
  registerFocusRingArea(section, {
    areaRing: { offset: 0, thickness: 6 },
  })
}
