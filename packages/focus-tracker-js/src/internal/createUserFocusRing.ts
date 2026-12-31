import { UserFocusRing } from './FocusRing'
import { createFocusRingIndicator } from './createFocusRingIndicator'
import { addRing } from './addRing'
import { getElementConfiguration } from './getElementConfiguration'
import { getFocusedElement } from './getFocusedElement'
import { removeRing } from './removeRing'
import { updateRing } from './updateRing'

export function createUserFocusRing(): UserFocusRing {
  let isKeyboard = false
  let wasKeyLastPressed = false
  let lastFocusedElement: Element | undefined
  let internalTarget: Element | undefined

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

  const { containerEl, indicatorEl } = createFocusRingIndicator()

  addDocumentEventHandlers()

  const focusRing: UserFocusRing = {
    containerEl,
    indicatorEl,

    update() {
      const focusedElement = detectFocusedElement()

      if (!focusedElement || !isKeyboard) {
        if (internalTarget) {
          removeRing(focusRing)
          internalTarget = undefined
        }
      } else {
        const response = getElementConfiguration(focusedElement)
        if (!response) {
          if (internalTarget) {
            removeRing(focusRing)
            internalTarget = undefined
          }
        } else {
          const { configuration, target } = response
          if (!internalTarget) {
            addRing(focusRing, target, configuration)
            internalTarget = target
          } else {
            updateRing(focusRing, target, configuration)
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

  return focusRing
}
