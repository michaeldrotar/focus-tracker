import { FocusRingRegistry } from './FocusRingRegistry'

let loopId = 0

export const Engine = {
  loopId: 0,

  start: () => {
    if (loopId) return

    function loop() {
      FocusRingRegistry.forEach((focusRing) => {
        focusRing.update()
      })
      loopId = requestAnimationFrame(loop)
    }

    loopId = requestAnimationFrame(loop)
  },

  stop: () => {
    if (!loopId) return

    cancelAnimationFrame(loopId)
    loopId = 0
  },

  isNeeded: () => {
    return FocusRingRegistry.getCount() > 0
  },
}
