import { registerFocusRingArea } from 'proper-focus/registerFocusRingArea'
import { startUserFocusRing } from 'proper-focus/startUserFocusRing'

registerFocusRingArea(document.body, {
  color: 'tomato',
  thickness: 3,
})
startUserFocusRing()
