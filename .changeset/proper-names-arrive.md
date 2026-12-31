---
'proper-focus': minor
'react-proper-focus': minor
---

**Breaking:** The packages have new names. Replace `@michaeldrotar/focus-tracker-js` with `proper-focus` and `@michaeldrotar/react-focus-tracker` with `react-proper-focus` in your dependencies and imports. Then rename what you import:

- `focusTracker` is now `properFocus`, and `window.focusTracker` is now `window.properFocus`
- `FocusTrackerConfiguration` is now `FocusRingConfiguration`
- `FocusTrackerRegistration` is now `FocusRingArea`
