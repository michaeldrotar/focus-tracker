import { FocusRingConfiguration } from './FocusRingConfiguration'
import { Rect } from './rects'

export type FocusRing = {
  update: () => void
  destroy: () => void
  indicatorEl: HTMLElement
  containerEl: HTMLElement
  isShown?: boolean

  lastTarget?: Element | undefined
  // lastParent: HTMLElement | undefined
  lastTopLayerParent?: Element | null | undefined
  lastTargetRect?: Rect | undefined
  lastParentRect?: Rect | undefined
  lastConfiguration?: FocusRingConfiguration | undefined
}

export type UserFocusRing = FocusRing & {}

export type OtherFocusRing = FocusRing & {
  configure: (configuration: Partial<FocusRingConfiguration>) => void
  focus: (element: HTMLElement) => void
  blur: () => void

  configuration: Partial<FocusRingConfiguration>
}
