import { OtherFocusRing } from './FocusRing'
import { FocusRingConfiguration } from './FocusRingConfiguration'
import { FocusRingRegistry } from './FocusRingRegistry'
import { createFocusRingIndicator } from './createFocusRingIndicator'
import { createAreaRing } from './createAreaRing'
import { getElementConfiguration } from './getElementConfiguration'
import { placeRing } from './placeRing'
import { baseConfiguration } from './baseConfiguration'
import { Engine } from './Engine'

export function createFocusRing(
  initialConfiguration?: Partial<FocusRingConfiguration>,
): OtherFocusRing {
  let focusedElement: HTMLElement | undefined

  const areaRing = createAreaRing(
    () => focusedElement,
    () => focusRing.configuration,
  )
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
      areaRing.update()
      if (!focusedElement) {
        placeRing(focusRing)
        return
      }
      const { target, configuration } = getElementConfiguration(
        focusedElement,
      ) ?? { target: focusedElement, configuration: baseConfiguration }
      placeRing(focusRing, {
        target,
        configuration: { ...configuration, ...focusRing.configuration },
      })
    },
    destroy() {
      areaRing.destroy()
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
