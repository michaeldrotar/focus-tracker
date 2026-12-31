import { registerFocusRingArea } from 'proper-focus/registerFocusRingArea'
import { startUserFocusRing } from 'proper-focus/startUserFocusRing'
import { stopUserFocusRing } from 'proper-focus/stopUserFocusRing'

registerFocusRingArea(document.body, {
  color: '#f00',
  contrastColor: '#00f',
  thickness: 3,
})
startUserFocusRing()

document
  .querySelector('#turn-off')
  ?.addEventListener('click', stopUserFocusRing)
