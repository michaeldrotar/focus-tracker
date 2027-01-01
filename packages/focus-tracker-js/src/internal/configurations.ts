import { baseConfiguration } from './baseConfiguration'
import { FocusRingConfiguration } from './FocusRingConfiguration'

function toUnit(value: string | number, defaultUnit: string): string {
  return typeof value === 'string' ? value : `${value}${defaultUnit}`
}

function hasContrast({ contrastColor }: FocusRingConfiguration): boolean {
  return !!contrastColor && contrastColor !== 'transparent'
}

/**
 * Gets the color to draw with. Firefox has no name for its own focus color, so
 * the default there is the accent color, which its focus style also uses.
 */
function getColor({ color }: FocusRingConfiguration): string {
  return color === baseConfiguration.color &&
    'CSS' in window &&
    !CSS.supports('outline-color', color)
    ? 'var(--focus-ring-default-color, AccentColor)'
    : color
}

function getOutline(configuration: FocusRingConfiguration): string {
  const thickness = toUnit(configuration.thickness, 'px')
  // Browsers draw their own ring in any size, so the second color can't follow it.
  const isBrowserRing =
    configuration.color === baseConfiguration.color &&
    thickness === '1px' &&
    !hasContrast(configuration)
  return `${thickness} ${isBrowserRing ? 'auto' : 'solid'} ${getColor(configuration)}`
}

export function configurationsDiffer(
  configA: FocusRingConfiguration,
  configB: FocusRingConfiguration,
) {
  return (
    configA.boxShadow !== configB.boxShadow ||
    configA.color !== configB.color ||
    configA.contrastColor !== configB.contrastColor ||
    configA.offset !== configB.offset ||
    configA.ringClass !== configB.ringClass ||
    configA.target !== configB.target ||
    configA.thickness !== configB.thickness
  )
}

/**
 * Copies styles from the body that a configuration may use, such as variables
 * and `currentColor`, since the container isn't in the body to inherit them.
 */
export function inheritBodyStyles(
  containerEl: HTMLElement,
  {
    boxShadow,
    color,
    contrastColor,
    offset,
    thickness,
  }: FocusRingConfiguration,
) {
  const { style } = containerEl
  const bodyStyle = getComputedStyle(document.body)
  const variables =
    [boxShadow, color, contrastColor, offset, thickness]
      .join(' ')
      .match(/--[\w-]+/g) ?? []
  for (const name of ['color', 'color-scheme', 'font-size', ...variables]) {
    const value = bodyStyle.getPropertyValue(name)
    if (style.getPropertyValue(name) !== value) style.setProperty(name, value)
  }
}

/** Draws the second color around the outside of the focus ring. */
function applyContrast(
  element: HTMLElement,
  configuration: FocusRingConfiguration,
) {
  if (!hasContrast(configuration)) {
    element.style.outline = '0px solid transparent'
    return
  }
  // Lengths in `calc()` need a unit, even zero.
  const [thickness, offset] = [
    configuration.thickness,
    configuration.offset,
  ].map((value) => toUnit(value === '0' ? 0 : value, 'px'))
  // Reaches under the first color, since browsers round sizes to whole pixels
  // and a gap can show between them.
  const overlap = `min(1px, ${thickness})`
  element.style.outline = `calc(${thickness} + ${overlap}) solid ${configuration.contrastColor}`
  element.style.outlineOffset = `calc(${offset} + ${thickness} - ${overlap})`
}

export function applyConfiguration(
  element: HTMLElement,
  configuration: FocusRingConfiguration,
) {
  element.className = configuration.ringClass
  element.style.boxShadow = configuration.boxShadow
  element.style.color = getColor(configuration)
  element.style.outline = getOutline(configuration)
  element.style.outlineOffset = toUnit(configuration.offset, 'px')
  applyContrast(element.firstElementChild as HTMLElement, configuration)
}
