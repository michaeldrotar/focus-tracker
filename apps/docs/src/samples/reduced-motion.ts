import { registerFocusRingArea } from 'proper-focus/registerFocusRingArea'

export function setFocusMotion(motion: 'auto' | 'always' | 'never') {
  registerFocusRingArea(document.body, {
    color: 'tomato',
    thickness: 3,
    motion,
  })
}
