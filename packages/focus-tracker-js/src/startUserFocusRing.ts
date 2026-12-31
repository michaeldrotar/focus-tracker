import { Engine } from './internal/Engine'
import { FocusRingRegistry } from './internal/FocusRingRegistry'
import { createUserFocusRing } from './internal/createUserFocusRing'
import { hideDisabledFocusStyles } from './internal/defaultFocusStyles'

/**
 * Shows the focus ring as the user moves focus with their keyboard.
 *
 * It appears in the areas you registered. Until you call this, they keep the browser's own focus.
 */
export function startUserFocusRing() {
  if (!FocusRingRegistry.userFocusRing) {
    FocusRingRegistry.userFocusRing = createUserFocusRing()
    hideDisabledFocusStyles()
    Engine.start()
  }
}
