import { baseConfiguration } from './baseConfiguration'
import { FocusRing } from './FocusRing'
import { FocusRingConfiguration } from './FocusRingConfiguration'
import { prefersReducedMotion } from './prefersReducedMotion'

export function disableTransitions(focusRing: FocusRing) {
  const indicator = focusRing.indicatorEl
  const container = focusRing.containerEl
  indicator.style.transition = 'none'
  container.style.transition = 'none'
}

/**
 * Enables transitions if the configuration allows motion.
 */
export function enableTransitions(
  focusRing: FocusRing,
  configuration: FocusRingConfiguration = baseConfiguration,
) {
  const { motion } = configuration
  if (motion === 'never' || (motion !== 'always' && prefersReducedMotion())) {
    disableTransitions(focusRing)
    return
  }

  const indicator = focusRing.indicatorEl
  const container = focusRing.containerEl
  indicator.style.transition = 'ease-in-out all 200ms'
  container.style.transition = 'ease-in-out all 200ms'
}
