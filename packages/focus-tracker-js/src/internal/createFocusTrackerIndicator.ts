/**
 * Creates an indicator element that can be moved and styled to visually show focus.
 *
 * Also creates a container element that can be used to clip the indicator element.
 */
export function createFocusTrackerIndicator() {
  const containerEl = document.createElement('div')
  containerEl.setAttribute('data-focus-tracker-container', '')
  // The container is a popover at times, which browsers and pages may style.
  containerEl.style.all = 'initial'
  containerEl.style.pointerEvents = 'none'
  containerEl.style.position = 'absolute'
  containerEl.style.overflow = 'hidden'
  containerEl.style.zIndex = '999999' // TODO: make this configurable

  const indicatorEl = document.createElement('div')
  indicatorEl.style.pointerEvents = 'none'
  indicatorEl.style.position = 'absolute'

  containerEl.appendChild(indicatorEl)

  return { containerEl, indicatorEl }
}
