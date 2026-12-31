import { getVisibleArea } from './getVisibleArea'
import { FocusRingConfiguration } from '../index'
import { applyConfiguration, inheritBodyStyles } from './configurations'
import { disableTransitions, enableTransitions } from './transitions'
import { assignRect, getElementRect } from './rects'
import { assignTransform } from './transforms'
import { addContainerStyles } from './containerStyles'
import { assignTopLayerParent, getTopLayerParent } from './topLayer'
import { FocusRing } from './FocusRing'

export function addRing(
  focusRing: FocusRing,
  target: Element,
  configuration: FocusRingConfiguration,
) {
  const { indicatorEl, containerEl } = focusRing
  addContainerStyles()
  if (!containerEl.isConnected) {
    // Not in the body, since the page may position it and move the container
    // too. Waits until it's needed, since React 18 expects nothing else here
    // when it hydrates the page.
    document.documentElement.appendChild(containerEl)
  }

  const targetRect = getElementRect(target)

  const topLayerParent = getTopLayerParent(target)
  const parentRect = getVisibleArea(
    target,
    targetRect,
    containerEl,
    topLayerParent,
  )

  assignTopLayerParent(focusRing, topLayerParent)
  focusRing.lastTopLayerParent = topLayerParent

  assignRect(containerEl, parentRect, { addWindow: true })
  assignRect(indicatorEl, targetRect, {
    relativeTo: parentRect,
    transform: 'scale(2)',
  })

  inheritBodyStyles(containerEl, configuration)
  applyConfiguration(indicatorEl, configuration)

  indicatorEl.style.opacity = '0'
  disableTransitions(focusRing)

  window.requestAnimationFrame(() => {
    enableTransitions(focusRing, configuration)
    indicatorEl.style.opacity = '1'
    assignTransform(indicatorEl, { scale: '1' })
  })
}
