import { registerFocusRingArea } from 'proper-focus/registerFocusRingArea'
import { startUserFocusRing } from 'proper-focus/startUserFocusRing'
import './rings.css'

registerFocusRingArea(document.querySelector('main')!, {
  color: '#ffdf9e',
  offset: 6,
  ringClass: 'spotlight',
  thickness: 3,
})
startUserFocusRing()
