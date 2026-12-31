import { createOtherFocusRing } from 'proper-focus/createOtherFocusRing'
import { registerFocusRingArea } from 'proper-focus/registerFocusRingArea'
import { startUserFocusRing } from 'proper-focus/startUserFocusRing'

// One ring for the button.
registerFocusRingArea(document.querySelector('main')!, {
  color: '#d1400c',
  offset: 3,
  thickness: 4,
})
startUserFocusRing()

// One for the room. It fits the walls and appears in place.
const roomRing = createOtherFocusRing({
  motion: 'never',
  offset: 0,
  thickness: 8,
})

/** Lights up the walls of the room that an element is in. */
export function lightRoom(element?: Element | null) {
  const room = element?.closest('section')
  if (room) roomRing.focus(room)
  else roomRing.blur()
}

// Like the button's ring, it only shows for people using a keyboard.
function followFocus() {
  lightRoom(document.querySelector(':focus-visible'))
}
document.addEventListener('focusin', followFocus)
document.addEventListener('focusout', () => {
  // Stays on while the user is in another window.
  if (document.activeElement === document.body) lightRoom()
})
document.addEventListener('mousedown', () => lightRoom())
