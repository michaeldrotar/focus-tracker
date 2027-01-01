# proper-focus

## 0.5.0

### Minor Changes

- 7ca9ca0: Add `contrastColor`, a second color around the focus ring that keeps it visible on any background

### Patch Changes

- bc1765c: Fix no focus showing in Firefox when the focus ring has no `color`
- 325fae1: Fix custom shapes not showing in Windows high contrast
- bbde749: Fix the ring showing outside of scroll areas when the focused element, or something around it, is positioned or transformed

## 0.4.0

### Minor Changes

- cd70b3b: Add the ringClass configuration to draw other shapes with your own CSS
- b1ffd8b: Respect the reduced motion setting, add motion configuration to override it
- 9a2e1c8: Add createOtherFocusRing
- 9a2e1c8: Add startUserFocusRing and stopUserFocusRing methods

  **Breaking:** Registering an element no longer starts the focus ring. Call `startUserFocusRing()` or `properFocus.start()` to show it.

- bd9bb4f: **Breaking:** The packages have new names. Replace `@michaeldrotar/focus-tracker-js` with `proper-focus` and `@michaeldrotar/react-focus-tracker` with `react-proper-focus` in your dependencies and imports. Then rename what you import:

  - `focusTracker` is now `properFocus`, and `window.focusTracker` is now `window.properFocus`
  - `FocusTrackerConfiguration` is now `FocusRingConfiguration`
  - `FocusTrackerRegistration` is now `FocusRingArea`

- 61cb7b5: **Breaking:** Remove the `focus-tracker-visible` class from the `<html>` element
- 61cb7b5: Add separate imports for each part, such as `proper-focus/startUserFocusRing`

  **Breaking:** Files can no longer be imported by their path, such as `/dist/index.mjs`. Import the package or one of its parts.

### Patch Changes

- 9de1fbe: Fix zIndex issues by using a high value
- 9dd1245: Fix missing focus on links inside an SVG
- b576803: Fix the ring trailing behind elements that move
- 137c89e: Fix the ring being hidden in modal dialogs, popovers and fullscreen elements
- 26575da: Fix the error when loading from a script tag. Use `dist/index.global.js` instead of `dist/index.js`
- b1ffd8b: Fix missing focus when keys other than Tab move it, such as arrow keys in a radio group
- ed84bb8: Fix a thin gap between the ring and elements that don't start on a whole pixel
- 7ea9b3d: Fix the ring moving away from fixed and sticky elements when the page scrolls
- 7ea9b3d: Fix the ring being cut off or hidden on content that extends past the body, such as when the body is as tall as the window

## 0.3.0

### Minor Changes

- 8c78796: Remove start and stop methods, automate the functionality based on registrations

### Patch Changes

- 6a0f932: Fix unregister to re-enable default focus styles

## 0.2.2

### Patch Changes

- 7294d8a: Remove WIP indicators

## 0.2.1

### Patch Changes

- dd72041: Fix configuration updates to apply instantly
- deb2dc4: Fix nested configurations ignoring undefined values

## 0.2.0

### Minor Changes

- 0bde503: Add style configuration, remove css classes

## 0.1.2

### Patch Changes

- 0cd963f: Include src

## 0.1.1

### Patch Changes

- Include dist folder
