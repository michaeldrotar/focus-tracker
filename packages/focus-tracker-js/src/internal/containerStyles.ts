let containerStyles: CSSStyleSheet | undefined

/**
 * Adds the styles that the container can't set inline.
 *
 * - Hides its backdrop, since pages may style every backdrop and it would cover
 *   the dialog underneath.
 * - Draws custom shapes in the user's highlight color in high contrast, which
 *   otherwise gives backgrounds the same color as the page.
 * - Draws Firefox's default color in the user's highlight color in high contrast,
 *   like its own focus style.
 *
 * Security policies may block style elements, but not adopted style sheets.
 */
export function addContainerStyles() {
  if (!('adoptedStyleSheets' in document)) return
  if (!containerStyles) {
    containerStyles = new CSSStyleSheet()
    containerStyles.replaceSync(`
      [data-focus-ring-container]::backdrop { display: none !important }
      @media (forced-colors: active) {
        [data-focus-ring-container] { --focus-ring-default-color: Highlight }
        [data-focus-ring-container] > :not([class='']) {
          forced-color-adjust: none;
          color: Highlight !important;
          outline-color: Highlight !important;
          box-shadow: none !important;
        }
      }
    `)
  }
  if (!document.adoptedStyleSheets.includes(containerStyles)) {
    document.adoptedStyleSheets.push(containerStyles)
  }
}
