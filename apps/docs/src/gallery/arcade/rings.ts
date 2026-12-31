import { createOtherFocusRing } from 'proper-focus/createOtherFocusRing'
import { registerFocusRingArea } from 'proper-focus/registerFocusRingArea'
import { startUserFocusRing } from 'proper-focus/startUserFocusRing'
import './rings.css'

// You're player one.
registerFocusRingArea(document.querySelector('main')!, {
  color: '#ffe14d',
  ringClass: 'player',
  thickness: 0,
})
startUserFocusRing()

// Your friend is player two. Call `friend.focus(hero)` when they move.
export const friend = createOtherFocusRing({
  color: '#4de1ff',
  ringClass: 'player friend',
})
