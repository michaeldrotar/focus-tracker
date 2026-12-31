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
