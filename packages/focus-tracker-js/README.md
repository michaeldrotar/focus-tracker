# proper-focus

[![NPM Version](https://img.shields.io/npm/v/proper-focus.svg?style=flat)](https://www.npmjs.com/package/proper-focus)
[![NPM License](https://img.shields.io/npm/l/proper-focus.svg?style=flat)](https://github.com/michaeldrotar/proper-focus/blob/main/LICENSE)
[![NPM Downloads](https://img.shields.io/npm/dt/proper-focus.svg?style=flat)](https://www.npmjs.com/package/proper-focus)

Proper Focus for browsers and any framework, with TypeScript types included.

Smooth, accessible focus for your whole site. We handle how it works. You choose how it looks.

See it move at [properfocus.michaeldrotar.com](https://properfocus.michaeldrotar.com).

[![Watch the video: the focus ring is on Edit, in a photo's menu](https://properfocus.michaeldrotar.com/media/proper-focus-still.jpg)](https://properfocus.michaeldrotar.com)

## Installation

Install with any package manager.
The focus ring is a visual element that runs in your application so should usually be a production dependency.

```sh
npm install proper-focus
pnpm add proper-focus
bun add proper-focus
```

## Access

Import into your code

```ts
import { properFocus } from 'proper-focus'
```

or import only the parts you need

```ts
import { registerFocusRingArea } from 'proper-focus/registerFocusRingArea'
import { unregisterFocusRingArea } from 'proper-focus/unregisterFocusRingArea'
import { startUserFocusRing } from 'proper-focus/startUserFocusRing'
import { stopUserFocusRing } from 'proper-focus/stopUserFocusRing'
```

or add the `dist/index.global.js` file to your scripts, just before `</body>`, and access from the `window` object.

```html
<script src="/path/to/node_modules/proper-focus/dist/index.global.js"></script>
<script>
  window.properFocus
</script>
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
| ringClass     | `string`                            | Adds your own CSS class to the focus ring to draw another shape, such as an underline. The class goes on a box that matches the size of the element. Set `thickness` to `0` to show only your own drawing.                                                          |
| target        | `'self' \| 'target' \| HTMLElement` | Sets where the focus ring's indicator will be positioned. By default, uses `'target'` as the target of the focus event. May use `'self'` for nested configurations so children show focus on itself, or may pass any other element.                                 |
| thickness     | `string \| number`                  | Sets how thick the focus ring's outline should be. By default, uses the browser's default thickness. A string may be used to include css units like `"0.1rem"` or `"3px"`.                                                                                          |

### register(element: HTMLElement, configuration: FocusRingConfiguration)

For most users, register the `document.body` element and use the `configuration` to customize how your focus ring should look.

```ts
properFocus.register(document.body, {
  color: '#0ea5e9',
  thickness: 3,
})
properFocus.start()
```

Check advanced use cases for more.

### start()

Shows the focus ring on registered elements as the user moves focus with their keyboard. Until it's called, the browser's default focus is used.

### stop()

Returns to the browser's default focus.

### unregister(element: HTMLElement)

Elements may be unregistered to return to using default focus.

If an element is removed from the DOM, it should be unregistered to clean up the event handlers and memory usage.

## Advanced Use Cases

The registration method allows for more advanced use cases to support sparse registrations and nested registrations. Below are some common examples.

### Compound Form Fields

If you have a compound form field like a search box where you want the outline around the input and its label, register the element with an overriding configuration to set its `target`.

```html
<div data-search-container class="rounded-md border">
  <label for="search-input">Search</label>
  <input id="search-input" />
</div>
```

```ts
properFocus.register(document.querySelector('[data-search-container]')!, {
  target: 'self',
})
```

### Handling color contrast with nested configurations

This library comes preconfigured with a configuration that should match the browser's default appearance with the added benefit of the built-in transitions.

Most users will want to put their own branding on it. But if your brand is green and you have some elements with a green background then you'll lose contrast. Nested configurations allow making these changes more intuitive.

```html
<body>
  <div data-hero-banner style="background-color: green">
    <h1>My Hero</h1>
    <button>Read the docs</button>
  </div>
</body>
```

```ts
properFocus.register(document.body, {
  color: 'green',
  offset: 1,
  thickness: 3,
})
properFocus.register(document.querySelector('[data-hero-banner]')!, {
  color: 'white',
})
```

Now when focus moves to the `[data-hero-banner]` element or one of its children, the color will transition from green to white.

### Additional focus rings

To point out an element without moving the user's focus, such as in a product tour, create another focus ring. It uses the configuration of registered elements, and its own configuration overrides that.

```ts
import { createOtherFocusRing } from 'proper-focus/createOtherFocusRing'

const tourRing = createOtherFocusRing({ color: 'purple', thickness: 3 })

tourRing.focus(document.querySelector('[data-tour-step]')!)
tourRing.configure({ color: 'orange' })
tourRing.blur()

// Once it's no longer needed
tourRing.destroy()
```

### Reduced motion

By default, the focus ring doesn't slide or scale for users whose device is set to [reduce motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion). That one device setting covers every kind of motion, so if your site has its own motion setting, pass the user's choice as `motion`.

```ts
properFocus.register(document.body, {
  motion: userWantsMotion ? 'always' : 'never',
})
```
