import { UserFocusTracker } from './FocusTracker'
import { createFocusTrackerIndicator } from './createFocusTrackerIndicator'
import { addTracker } from './addTracker'
import { getElementConfiguration } from './getElementConfiguration'
import { getFocusedElement } from './getFocusedElement'
import { removeTracker } from './removeTracker'
import { updateTracker } from './updateTracker'

export function createUserFocusTracker(): UserFocusTracker {
  let isKeyboard = false
  let wasKeyLastPressed = false
  let lastFocusedElement: HTMLElement | undefined
  let internalTarget: HTMLElement | undefined

  /**
   * Gets the focused element and detects if a key moved focus to it, since keys
   * other than Tab may do so, such as arrow keys in a radio group.
   */
  function detectFocusedElement() {
    const focusedElement = getFocusedElement()
    if (
      wasKeyLastPressed &&
      focusedElement &&
      focusedElement !== lastFocusedElement
    ) {
      isKeyboard = true
    }
    lastFocusedElement = focusedElement
    return focusedElement
  }

  function mouseKeyboardEventHandler(event: KeyboardEvent | MouseEvent) {
    detectFocusedElement()
    wasKeyLastPressed = 'key' in event
    if ('key' in event) {
      if (event.key === 'Tab') isKeyboard = true
    } else {
      isKeyboard = false
    }
  }

  // Uses capture to also see events that a component stops from propagating.
  function addDocumentEventHandlers() {
    document.addEventListener('keydown', mouseKeyboardEventHandler, true)
    document.addEventListener('mousedown', mouseKeyboardEventHandler, true)
  }

  function removeDocumentEventHandlers() {
    document.removeEventListener('keydown', mouseKeyboardEventHandler, true)
    document.removeEventListener('mousedown', mouseKeyboardEventHandler, true)
  }

  const { containerEl, indicatorEl } = createFocusTrackerIndicator()
  document.body.appendChild(containerEl)

  addDocumentEventHandlers()

  const focusTracker: UserFocusTracker = {
    containerEl,
    indicatorEl,

    update() {
      const focusedElement = detectFocusedElement()

      if (!isKeyboard) {
        removeTracker(focusTracker)
        internalTarget = undefined
      }

      if (!focusedElement) {
        if (internalTarget) {
          removeTracker(focusTracker)
          internalTarget = undefined
        }
      } else {
        const response = getElementConfiguration(focusedElement)
        if (!response) {
          if (internalTarget) {
            removeTracker(focusTracker)
            internalTarget = undefined
          }
        } else {
          const { configuration, target } = response
          if (!internalTarget) {
            addTracker(focusTracker, target, configuration)
            internalTarget = target
          } else {
            updateTracker(focusTracker, target, configuration)
            if (internalTarget !== target) {
              internalTarget = target
            }
          }
        }
      }
    },
    destroy() {
      removeDocumentEventHandlers()
      containerEl.remove()
    },
  }

  return focusTracker
}
