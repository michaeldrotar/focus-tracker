import { registerFocusRingArea } from 'proper-focus/registerFocusRingArea'
import { startUserFocusRing } from 'proper-focus/startUserFocusRing'

// One ring for the button.
registerFocusRingArea(document.querySelector('main')!, {
  color: '#d1400c',
  offset: 3,
  thickness: 4,
})

// One for the room, right on its walls.
for (const room of document.querySelectorAll('section')) {
  registerFocusRingArea(room, { areaRing: { offset: 0, thickness: 8 } })
}

startUserFocusRing()
