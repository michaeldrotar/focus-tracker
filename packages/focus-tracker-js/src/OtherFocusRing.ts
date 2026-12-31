import { FocusRingConfiguration } from './FocusRingConfiguration'

export type OtherFocusRing = {
  /**
   * Changes some of its configuration and keeps the rest.
   */
  configure: (configuration: Partial<FocusRingConfiguration>) => void

  /**
   * Shows the focus ring on an element, or moves it there.
   */
  focus: (element: HTMLElement) => void

  /**
   * Hides the focus ring.
   */
  blur: () => void

  /**
   * Removes the focus ring for good. Create a new one if you need it again.
   */
  destroy: () => void
}
