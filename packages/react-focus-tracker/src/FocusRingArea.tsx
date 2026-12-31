import type { FocusRingConfiguration } from 'proper-focus/FocusRingConfiguration'
import { registerFocusRingArea } from 'proper-focus/registerFocusRingArea'
import { unregisterFocusRingArea } from 'proper-focus/unregisterFocusRingArea'
import type { ReactElement, Ref } from 'react'
import {
  Children,
  cloneElement,
  useEffect,
  useImperativeHandle,
  useRef,
  version,
} from 'react'

// React 19 made ref a regular prop. Each version warns if it's read the other way.
const isRefProp = parseInt(version) >= 19

export type FocusRingAreaProps = Partial<FocusRingConfiguration> & {
  children: ReactElement & { ref?: Ref<HTMLElement> }
  /**
   * Sets which prop of the child receives the ref. Use it when the child is a component that takes its ref through another prop.
   */
  refProperty?: string
}

/**
 * Shows the focus ring on its child and everything inside it, and sets how it looks there.
 *
 * Wrap the `<body>` or your app's outermost element to cover the whole page. Areas inside other areas keep the outer look and change only what you set.
 */
export function FocusRingArea(props: FocusRingAreaProps): ReactElement {
  const ref = useRef<HTMLElement>(null)
  const child = Children.only(props.children)
  const refProperty = props.refProperty || 'ref'
  const clone = cloneElement(child, { [refProperty]: ref })

  const childRef =
    refProperty === 'ref' && !isRefProp
      ? child.ref
      : (child.props as Record<string, Ref<HTMLElement>>)[refProperty]
  // eslint-disable-next-line @typescript-eslint/no-non-null-assertion -- it works
  useImperativeHandle(childRef, () => ref.current!, [])

  // An object in JSX is new on every render, so this only changes with its values.
  const areaRing = JSON.stringify(props.areaRing)

  useEffect(() => {
    if (!ref.current) return
    const element = ref.current
    registerFocusRingArea(element, {
      areaRing: areaRing
        ? (JSON.parse(areaRing) as FocusRingConfiguration['areaRing'])
        : undefined,
      boxShadow: props.boxShadow,
      color: props.color,
      motion: props.motion,
      offset: props.offset,
      ringClass: props.ringClass,
      target: props.target,
      thickness: props.thickness,
    })
    return () => {
      unregisterFocusRingArea(element)
    }
  }, [
    ref,
    areaRing,
    props.boxShadow,
    props.color,
    props.motion,
    props.offset,
    props.ringClass,
    props.target,
    props.thickness,
  ])

  return clone
}
