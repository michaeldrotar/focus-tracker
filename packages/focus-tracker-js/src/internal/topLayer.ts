import { FocusTracker } from './FocusTracker'

const selector = ':modal, :popover-open, :fullscreen'

let backdropStyles: CSSStyleSheet | undefined

/**
 * Hides the container's backdrop, since pages may style every backdrop and it
 * would cover the dialog underneath.
 *
 * Security policies may block style elements, but not adopted style sheets.
 */
function hideContainerBackdrop() {
  if (!backdropStyles) {
    backdropStyles = new CSSStyleSheet()
    backdropStyles.replaceSync(
      '[data-focus-tracker-container]::backdrop { display: none !important }',
    )
  }
  if (!document.adoptedStyleSheets.includes(backdropStyles)) {
    document.adoptedStyleSheets.push(backdropStyles)
  }
}

/**
 * Gets the parent that an element is drawn in, which may be inside of a web
 * component.
 */
function getRenderedParent(element: Element) {
  if (element.assignedSlot) return element.assignedSlot
  if (element.parentElement) return element.parentElement
  const root = element.getRootNode()
  return root instanceof ShadowRoot ? root.host : null
}

/**
 * Gets the closest dialog, popover or fullscreen element that the browser draws
 * in its top layer, above everything else on the page.
 */
export function getTopLayerParent(element: Element): Element | null {
  if (!('showPopover' in HTMLElement.prototype)) return null
  let current: Element | null | undefined = element
  while (current && !current.matches(selector)) {
    current = getRenderedParent(current)
  }
  return current ?? null
}

/**
 * Draws the focus tracker above the given top layer element, or with the rest
 * of the page if there isn't one.
 *
 * The top layer ignores z-index and draws its elements in the order they were
 * shown, so the container is shown again each time.
 */
export function assignTopLayerParent(
  focusTracker: FocusTracker,
  topLayerParent: Element | null,
) {
  const { containerEl } = focusTracker
  containerEl.removeAttribute('popover')
  if (topLayerParent && containerEl.isConnected) {
    hideContainerBackdrop()
    containerEl.setAttribute('popover', 'manual')
    containerEl.showPopover()

    // The parent may close and open again, above the container, between updates.
    const showAgain = () => (focusTracker.lastTopLayerParent = undefined)
    topLayerParent.addEventListener('close', showAgain, { once: true })
    topLayerParent.addEventListener('toggle', showAgain, { once: true })
  }
}
