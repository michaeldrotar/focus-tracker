import { enableTransitions } from './transitions'
import { assignTransform } from './transforms'
import { FocusRing } from './FocusRing'

export function removeRing(focusRing: FocusRing) {
  enableTransitions(focusRing, focusRing.lastConfiguration)
  focusRing.indicatorEl.style.opacity = '0'
  assignTransform(focusRing.indicatorEl, { scale: '2' })

  // Collapse the container after the ring fades, so it can't hold the page open.
  const { style } = focusRing.containerEl
  if (style.transition !== 'none') style.transition = 'all 0s 200ms'
  style.transform = 'none'
  style.width = '0px'
  style.height = '0px'
}
