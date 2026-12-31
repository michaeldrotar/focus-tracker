import { enableTransitions } from './transitions'
import { assignTransform } from './transforms'
import { FocusTracker } from './FocusTracker'

export function removeTracker(focusTracker: FocusTracker) {
  enableTransitions(focusTracker, focusTracker.lastConfiguration)
  focusTracker.indicatorEl.style.opacity = '0'
  assignTransform(focusTracker.indicatorEl, { scale: '2' })

  // Collapse the container after the ring fades, so it can't hold the page open.
  const { style } = focusTracker.containerEl
  if (style.transition !== 'none') style.transition = 'all 0s 200ms'
  style.transform = 'none'
  style.width = '0px'
  style.height = '0px'
}
