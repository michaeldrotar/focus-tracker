import { Engine } from './internal/Engine'
import { FocusRingRegistry } from './internal/FocusRingRegistry'
import { showDisabledFocusStyles } from './internal/defaultFocusStyles'

/**
 * Removes the user's focus ring and returns to the browser's own focus.
 */
export function stopUserFocusRing() {
  if (FocusRingRegistry.userFocusRing) {
    FocusRingRegistry.userFocusRing.destroy()
    FocusRingRegistry.userFocusRing = undefined
    showDisabledFocusStyles()
    if (!Engine.isNeeded()) Engine.stop()
  }
}
