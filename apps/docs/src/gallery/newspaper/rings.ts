import { registerFocusRingArea } from 'proper-focus/registerFocusRingArea'
import { startUserFocusRing } from 'proper-focus/startUserFocusRing'
import './rings.css'

// A line under links.
registerFocusRingArea(document.querySelector('main')!, {
  color: '#d4200f',
  ringClass: 'pen line',
  thickness: 0,
})

// A circle around the whole ad, though it's the button inside that has focus.
for (const ad of document.querySelectorAll<HTMLElement>('.ad')) {
  registerFocusRingArea(ad, { ringClass: 'pen circle', target: 'self' })
}

startUserFocusRing()
