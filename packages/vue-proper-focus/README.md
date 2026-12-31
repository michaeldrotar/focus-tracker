# Proper Focus for Vue

[![NPM Version](https://img.shields.io/npm/v/vue-proper-focus.svg?style=flat)](https://www.npmjs.com/package/vue-proper-focus)
[![NPM License](https://img.shields.io/npm/l/vue-proper-focus.svg?style=flat)](https://github.com/michaeldrotar/proper-focus/blob/main/LICENSE)
[![NPM Downloads](https://img.shields.io/npm/dt/vue-proper-focus.svg?style=flat)](https://www.npmjs.com/package/vue-proper-focus)

Proper Focus as components for Vue 3.3 and later and for Nuxt, with TypeScript types included.

Smooth, accessible focus for your whole site. We handle how it works. You choose how it looks.

See it move at [properfocus.michaeldrotar.com](https://properfocus.michaeldrotar.com).

[![Watch the video: the focus ring is on Edit, in a photo's menu](https://properfocus.michaeldrotar.com/media/proper-focus-still.jpg)](https://properfocus.michaeldrotar.com)

## Installation

Install with any package manager.
The focus ring is a visual element that runs in your application so should usually be a production dependency.

```sh
npm install vue-proper-focus
pnpm add vue-proper-focus
bun add vue-proper-focus
```

## Access

Import into your code

```ts
import { FocusRingArea } from 'vue-proper-focus/FocusRingArea'
import { UserFocusRing } from 'vue-proper-focus/UserFocusRing'
```

## Usage

```vue
<!-- App.vue -->
<script setup lang="ts">
import { FocusRingArea } from 'vue-proper-focus/FocusRingArea'
import { UserFocusRing } from 'vue-proper-focus/UserFocusRing'
</script>

<template>
  <FocusRingArea color="#0ea5e9" :thickness="3">
    <div>...</div>
  </FocusRingArea>
  <UserFocusRing />
</template>
```

`FocusRingArea` adds nothing to the page itself. Give it one child, which can be an element or a component with one outermost element.

### Nuxt

Put the same code in `app/app.vue`, around your pages. There's no module or plugin to add.

```vue
<!-- app/app.vue -->
<script setup lang="ts">
import { FocusRingArea } from 'vue-proper-focus/FocusRingArea'
import { UserFocusRing } from 'vue-proper-focus/UserFocusRing'
</script>

<template>
  <FocusRingArea color="#0ea5e9" :thickness="3">
    <div>
      <NuxtPage />
    </div>
  </FocusRingArea>
  <UserFocusRing />
</template>
```

### Modals and menus

`<Teleport to="body">` moves things out of your app, so the area around your app doesn't cover them. Put another area inside the `<Teleport>`:

```vue
<template>
  <Teleport to="body">
    <FocusRingArea color="#0ea5e9" :thickness="3">
      <div role="dialog" aria-modal="true" aria-label="Sign in">
        <slot />
      </div>
    </FocusRingArea>
  </Teleport>
</template>
```

### Settings

Each setting is a prop of `FocusRingArea`.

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

## Advanced Use Cases

Areas can sit inside other areas. They keep the outer look and change only what you set.

### Compound Form Fields

If you have a compound form field like a search box where you want the outline around the input and its label, set its `target`.

```vue
<template>
  <FocusRingArea target="self">
    <div class="search">
      <label for="search-input">Search</label>
      <input id="search-input" />
    </div>
  </FocusRingArea>
</template>
```

### Handling color contrast with nested configurations

If your brand is green and you have some elements with a green background, give those a different color.

```vue
<template>
  <FocusRingArea color="green" :offset="1" :thickness="3">
    <main>
      <FocusRingArea color="white">
        <div style="background-color: green">
          <h1>My Hero</h1>
          <button>Read the docs</button>
        </div>
      </FocusRingArea>
    </main>
  </FocusRingArea>
</template>
```

Now when focus moves to the hero banner or one of its children, the color will transition from green to white.

### Reduced motion

By default, the focus ring doesn't slide or scale for users whose device is set to [reduce motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion). That one device setting covers every kind of motion, so if your site has its own motion setting, pass the user's choice as `motion`.

```vue
<template>
  <FocusRingArea :motion="userWantsMotion ? 'always' : 'never'">
    <div>...</div>
  </FocusRingArea>
</template>
```
