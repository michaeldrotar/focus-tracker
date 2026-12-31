import { getStackingParent } from './getStackingParent'
import { FocusRingConfiguration } from '../index'
import {
  applyConfiguration,
  configurationsDiffer,
  inheritBodyStyles,
} from './configurations'
import { disableTransitions, enableTransitions } from './transitions'
import { assignRect, getElementRect, getPageRect, rectsDiffer } from './rects'
import { assignTopLayerParent, getTopLayerParent } from './topLayer'
import { FocusRing } from './FocusRing'

export function updateRing(
  focusRing: FocusRing,
  target: Element,
  configuration: FocusRingConfiguration,
) {
  const { indicatorEl, containerEl } = focusRing
  const { lastConfiguration, lastParentRect, lastTarget, lastTargetRect } =
    focusRing

  const targetRect = getElementRect(target)

  const parent = getStackingParent(target)
  const parentRect =
    parent === document.body
      ? getPageRect(targetRect, containerEl)
      : getElementRect(parent)

  const targetChanged = !lastTarget || lastTarget !== target
  const targetRectChanged =
    !lastTargetRect || rectsDiffer(lastTargetRect, targetRect)
  // const parentChanged = !lastParent || lastParent !== parent
  const parentRectChanged =
    !lastParentRect || rectsDiffer(lastParentRect, parentRect)
  // Such as when the page scrolls behind a target that stays in place.
  const parentMoved =
    lastParentRect?.x !== parentRect.x || lastParentRect.y !== parentRect.y
  const configurationChanged =
    !lastConfiguration || configurationsDiffer(lastConfiguration, configuration)

  const topLayerParent = getTopLayerParent(target)
  if (topLayerParent !== focusRing.lastTopLayerParent) {
    assignTopLayerParent(focusRing, topLayerParent)
  }

  if (parentRectChanged) {
    assignRect(containerEl, parentRect, { addWindow: true })
  }

  if (targetChanged) {
    enableTransitions(focusRing, configuration)
    assignRect(indicatorEl, targetRect, { relativeTo: parentRect })
  } else if (targetRectChanged || parentMoved) {
    disableTransitions(focusRing)
    assignRect(indicatorEl, targetRect, { relativeTo: parentRect })
  }

  inheritBodyStyles(containerEl, configuration)
  if (configurationChanged) {
    enableTransitions(focusRing, configuration)
    applyConfiguration(indicatorEl, configuration)
  }

  focusRing.lastTopLayerParent = topLayerParent
  focusRing.lastParentRect = parentRect
  // lastParent = parent
  focusRing.lastTargetRect = targetRect
  focusRing.lastTarget = target
  focusRing.lastConfiguration = configuration
}
