import type { FocusRingConfiguration } from 'proper-focus'

/** The settings a visitor changed in the generator. */
export type Look = Partial<
  Pick<
    FocusRingConfiguration,
    'color' | 'contrastColor' | 'thickness' | 'offset' | 'boxShadow'
  >
>

const quote = (value: string) =>
  `'${value.replaceAll('\\', '\\\\').replaceAll("'", "\\'")}'`

export function getJavaScript(look: Look) {
  const lines = Object.entries(look).map(
    ([name, value]) =>
      `  ${name}: ${typeof value === 'string' ? quote(value) : value},\n`,
  )
  const configuration = lines.length ? `, {\n${lines.join('')}}` : ''
  return `import { registerFocusRingArea } from 'proper-focus/registerFocusRingArea'
import { startUserFocusRing } from 'proper-focus/startUserFocusRing'

registerFocusRingArea(document.body${configuration})
startUserFocusRing()`
}

export function getReact(look: Look) {
  const props = Object.entries(look).map(([name, value]) => {
    if (typeof value === 'number') return `\n        ${name}={${value}}`
    const isPlain = !/["\\&]/.test(value)
    return `\n        ${name}=${isPlain ? `"${value}"` : `{${quote(value)}}`}`
  })
  const attributes = props.length ? `${props.join('')}\n      ` : ''
  return `import { FocusRingArea } from 'react-proper-focus/FocusRingArea'
import { UserFocusRing } from 'react-proper-focus/UserFocusRing'

function App() {
  return (
    <>
      <FocusRingArea${attributes}>
        <body>{/* ... */}</body>
      </FocusRingArea>
      <UserFocusRing />
    </>
  )
}`
}

export function getVue(look: Look) {
  const props = Object.entries(look).map(([name, value]) => {
    const attribute = name.replace(
      /[A-Z]/g,
      (letter) => `-${letter.toLowerCase()}`,
    )
    if (typeof value === 'number') return `\n    :${attribute}="${value}"`
    const text = value.replaceAll('&', '&amp;').replaceAll('"', '&quot;')
    return `\n    ${attribute}="${text}"`
  })
  const attributes = props.length ? `${props.join('')}\n  ` : ''
  return `<script setup>
import { FocusRingArea } from 'vue-proper-focus/FocusRingArea'
import { UserFocusRing } from 'vue-proper-focus/UserFocusRing'
</script>

<template>
  <FocusRingArea${attributes}>
    <div><!-- ... --></div>
  </FocusRingArea>
  <UserFocusRing />
</template>`
}
