import { FocusRing } from './FocusRing'
import { FocusRingConfiguration } from './FocusRingConfiguration'
import { createFocusRingIndicator } from './createFocusRingIndicator'
import { getElementConfiguration } from './getElementConfiguration'
import { placeRing } from './placeRing'
import { registrations } from './registrations'

/**
 * Gets the closest area around an element that has its own ring, and the look
 * of that ring.
 */
function getAreaPlace(
  element: Element,
  overrides: Partial<FocusRingConfiguration>,
) {
  let target: Element | null = element
  while (target) {
    const area = registrations.find((reg) => reg.element === target)
    const areaRing = area?.configuration?.areaRing
    const look = areaRing && getElementConfiguration(target)?.configuration
    if (look) {
      return {
        target,
        configuration: {
          ...look,
          ...overrides,
          motion: 'never' as const,
          ...areaRing,
        },
      }
    }
    target = target.parentElement
  }
}

/**
 * Creates the second ring that goes with a focus ring, for areas that have an
 * `areaRing`.
 */
export function createAreaRing(
  /** Gets the element that the main ring is for, if it's showing. */
  getElement: () => Element | undefined,
  /** Gets the main ring's own settings, which come before the area's look. */
  getOverrides: () => Partial<FocusRingConfiguration> = () => ({}),
): FocusRing {
  const areaRing: FocusRing = {
    ...createFocusRingIndicator(),
    update() {
      const element = getElement()
      placeRing(areaRing, element && getAreaPlace(element, getOverrides()))
    },
    destroy() {
      areaRing.containerEl.remove()
    },
  }
  return areaRing
}
