import type { FocusTrackerConfiguration } from '@michaeldrotar/focus-tracker-js/FocusTrackerConfiguration'
import { registerFocusTrackerConfiguration } from '@michaeldrotar/focus-tracker-js/registerFocusTrackerConfiguration'
import { unregisterFocusTrackerConfiguration } from '@michaeldrotar/focus-tracker-js/unregisterFocusTrackerConfiguration'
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

export type FocusTrackerRegistrationProps =
  Partial<FocusTrackerConfiguration> & {
    children: ReactElement & { ref?: Ref<HTMLElement> }
    refProperty?: string
  }

export function FocusTrackerRegistration(
  props: FocusTrackerRegistrationProps,
): ReactElement {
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

  useEffect(() => {
    if (!ref.current) return
    const element = ref.current
    registerFocusTrackerConfiguration(element, {
      boxShadow: props.boxShadow,
      color: props.color,
      motion: props.motion,
      offset: props.offset,
      target: props.target,
      thickness: props.thickness,
    })
    return () => {
      unregisterFocusTrackerConfiguration(element)
    }
  }, [
    ref,
    props.boxShadow,
    props.color,
    props.motion,
    props.offset,
    props.target,
    props.thickness,
  ])

  return clone
}
