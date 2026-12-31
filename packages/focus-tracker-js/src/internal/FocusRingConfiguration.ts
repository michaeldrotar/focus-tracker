export type FocusRingConfiguration = {
  /**
   * Adds shadows inside or outside of the focus ring. Accepts any CSS `box-shadow`, so you can list several.
   *
   * Use `currentColor` to match `color`.
   */
  boxShadow: string

  /**
   * Sets the color of the focus ring. Accepts any CSS color, including variables and helpers like `color-mix()`.
   *
   * By default, it's the browser's own focus color.
   */
  color: string

  /**
   * Sets whether the focus ring slides and scales.
   *
   * - `'auto'` moves unless the user's device is set to reduce motion.
   * - `'always'` moves even when the user's device is set to reduce motion.
   * - `'never'` appears on each element straight away.
   */
  motion: 'auto' | 'always' | 'never'

  /**
   * Sets the gap between the element and the focus ring. A negative offset moves the focus ring inside the element.
   *
   * Numbers are pixels. Use a string for other CSS units, like `'0.1rem'`.
   */
  offset: string | number

  /**
   * Adds your own CSS class to the focus ring, so you can draw any shape you like, such as an underline or corner brackets.
   *
   * The class goes on a box that matches the size of the element, and `currentColor` matches `color`. Set `thickness` to `0` to show only your own drawing.
   */
  ringClass: string

  /**
   * Sets which element the focus ring is drawn around.
   *
   * - `'target'` is the element that has focus.
   * - `'self'` is the element you registered, such as a search box that holds an input and its label.
   * - Any other element works too.
   */
  target: 'self' | 'target' | HTMLElement

  /**
   * Sets how thick the focus ring is.
   *
   * Numbers are pixels. Use a string for other CSS units, like `'0.1rem'`.
   */
  thickness: string | number
}
