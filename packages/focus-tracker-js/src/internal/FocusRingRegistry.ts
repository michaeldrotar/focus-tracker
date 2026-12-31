import { FocusRing } from './FocusRing'

const focusRings: FocusRing[] = []

export const FocusRingRegistry = {
  add: (focusRing: FocusRing) => {
    if (focusRings.includes(focusRing)) return
    focusRings.push(focusRing)
  },
  remove: (focusRing: FocusRing) => {
    const index = focusRings.indexOf(focusRing)
    if (index !== -1) {
      focusRings.splice(index, 1)
    }
  },
  forEach: (callback: (focusRing: FocusRing) => void) => {
    if (FocusRingRegistry.userFocusRing) {
      callback(FocusRingRegistry.userFocusRing)
    }
    focusRings.forEach(callback)
  },
  getCount: () => focusRings.length + (FocusRingRegistry.userFocusRing ? 1 : 0),
  userFocusRing: undefined as FocusRing | undefined,
}
