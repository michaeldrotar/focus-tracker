export type Transform = { x?: string; y?: string; scale?: string }

export function getTransform(element: HTMLElement): Transform {
  const style = getComputedStyle(element)
  const transformStrings = style.transform.match(/\w+\([^\)]+\)/g)
  if (!transformStrings) return {}
  return transformStrings.reduce((transform, value) => {
    const [key, ...values] = value.split(/\(|,|\)/)
    if (key === 'matrix') {
      // only need scale and translate
      transform.scale = values[0]
      transform.x = values[4]?.trim() + 'px'
      transform.y = values[5]?.trim() + 'px'
    } else if (key === 'translate') {
      transform.x = values[0]
      transform.y = values[1]
    } else if (key === 'scale') {
      transform.scale = values[0]
    }
    return transform
  }, {} as Transform)
}

function toPixels(value: string | undefined, size: number) {
  const number = parseFloat(value ?? '') || 0
  return value?.endsWith('%') ? (number / 100) * size : number
}

/**
 * Gets how far `transform` and `translate` on an element and its parents have
 * moved it.
 */
export function getTranslation(element: HTMLElement) {
  const translation = { x: 0, y: 0 }
  let current: HTMLElement | null = element
  while (current) {
    const { x, y } = getTransform(current)
    if (x) translation.x += parseFloat(x)
    if (y) translation.y += parseFloat(y)

    const { translate } = getComputedStyle(current)
    if (translate && translate !== 'none') {
      const [translateX, translateY] = translate.split(' ')
      const { width, height } = current.getBoundingClientRect()
      translation.x += toPixels(translateX, width)
      translation.y += toPixels(translateY, height)
    }
    current = current.parentElement
  }
  return translation
}

export function setTransform(element: HTMLElement, transform: Transform) {
  const transforms = []
  if (transform.x || transform.y) {
    transforms.push(`translate(${transform.x ?? 0}, ${transform.y ?? 0})`)
  }
  if (transform.scale) {
    transforms.push(`scale(${transform.scale})`)
  }
  element.style.transform = transforms.join(' ')
}

export function assignTransform(element: HTMLElement, transform: Transform) {
  const currentTransform = getTransform(element)
  setTransform(element, { ...currentTransform, ...transform })
}
