import { registerFocusRingArea } from 'proper-focus/registerFocusRingArea'
import { startUserFocusRing } from 'proper-focus/startUserFocusRing'

registerFocusRingArea(document.body, {
  color: 'royalblue',
  thickness: 3,
})
registerFocusRingArea(document.querySelector('header')!, {
  color: 'white',
})
startUserFocusRing()
