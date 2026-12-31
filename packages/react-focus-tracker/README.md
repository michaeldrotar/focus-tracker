# Proper Focus for React

[![NPM Version](https://img.shields.io/npm/v/react-proper-focus.svg?style=flat)](https://www.npmjs.com/package/react-proper-focus)
[![NPM License](https://img.shields.io/npm/l/react-proper-focus.svg?style=flat)](https://github.com/michaeldrotar/proper-focus/blob/main/LICENSE)
[![NPM Downloads](https://img.shields.io/npm/dt/react-proper-focus.svg?style=flat)](https://www.npmjs.com/package/react-proper-focus)

Proper Focus as components for React 18 and 19, with TypeScript types included.

Smooth, accessible focus for your whole site. We handle how it works. You choose how it looks.

See it move at [properfocus.michaeldrotar.com](https://properfocus.michaeldrotar.com).

[![Watch the video: the focus ring is on Edit, in a photo's menu](https://properfocus.michaeldrotar.com/media/proper-focus-still.jpg)](https://properfocus.michaeldrotar.com)

## Installation

Install with any package manager.
The focus ring is a visual element that runs in your application so should usually be a production dependency.

```sh
npm install react-proper-focus
pnpm add react-proper-focus
bun add react-proper-focus
```

## Access

Import into your code

```ts
import { FocusRingArea } from 'react-proper-focus/FocusRingArea'
import { UserFocusRing } from 'react-proper-focus/UserFocusRing'
```

## Next.js App Router

Render the `<body>` in a client component of your own, then use that in your layout. Your pages can still be server components.

```tsx
// app/Body.tsx
'use client'

import type { ReactNode } from 'react'
import { FocusRingArea } from 'react-proper-focus/FocusRingArea'
import { UserFocusRing } from 'react-proper-focus/UserFocusRing'

export function Body({ children }: { children: ReactNode }) {
  return (
    <>
      <FocusRingArea color="#0ea5e9" thickness={3}>
        <body>{children}</body>
      </FocusRingArea>
      <UserFocusRing />
    </>
  )
}
```

```tsx
// app/layout.tsx
import type { ReactNode } from 'react'
import { Body } from './Body'

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <Body>{children}</Body>
    </html>
  )
}
```

## Usage

### FocusRingConfiguration

The configuration object allows customization of how your focus ring looks. The options are limited to allow branding while focusing on the importance of following established best practices for a recognizable focus indication.

| Property      | Type                                | Description                                                                                                                                                                                                                                                         |
| ------------- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| boxShadow     | `string`                            | Provides access to the `box-shadow` css property so multiple inner and outer shadows can simply be defined. Use `currentColor` to refer to the `configuration.color` property for better re-use.                                                                    |
| color         | `string`                            | Sets the main color of the focus ring. By default, uses the browser's default focus styles. Any valid css value may be used, including helpers like `color-mix()`.                                                                                                  |
| contrastColor | `string`                            | Adds a second color around the outside of the focus ring, as thick as the first, so that one of the two stands out on any background. Any valid css color may be used. By default, there's only one color.                                                          |
| motion        | `'auto' \| 'always' \| 'never'`     | Sets when the focus ring slides and scales. By default, `'auto'` moves unless the user's device is set to reduce motion, where it appears on each element straight away. Use `'always'` to move regardless, or `'never'` to turn motion off for everyone.           |
| offset        | `string \| number`                  | Sets an offset distance. By default, the offset is `0` so that the ring tightly wraps the edges of the target element. A negative offset will move the ring inside the bounds of the element. A string may be used to include css units like `"0.1rem"` or `"3px"`. |
| target        | `'self' \| 'target' \| HTMLElement` | Sets where the focus ring's indicator will be positioned. By default, uses `'target'` as the target of the focus event. May use `'self'` for nested configurations so children show focus on itself, or may pass any other element.                                 |
| thickness     | `string \| number`                  | Sets how thick the focus ring's outline should be. By default, uses the browser's default thickness. A string may be used to include css units like `"0.1rem"` or `"3px"`.                                                                                          |

### FocusRingArea(configuration: FocusRingConfiguration)

For most users, wrap this component around the `<body>` and use the `configuration` to customize how your focus ring should look.

```tsx
return (
  <>
    <FocusRingArea color="#0ea5e9" thickness={3}>
      <body>...</body>
    </FocusRingArea>
    <UserFocusRing />
  </>
)
```

Check advanced use cases for more.

## Advanced Use Cases

The registration method allows for more advanced use cases to support sparse registrations and nested registrations. Below are some common examples.

### Compound Form Fields

If you have a compound form field like a search box where you want the outline around the input and its label, register the element with an overriding configuration to set its `target`.

```tsx
return (
  <FocusRingArea target="self">
    <div className="rounded-md border">
      <label htmlFor="search-input">Search</label>
      <input id="search-input" />
    </div>
  </FocusRingArea>
)
```

### Handling color contrast with nested configurations

This library comes preconfigured with a configuration that should match the browser's default appearance with the added benefit of the built-in transitions.

Most users will want to put their own branding on it. But if your brand is green and you have some elements with a green background then you'll lose contrast. Nested configurations allow making these changes more intuitive.

```tsx
return (
  <FocusRingArea color="green" offset={1} thickness={3}>
    <body>
      <FocusRingArea color="white">
        <div style={{ backgroundColor: 'green' }}>
          <h1>My Hero</h1>
          <button>Read the docs</button>
        </div>
      </FocusRingArea>
    </body>
  </FocusRingArea>
)
```

Now when focus moves to the hero banner or one of its children, the color will transition from green to white.

### Reduced motion

By default, the focus ring doesn't slide or scale for users whose device is set to [reduce motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion). That one device setting covers every kind of motion, so if your site has its own motion setting, pass the user's choice as `motion`.

```tsx
return (
  <FocusRingArea motion={userWantsMotion ? 'always' : 'never'}>
    <body>...</body>
  </FocusRingArea>
)
```
