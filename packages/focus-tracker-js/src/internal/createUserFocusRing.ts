import { UserFocusRing } from './FocusRing'
import { createFocusRingIndicator } from './createFocusRingIndicator'
import { createAreaRing } from './createAreaRing'
import { getElementConfiguration } from './getElementConfiguration'
import { getFocusedElement } from './getFocusedElement'
import { placeRing } from './placeRing'

export function createUserFocusRing(): UserFocusRing {
  let isKeyboard = false
  let wasKeyLastPressed = false
  let lastFocusedElement: Element | undefined
  let shownElement: Element | undefined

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

  const areaRing = createAreaRing(() => shownElement)
  const { containerEl, indicatorEl } = createFocusRingIndicator()

  addDocumentEventHandlers()

  const focusRing: UserFocusRing = {
    containerEl,
    indicatorEl,

    update() {
      const focusedElement = detectFocusedElement()
      shownElement = isKeyboard ? focusedElement : undefined
      areaRing.update()
      placeRing(
        focusRing,
        shownElement && getElementConfiguration(shownElement),
      )
    },
    destroy() {
      removeDocumentEventHandlers()
      areaRing.destroy()
      containerEl.remove()
    },
  }

  return focusRing
}
