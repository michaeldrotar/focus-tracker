import { registerFocusRingArea } from 'proper-focus/registerFocusRingArea'
import { startUserFocusRing } from 'proper-focus/startUserFocusRing'

registerFocusRingArea(document.body, {
  color: 'var(--accent)',
  offset: 4,
  thickness: 4,
})
startUserFocusRing()
