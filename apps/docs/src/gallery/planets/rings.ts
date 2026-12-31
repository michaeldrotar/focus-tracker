import { registerFocusRingArea } from 'proper-focus/registerFocusRingArea'
import { startUserFocusRing } from 'proper-focus/startUserFocusRing'
import './rings.css'

registerFocusRingArea(document.querySelector('main')!, {
  color: '#fff4d6',
  offset: 6,
  thickness: 3,
})

// Only the planets get an orbit.
registerFocusRingArea(document.querySelector<HTMLElement>('.planets')!, {
  ringClass: 'orbit',
})

startUserFocusRing()
