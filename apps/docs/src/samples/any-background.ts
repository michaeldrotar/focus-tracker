import { registerFocusRingArea } from 'proper-focus/registerFocusRingArea'
import { startUserFocusRing } from 'proper-focus/startUserFocusRing'

registerFocusRingArea(document.body, {
  color: 'white',
  contrastColor: 'black',
  thickness: 3,
})
startUserFocusRing()
