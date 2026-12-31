import { getStackingParent } from './getStackingParent'
import { FocusTrackerConfiguration } from '../index'
import { applyConfiguration, inheritBodyStyles } from './configurations'
import { disableTransitions, enableTransitions } from './transitions'
import { assignRect, getElementRect, getPageRect } from './rects'
import { assignTransform } from './transforms'
import { assignTopLayerParent, getTopLayerParent } from './topLayer'
import { FocusTracker } from './FocusTracker'

export function addTracker(
  focusTracker: FocusTracker,
  target: Element,
  configuration: FocusTrackerConfiguration,
) {
  const { indicatorEl, containerEl } = focusTracker
  if (!containerEl.isConnected) {
    // Not in the body, since the page may position it and move the container
    // too. Waits until it's needed, since React 18 expects nothing else here
    // when it hydrates the page.
    document.documentElement.appendChild(containerEl)
  }

  const targetRect = getElementRect(target)

  const parent = getStackingParent(target)
  const parentRect =
    parent === document.body
      ? getPageRect(targetRect, containerEl)
      : getElementRect(parent)

  const topLayerParent = getTopLayerParent(target)
  assignTopLayerParent(focusTracker, topLayerParent)
  focusTracker.lastTopLayerParent = topLayerParent

  assignRect(containerEl, parentRect, { addWindow: true })
  assignRect(indicatorEl, targetRect, {
    relativeTo: parentRect,
    transform: 'scale(2)',
  })

  inheritBodyStyles(containerEl, configuration)
  applyConfiguration(indicatorEl, configuration)

  indicatorEl.style.opacity = '0'
  // assignTransform(tracker, { scale: '2' })
  disableTransitions(focusTracker)

  window.requestAnimationFrame(() => {
    enableTransitions(focusTracker, configuration)
    indicatorEl.style.opacity = '1'
    assignTransform(indicatorEl, { scale: '1' })
  })
}
