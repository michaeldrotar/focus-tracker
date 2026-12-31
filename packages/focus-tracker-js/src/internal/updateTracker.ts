import { getStackingParent } from './getStackingParent'
import { FocusTrackerConfiguration } from '../index'
import {
  applyConfiguration,
  configurationsDiffer,
  inheritBodyStyles,
} from './configurations'
import { disableTransitions, enableTransitions } from './transitions'
import { assignRect, getElementRect, getPageRect, rectsDiffer } from './rects'
import { assignTopLayerParent, getTopLayerParent } from './topLayer'
import { FocusTracker } from './FocusTracker'

export function updateTracker(
  focusTracker: FocusTracker,
  target: Element,
  configuration: FocusTrackerConfiguration,
) {
  const { indicatorEl, containerEl } = focusTracker
  const { lastConfiguration, lastParentRect, lastTarget, lastTargetRect } =
    focusTracker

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
  if (topLayerParent !== focusTracker.lastTopLayerParent) {
    assignTopLayerParent(focusTracker, topLayerParent)
  }

  if (parentRectChanged) {
    assignRect(containerEl, parentRect, { addWindow: true })
  }

  if (targetChanged) {
    enableTransitions(focusTracker, configuration)
    assignRect(indicatorEl, targetRect, { relativeTo: parentRect })
  } else if (targetRectChanged || parentMoved) {
    disableTransitions(focusTracker)
    assignRect(indicatorEl, targetRect, { relativeTo: parentRect })
  }

  inheritBodyStyles(containerEl, configuration)
  if (configurationChanged) {
    enableTransitions(focusTracker, configuration)
    applyConfiguration(indicatorEl, configuration)
  }

  focusTracker.lastTopLayerParent = topLayerParent
  focusTracker.lastParentRect = parentRect
  // lastParent = parent
  focusTracker.lastTargetRect = targetRect
  focusTracker.lastTarget = target
  focusTracker.lastConfiguration = configuration
}
