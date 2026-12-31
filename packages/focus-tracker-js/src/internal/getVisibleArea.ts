import { getPageRect, Rect } from './rects'
import { getRenderedParent } from './topLayer'
import { getTranslation } from './transforms'

const corners = [
  { name: 'borderTopLeftRadius', x: 'left', y: 'top' },
  { name: 'borderTopRightRadius', x: 'right', y: 'top' },
  { name: 'borderBottomRightRadius', x: 'right', y: 'bottom' },
  { name: 'borderBottomLeftRadius', x: 'left', y: 'bottom' },
] as const

/**
 * Whether an element contains the fixed elements inside it, which would
 * otherwise only move with the window.
 */
function containsFixedElements(style: CSSStyleDeclaration) {
  const isSet = (value: string | undefined) => !!value && value !== 'none'
  return (
    // These don't apply to inline elements.
    style.display !== 'inline' &&
    (isSet(style.transform) ||
      isSet(style.translate) ||
      isSet(style.rotate) ||
      isSet(style.scale) ||
      isSet(style.perspective) ||
      isSet(style.filter) ||
      isSet(style.backdropFilter) ||
      /transform|translate|rotate|scale|perspective|filter/.test(
        style.willChange,
      ) ||
      /paint|layout|strict|content/.test(style.contain) ||
      style.contentVisibility === 'auto')
  )
}

/** Whether an element contains a child that has the given position. */
function containsPosition(style: CSSStyleDeclaration, position: string) {
  if (position === 'fixed') return containsFixedElements(style)
  if (position === 'absolute') {
    return style.position !== 'static' || containsFixedElements(style)
  }
  return true
}

/** Whether people can scroll an element that has this overflow and size. */
function canScroll(overflow: string, contentSize: number, size: number) {
  // Sizes are rounded, so they can be a pixel apart when everything fits.
  return /auto|scroll/.test(overflow) && contentSize > size + 1
}

/**
 * Gets the edges where an element cuts off the target, if it does.
 *
 * Elements that don't scroll, such as most dialogs or a box that crops a
 * picture, only do if the target sticks out. Otherwise the focus ring would be
 * missing on a target that touches their edge.
 */
function getCutOff(element: Element, style: CSSStyleDeclaration, target: Rect) {
  const { overflowX, overflowY } = style
  const cutsX = overflowX !== 'visible'
  const cutsY = overflowY !== 'visible'
  if (!cutsX && !cutsY) return
  // Overflow doesn't apply to inline elements, except for SVG images.
  if (style.display === 'inline' && element.localName !== 'svg') return

  const rect = element.getBoundingClientRect()
  const cutsTarget =
    canScroll(overflowX, element.scrollWidth, element.clientWidth) ||
    canScroll(overflowY, element.scrollHeight, element.clientHeight) ||
    (cutsX &&
      (target.x < rect.left - 1 || target.x + target.width > rect.right + 1)) ||
    (cutsY &&
      (target.y < rect.top - 1 || target.y + target.height > rect.bottom + 1))
  if (!cutsTarget) return

  return {
    element,
    style,
    left: cutsX ? rect.left : -Infinity,
    right: cutsX ? rect.right : Infinity,
    top: cutsY ? rect.top : -Infinity,
    bottom: cutsY ? rect.bottom : Infinity,
  }
}

type CutOff = NonNullable<ReturnType<typeof getCutOff>>

/** Gets every scroll area, or similar element, that cuts off the target. */
function getCutOffs(
  target: Element,
  targetRect: Rect,
  topLayerParent: Element | null,
) {
  const cutOffs: CutOff[] = []
  let { position } = getComputedStyle(target)
  let current: Element | null = target
  // Nothing outside of a top layer element cuts it off.
  while (current && current !== topLayerParent) {
    current = getRenderedParent(current)
    if (
      !current ||
      current === document.body ||
      current === document.documentElement
    ) {
      break
    }
    const style = getComputedStyle(current)
    if (style.display === 'contents' || !containsPosition(style, position)) {
      continue
    }
    const cutOff = getCutOff(current, style, targetRect)
    if (cutOff) cutOffs.push(cutOff)
    position = style.position
  }
  return cutOffs
}

/**
 * Gets the area that the focus ring may draw in, which is where the page and
 * all the scroll areas that the target is in overlap.
 */
export function getVisibleArea(
  target: Element,
  targetRect: Rect,
  containerEl: HTMLElement,
  topLayerParent: Element | null,
): Rect {
  const page = getPageRect(targetRect, containerEl)
  const cutOffs = getCutOffs(target, targetRect, topLayerParent)
  if (!cutOffs.length) return page

  const area = {
    left: page.x,
    right: page.x + page.width,
    top: page.y,
    bottom: page.y + page.height,
  }
  let leftElement: Element | undefined
  let topElement: Element | undefined
  for (const { element, left, right, top, bottom } of cutOffs) {
    if (left > area.left) {
      area.left = left
      leftElement = element
    }
    if (top > area.top) {
      area.top = top
      topElement = element
    }
    area.right = Math.min(area.right, right)
    area.bottom = Math.min(area.bottom, bottom)
  }

  // Keeps the round corners that are still in view.
  const radii = corners.map(({ name, x, y }) => {
    const cutOff = cutOffs.find(
      (cutOff) => cutOff[x] === area[x] && cutOff[y] === area[y],
    )
    const [horizontal = '0px', vertical = horizontal] =
      cutOff?.style[name].split(' ') ?? []
    return { horizontal, vertical }
  })

  // The areas may not overlap at all, such as when one is scrolled out of view.
  const x = Math.min(area.left, area.right)
  const y = Math.min(area.top, area.bottom)
  return {
    x,
    y,
    layoutX: x - (leftElement ? getTranslation(leftElement).x : 0),
    layoutY: y - (topElement ? getTranslation(topElement).y : 0),
    width: area.right - x,
    height: area.bottom - y,
    radius: `${radii.map((r) => r.horizontal).join(' ')} / ${radii.map((r) => r.vertical).join(' ')}`,
  }
}
