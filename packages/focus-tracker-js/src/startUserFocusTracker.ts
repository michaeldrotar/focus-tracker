import { Engine } from './internal/Engine'
import { FocusTrackerRegistry } from './internal/FocusTrackerRegistry'
import { createUserFocusTracker } from './internal/createUserFocusTracker'
import { hideDisabledFocusStyles } from './internal/defaultFocusStyles'

export function startUserFocusTracker() {
  if (!FocusTrackerRegistry.userFocusTracker) {
    FocusTrackerRegistry.userFocusTracker = createUserFocusTracker()
    hideDisabledFocusStyles()
    Engine.start()
  }
}
