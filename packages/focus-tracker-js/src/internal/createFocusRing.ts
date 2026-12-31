import { OtherFocusRing } from './FocusRing'
import { FocusRingConfiguration } from './FocusRingConfiguration'
import { FocusRingRegistry } from './FocusRingRegistry'
import { createFocusRingIndicator } from './createFocusRingIndicator'
import { addRing } from './addRing'
import { getElementConfiguration } from './getElementConfiguration'
import { removeRing } from './removeRing'
import { updateRing } from './updateRing'
import { baseConfiguration } from './baseConfiguration'
import { Engine } from './Engine'

export function createFocusRing(
  initialConfiguration?: Partial<FocusRingConfiguration>,
): OtherFocusRing {
  let focusedElement: HTMLElement | undefined
  let internalTarget: Element | undefined

  const { containerEl, indicatorEl } = createFocusRingIndicator()

  const focusRing: OtherFocusRing = {
    containerEl,
    indicatorEl,
    configuration: {},

    configure(configuration: Partial<FocusRingConfiguration>) {
      focusRing.configuration = {
        ...focusRing.configuration,
        ...configuration,
      }
    },
    blur() {
      focusedElement = undefined
    },
    focus(element) {
      focusedElement = element
    },
    update() {
      if (!focusedElement) {
        if (internalTarget) {
          removeRing(focusRing)
          internalTarget = undefined
        }
      } else {
        const response = getElementConfiguration(focusedElement) || {
          configuration: baseConfiguration,
          target: focusedElement,
        }
        const { target } = response
        const configuration = {
          ...response.configuration,
          ...focusRing.configuration,
        }
        if (!internalTarget) {
          addRing(focusRing, target, configuration)
          internalTarget = target
        } else {
          updateRing(focusRing, target, configuration)
          if (internalTarget !== target) {
            internalTarget = target
          }
        }
      }
    },
    destroy() {
      containerEl.remove()
      FocusRingRegistry.remove(focusRing)
      if (!Engine.isNeeded()) {
        Engine.stop()
      }
    },
  }

  if (initialConfiguration) {
    focusRing.configure(initialConfiguration)
  }

  FocusRingRegistry.add(focusRing)
  Engine.start()

  return focusRing
}
