/**
 * Provides the closest parent element that creates a new stacking context
 * (scrolling, position, etc) or the body element.
 */
export function getStackingParent(element: Element): Element {
  let parent = element as Element | null
  while (parent && parent !== document.body) {
    const styles = getComputedStyle(parent)
    if (styles.position !== 'static' || styles.transform !== 'none') {
      return document.body
    }
    if (parent !== element && styles.overflow !== 'visible') {
      return parent
    }
    parent = parent.parentElement
  }
  return document.body
}
