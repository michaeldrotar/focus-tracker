import { baseConfiguration } from './baseConfiguration'
import { FocusTracker } from './FocusTracker'
import { FocusTrackerConfiguration } from './FocusTrackerConfiguration'
import { prefersReducedMotion } from './prefersReducedMotion'

export function disableTransitions(focusTracker: FocusTracker) {
  const tracker = focusTracker.indicatorEl
  const container = focusTracker.containerEl
  tracker.style.transition = 'none'
  container.style.transition = 'none'
}

/**
 * Enables transitions if the configuration allows motion.
 */
export function enableTransitions(
  focusTracker: FocusTracker,
  configuration: FocusTrackerConfiguration = baseConfiguration,
) {
  const { motion } = configuration
  if (motion === 'never' || (motion !== 'always' && prefersReducedMotion())) {
    disableTransitions(focusTracker)
    return
  }

  const tracker = focusTracker.indicatorEl
  const container = focusTracker.containerEl
  tracker.style.transition = 'ease-in-out all 200ms'
  container.style.transition = 'ease-in-out all 200ms'
}
