import type { VNode } from 'vue'
import { Comment, Fragment, isVNode, Text } from 'vue'

/** Gets what's in a slot or fragment, without comments, spaces and empty `v-if`s. */
export function flatten(children: unknown): VNode[] {
  if (Array.isArray(children)) return children.flatMap(flatten)
  if (!isVNode(children)) return []
  if (children.type === Fragment) return flatten(children.children)
  if (children.type === Comment) return []
  if (children.type === Text && !String(children.children).trim()) return []
  return [children]
}

/** Gets what a vnode put on the page, through any components it's made of. */
export function getNodes(vnode: VNode): Node[] {
  const content = vnode.component?.subTree ?? vnode.suspense?.activeBranch
  if (content) return getNodes(content)
  if (vnode.type === Fragment) return flatten(vnode.children).flatMap(getNodes)
  return vnode.el && vnode.type !== Comment ? [vnode.el as Node] : []
}
