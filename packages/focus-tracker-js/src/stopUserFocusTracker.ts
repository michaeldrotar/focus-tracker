import { Engine } from './internal/Engine'
import { FocusTrackerRegistry } from './internal/FocusTrackerRegistry'
import { showDisabledFocusStyles } from './internal/defaultFocusStyles'

export function stopUserFocusTracker() {
  if (FocusTrackerRegistry.userFocusTracker) {
    FocusTrackerRegistry.userFocusTracker.destroy()
    FocusTrackerRegistry.userFocusTracker = undefined
    showDisabledFocusStyles()
    if (!Engine.isNeeded()) Engine.stop()
  }
}
