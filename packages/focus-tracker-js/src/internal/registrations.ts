import {
  disableDefaultFocusStyles,
  reenableDefaultFocusStyles,
} from './defaultFocusStyles'
import { FocusRingConfiguration } from './FocusRingConfiguration'

export type Registration = {
  element: HTMLElement
  configuration?: Partial<FocusRingConfiguration>
}

export const registrations: Registration[] = []

/**
 * Shows the focus ring on an element and everything inside it, and sets how it looks there.
 *
 * Register `document.body` to cover the whole page. Areas inside other areas keep the outer look and change only what you set. Registering an element again replaces its look.
 */
export function register(
  element: HTMLElement,
  configuration?: Partial<FocusRingConfiguration>,
) {
  unregister(element)
  disableDefaultFocusStyles(element)
  registrations.push({ element, configuration })
}

/**
 * Stops showing the focus ring in an area that you registered, which returns to the browser's own focus.
 *
 * Call it before you remove the element from the page.
 */
export function unregister(element: HTMLElement) {
  for (let index = 0; index < registrations.length; index++) {
    const registration = registrations[index]
    if (registration && registration.element === element) {
      reenableDefaultFocusStyles(element)
      registrations.splice(index, 1)
      break
    }
  }
}
