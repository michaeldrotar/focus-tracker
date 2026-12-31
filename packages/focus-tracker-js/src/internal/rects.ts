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

export function getElementRect(element: Element): Rect {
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

/**
 * Gets how far the page scrolls without the focus tracker, which can otherwise
 * hold the page open after its content shrinks.
 *
 * Only changes the container to measure if it extends past the filled area.
 */
function getPageSize(
  containerEl: HTMLElement,
  filled: { left: number; right: number; bottom: number },
) {
  const page = document.scrollingElement ?? document.documentElement
  let { scrollWidth, scrollHeight } = page
  const { left, right, bottom } = containerEl.getBoundingClientRect()
  const extendsPastFilled =
    left < filled.left - 1 ||
    right > filled.right + 1 ||
    bottom > filled.bottom + 1
  const reachesSide =
    scrollWidth > page.clientWidth &&
    Math.max(right + window.scrollX, page.clientWidth - left - window.scrollX) >
      scrollWidth - 1
  const reachesBottom =
    scrollHeight > page.clientHeight &&
    bottom + window.scrollY > scrollHeight - 1
  if (extendsPastFilled && (reachesSide || reachesBottom)) {
    // Fixed elements don't count towards the size.
    containerEl.style.position = 'fixed'
    ;({ scrollWidth, scrollHeight } = page)
    containerEl.style.position = 'absolute'
  }
  return { scrollWidth, scrollHeight }
}

/**
 * Gets the area of the page that the focus tracker may draw in.
 *
 * Content can extend past the body, such as when the body is as tall as the
 * window. This leaves room around the target to enter and leave at twice its
 * size, but stays within the page so that it doesn't add scrollbars.
 */
export function getPageRect(target: Rect, containerEl: HTMLElement): Rect {
  const { clientWidth, clientHeight } =
    document.scrollingElement ?? document.documentElement
  // A fixed body doesn't scroll, such as when a modal locks the page in place.
  const isBodyFixed = getComputedStyle(document.body).position === 'fixed'
  const body = document.body.getBoundingClientRect()
  const pageX = -window.scrollX
  const pageY = -window.scrollY
  let left = pageX
  let right = pageX + clientWidth
  let bottom = pageY + clientHeight
  if (!isBodyFixed) {
    right = Math.max(right, body.right)
    bottom = Math.max(bottom, body.bottom)
  }

  const targetLeft = target.x - target.width
  const targetRight = target.x + target.width * 2
  const targetBottom = target.y + target.height * 2
  if (targetLeft < left || targetRight > right || targetBottom > bottom) {
    const { scrollWidth, scrollHeight } = getPageSize(containerEl, {
      left,
      right,
      bottom,
    })
    // Pages written right to left scroll past the left edge instead.
    const pageLeft = pageX + clientWidth - scrollWidth
    left = Math.min(left, Math.max(targetLeft, pageLeft))
    right = Math.max(right, Math.min(targetRight, pageX + scrollWidth))
    bottom = Math.max(bottom, Math.min(targetBottom, pageY + scrollHeight))
  }

  return {
    x: left,
    y: pageY,
    layoutX: left,
    layoutY: pageY,
    width: right - left,
    height: bottom - pageY,
    radius: '0px',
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
