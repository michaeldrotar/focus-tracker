import type { FocusRingConfiguration } from 'proper-focus/FocusRingConfiguration'
import { registerFocusRingArea } from 'proper-focus/registerFocusRingArea'
import { unregisterFocusRingArea } from 'proper-focus/unregisterFocusRingArea'
import type { DefineComponent, PropType } from 'vue'
import {
  createCommentVNode,
  defineComponent,
  getCurrentInstance,
  onBeforeUnmount,
  onMounted,
  onUpdated,
  shallowRef,
  Text,
  warn,
  watchEffect,
} from 'vue'
import { flatten, getNodes } from './internal/content'

export type FocusRingAreaProps = Partial<FocusRingConfiguration>

// Every setting needs a line here, or this doesn't compile.
const settings: {
  [Name in keyof FocusRingConfiguration]: PropType<FocusRingConfiguration[Name]>
} = {
  boxShadow: String,
  color: String,
  contrastColor: String,
  motion: String as PropType<FocusRingConfiguration['motion']>,
  offset: [String, Number],
  ringClass: String,
  target: [String, Object] as PropType<FocusRingConfiguration['target']>,
  thickness: [String, Number],
}

const PROBLEM =
  'FocusRingArea needs one child with one outermost element. Wrap several elements in one, and put it inside a <Teleport>, not around it.'

/**
 * Shows the focus ring on its child and everything inside it, and sets how it looks there.
 *
 * Wrap your app's outermost element to cover everything in it. Areas inside other areas keep the outer look and change only what you set.
 */
export const FocusRingArea: DefineComponent<FocusRingAreaProps> =
  defineComponent({
    name: 'FocusRingArea',
    props: settings,
    setup(props, { slots }) {
      const instance = getCurrentInstance()
      const element = shallowRef<HTMLElement>()
      let observer: MutationObserver | undefined

      function findElement(): void {
        const root = instance?.subTree
        if (!root) return
        const nodes = getNodes(root)
        const isUsable = nodes.every((node) => node instanceof Element)
        if (nodes.length > 1 || !isUsable) {
          warn(PROBLEM)
          element.value = undefined
        } else {
          element.value = nodes[0] as HTMLElement | undefined
        }

        // A component can replace its element later without an update here.
        observer?.disconnect()
        const parent = (root.el as Node | null)?.parentNode
        if (typeof root.type !== 'string' && parent) {
          observer ??= new MutationObserver(findElement)
          observer.observe(parent, { childList: true })
        }
      }

      onMounted(findElement)
      onUpdated(findElement)
      onBeforeUnmount(() => observer?.disconnect())

      watchEffect((onCleanup) => {
        const area = element.value
        if (!area) return
        registerFocusRingArea(area, { ...props })
        onCleanup(() => {
          unregisterFocusRingArea(area)
        })
      })

      return () => {
        const [child, ...others] = flatten(slots.default?.())
        if (!slots.default || others.length || child?.type === Text)
          throw new Error(PROBLEM)
        return child ?? createCommentVNode()
      }
    },
  })
