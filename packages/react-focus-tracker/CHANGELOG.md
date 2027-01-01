# react-proper-focus

## 0.5.0

### Minor Changes

- 7ca9ca0: Add `contrastColor`, a second color around the focus ring that keeps it visible on any background

### Patch Changes

- bc1765c: Fix no focus showing in Firefox when the focus ring has no `color`
- 325fae1: Fix custom shapes not showing in Windows high contrast
- bbde749: Fix the ring showing outside of scroll areas when the focused element, or something around it, is positioned or transformed
- Updated dependencies [bc1765c]
- Updated dependencies [7ca9ca0]
- Updated dependencies [325fae1]
- Updated dependencies [bbde749]
  - proper-focus@0.5.0

## 0.4.0

### Minor Changes

- cd70b3b: Add the ringClass configuration to draw other shapes with your own CSS
- b1ffd8b: Respect the reduced motion setting, add motion configuration to override it
- 0c0fd39: Support React 19
- bd9bb4f: **Breaking:** The packages have new names. Replace `@michaeldrotar/focus-tracker-js` with `proper-focus` and `@michaeldrotar/react-focus-tracker` with `react-proper-focus` in your dependencies and imports. Then rename what you import:

  - `focusTracker` is now `properFocus`, and `window.focusTracker` is now `window.properFocus`
  - `FocusTrackerConfiguration` is now `FocusRingConfiguration`
  - `FocusTrackerRegistration` is now `FocusRingArea`

- 61cb7b5: **Breaking:** Remove the `focus-tracker-visible` class from the `<html>` element
- 9a2e1c8: Add UserFocusRing component

  **Breaking:** `FocusRingArea` no longer starts the focus ring. Render `<UserFocusRing />`, from `react-proper-focus/UserFocusRing`, to show it.

  **Breaking:** `window.focusTracker` is no longer set. Import `properFocus` from `proper-focus` instead.

### Patch Changes

- 9de1fbe: Fix zIndex issues by using a high value
- 9dd1245: Fix missing focus on links inside an SVG
- b576803: Fix the ring trailing behind elements that move
- 137c89e: Fix the ring being hidden in modal dialogs, popovers and fullscreen elements
- b1ffd8b: Fix missing focus when keys other than Tab move it, such as arrow keys in a radio group
- ed84bb8: Fix a thin gap between the ring and elements that don't start on a whole pixel
- 7ea9b3d: Fix the ring moving away from fixed and sticky elements when the page scrolls
- 7ea9b3d: Fix the ring being cut off or hidden on content that extends past the body, such as when the body is as tall as the window
- Updated dependencies [9de1fbe]
- Updated dependencies [9dd1245]
- Updated dependencies [cd70b3b]
- Updated dependencies [b576803]
- Updated dependencies [b1ffd8b]
- Updated dependencies [9a2e1c8]
- Updated dependencies [9a2e1c8]
- Updated dependencies [137c89e]
- Updated dependencies [26575da]
- Updated dependencies [bd9bb4f]
- Updated dependencies [b1ffd8b]
- Updated dependencies [61cb7b5]
- Updated dependencies [61cb7b5]
- Updated dependencies [ed84bb8]
- Updated dependencies [7ea9b3d]
- Updated dependencies [7ea9b3d]
  - proper-focus@0.4.0

## 0.3.0

### Minor Changes

- 8c78796: Remove start and stop methods, automate the functionality based on registrations

### Patch Changes

- Updated dependencies [8c78796]
- Updated dependencies [6a0f932]
  - @michaeldrotar/focus-tracker-js@0.3.0

## 0.2.2

### Patch Changes

- b551372: Fix Next.js App Router import

## 0.2.1

### Patch Changes

- 7294d8a: Remove WIP indicators
- Updated dependencies [7294d8a]
  - @michaeldrotar/focus-tracker-js@0.2.2

## 0.2.0

### Minor Changes

- 85a8faf: Add react component registration

### Patch Changes

- Updated dependencies [dd72041]
- Updated dependencies [deb2dc4]
  - @michaeldrotar/focus-tracker-js@0.2.1

## 0.1.3

### Patch Changes

- Updated dependencies [0bde503]
  - @michaeldrotar/focus-tracker-js@0.2.0

## 0.1.2

### Patch Changes

- Updated dependencies [0cd963f]
  - @michaeldrotar/focus-tracker-js@0.1.2

## 0.1.1

### Patch Changes

- Updated dependencies
  - @michaeldrotar/focus-tracker-js@0.1.1
