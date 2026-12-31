import { registerFocusRingArea } from 'proper-focus/registerFocusRingArea'
import { startUserFocusRing } from 'proper-focus/startUserFocusRing'

registerFocusRingArea(document.body, {
  color: 'tomato',
  ringClass: 'ring-corners',
  thickness: 0,
})
startUserFocusRing()
