import { getTranslation } from './transforms'

export type Rect = {
  x: number
  y: number
  /** Position before any transforms are applied. */
  layoutX: number
  layoutY: number
  width: number
  height: number
  radius: string
}

export function getElementRect(element: HTMLElement): Rect {
  const rect = element.getBoundingClientRect()
  const style = getComputedStyle(element)
  const translation = getTranslation(element)
  return {
    x: rect.x,
    y: rect.y,
    layoutX: rect.x - translation.x,
    layoutY: rect.y - translation.y,
    width: rect.width,
    height: rect.height,
    radius: style.borderRadius,
  }
}

export function rectsDiffer(rectA: Rect, rectB: Rect) {
  return (
    rectA.x !== rectB.x ||
    rectA.y !== rectB.y ||
    rectA.width !== rectB.width ||
    rectA.height !== rectB.height ||
    rectA.radius !== rectB.radius
  )
}

/**
 * Gets the part of a position that falls between whole pixels.
 *
 * Browsers lay out elements in 1/64 pixel steps, so rounding to that removes
 * floating point errors.
 */
function getFraction(position: number) {
  const rounded = Math.round(position * 64) / 64
  return rounded - Math.floor(rounded)
}

export function assignRect(
  element: HTMLElement,
  rect: Rect,
  {
    addWindow,
    relativeTo,
    transform,
  }: { addWindow?: boolean; relativeTo?: Rect; transform?: string } = {},
) {
  const scrollX = addWindow ? window.scrollX : 0
  const scrollY = addWindow ? window.scrollY : 0
  const x = rect.x + scrollX - (relativeTo?.x ?? 0)
  const y = rect.y + scrollY - (relativeTo?.y ?? 0)

  // Browsers draw fractions of a pixel differently for layout and transforms.
  // Use each for the same part as the target or a gap can show between them.
  const left = getFraction(rect.layoutX + scrollX - (relativeTo?.layoutX ?? 0))
  const top = getFraction(rect.layoutY + scrollY - (relativeTo?.layoutY ?? 0))
  element.style.left = `${left}px`
  element.style.top = `${top}px`
  element.style.transform = `translate(${x - left}px, ${y - top}px) ${transform || ''}`
  element.style.width = `${rect.width}px`
  element.style.height = `${rect.height}px`
  element.style.borderRadius = rect.radius
}
