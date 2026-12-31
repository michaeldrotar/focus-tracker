import { addRing } from './addRing'
import { FocusRing } from './FocusRing'
import { FocusRingConfiguration } from './FocusRingConfiguration'
import { removeRing } from './removeRing'
import { updateRing } from './updateRing'

/**
 * Shows a ring on a target or moves it there, or hides it if there's no target.
 */
export function placeRing(
  focusRing: FocusRing,
  place?: { target: Element; configuration: FocusRingConfiguration },
) {
  if (!place) {
    if (focusRing.isShown) removeRing(focusRing)
  } else if (focusRing.isShown) {
    updateRing(focusRing, place.target, place.configuration)
  } else {
    addRing(focusRing, place.target, place.configuration)
  }
  focusRing.isShown = !!place
}
