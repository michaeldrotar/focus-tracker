/**
 * Creates an indicator element that can be moved and styled to visually show focus.
 *
 * Also creates a container element that can be used to clip the indicator element.
 * The element inside the indicator draws its second color.
 */
export function createFocusRingIndicator() {
  const containerEl = document.createElement('div')
  containerEl.setAttribute('data-focus-ring-container', '')
  // The container is a popover at times, which browsers and pages may style.
  containerEl.style.all = 'initial'
  containerEl.style.pointerEvents = 'none'
  containerEl.style.position = 'absolute'
  containerEl.style.overflow = 'hidden'
  containerEl.style.zIndex = '999999' // TODO: make this configurable

  const indicatorEl = document.createElement('div')
  indicatorEl.style.pointerEvents = 'none'
  indicatorEl.style.position = 'absolute'

  const contrastEl = document.createElement('div')
  contrastEl.style.position = 'absolute'
  contrastEl.style.inset = '0'
  contrastEl.style.zIndex = '-1'
  contrastEl.style.borderRadius = 'inherit'
  contrastEl.style.forcedColorAdjust = 'auto'
  // Moves with the indicator, so only its own styles need to change smoothly.
  contrastEl.style.transition = 'inherit'
  contrastEl.style.transitionProperty =
    'outline-color, outline-offset, outline-width'

  indicatorEl.appendChild(contrastEl)
  containerEl.appendChild(indicatorEl)

  return { containerEl, indicatorEl }
}
