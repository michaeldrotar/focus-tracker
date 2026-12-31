/** Events that a gallery page gets on its `main` element. */
interface HTMLElementEventMap {
  /** The ring moved to this element, or hid. */
  ring: CustomEvent<HTMLElement | undefined>
  /** The demo is taking its next step. */
  step: CustomEvent
}
