export type FocusTrackerConfiguration = {
  /**
   * Identical to css box-shadow property.
   * Can use currentColor to match the assigned color.
   */
  boxShadow: string

  /**
   * Sets the color of the focus ring.
   */
  color: string

  /**
   * Sets when the focus ring slides and scales.
   * - `auto` moves unless the user's device is set to reduce motion.
   * - `always` moves even when the user's device is set to reduce motion.
   * - `never` appears on each element straight away.
   */
  motion: 'auto' | 'always' | 'never'

  /**
   * Sets the offset of the focus ring.
   * A negative offset will move the focus ring inside the element.
   */
  offset: string | number

  /**
   * Sets the visual target of the focus ring.
   */
  target: 'self' | 'target' | HTMLElement

  /**
   * Sets the thickness of the focus ring.
   */
  thickness: string | number
}
