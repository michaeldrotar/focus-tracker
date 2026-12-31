import { register, unregister } from './internal/registrations'
import { startUserFocusRing } from './startUserFocusRing'
import { stopUserFocusRing } from './stopUserFocusRing'

const properFocus = {
  register,
  unregister,
  // watch: (selector: string, options: { style: { color: string } }) => {},
  // unwatch: (selector: string) => {},
  start: startUserFocusRing,
  stop: stopUserFocusRing,
}

declare global {
  interface Window {
    properFocus?: typeof properFocus
  }
}

if (typeof window !== 'undefined' && !window.properFocus) {
  window.properFocus = properFocus
}

export { properFocus }
export type { FocusRingConfiguration } from './internal/FocusRingConfiguration'
export { startUserFocusRing }
export { stopUserFocusRing }
