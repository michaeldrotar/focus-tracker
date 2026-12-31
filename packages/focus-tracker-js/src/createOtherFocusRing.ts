import { FocusRingConfiguration } from './FocusRingConfiguration'
import { OtherFocusRing } from './OtherFocusRing'
import { createFocusRing } from './internal/createFocusRing'

/**
 * Creates a focus ring that you move yourself, such as for a product tour or a demo.
 *
 * It doesn't change what the user has focused. It uses the look of the area it's in, and its own configuration overrides that.
 */
export function createOtherFocusRing(
  initialConfiguration?: Partial<FocusRingConfiguration>,
): OtherFocusRing {
  return createFocusRing(initialConfiguration)
}
