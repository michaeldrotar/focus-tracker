import { FocusTrackerConfiguration } from './FocusTrackerConfiguration'

function toUnit(value: string | number, defaultUnit: string): string {
  return typeof value === 'string' ? value : `${value}${defaultUnit}`
}

function getOutline(configuration: FocusTrackerConfiguration): string {
  const thickness = toUnit(configuration.thickness, 'px')
  const outline = `${thickness} solid ${configuration.color}`
  if (outline === '1px solid -webkit-focus-ring-color') {
    return '1px auto -webkit-focus-ring-color'
  }
  return outline
}

export function configurationsDiffer(
  configA: FocusTrackerConfiguration,
  configB: FocusTrackerConfiguration,
) {
  return (
    configA.boxShadow !== configB.boxShadow ||
    configA.color !== configB.color ||
    configA.offset !== configB.offset ||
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
  { boxShadow, color, offset, thickness }: FocusTrackerConfiguration,
) {
  const { style } = containerEl
  const bodyStyle = getComputedStyle(document.body)
  const variables =
    [boxShadow, color, offset, thickness].join(' ').match(/--[\w-]+/g) ?? []
  for (const name of ['color', 'color-scheme', 'font-size', ...variables]) {
    const value = bodyStyle.getPropertyValue(name)
    if (style.getPropertyValue(name) !== value) style.setProperty(name, value)
  }
}

export function applyConfiguration(
  element: HTMLElement,
  configuration: FocusTrackerConfiguration,
) {
  element.style.boxShadow = configuration.boxShadow
  element.style.color = configuration.color
  element.style.outline = getOutline(configuration)
  element.style.outlineOffset = toUnit(configuration.offset, 'px')
}
