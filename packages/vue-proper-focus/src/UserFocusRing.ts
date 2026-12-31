import { startUserFocusRing } from 'proper-focus/startUserFocusRing'
import { stopUserFocusRing } from 'proper-focus/stopUserFocusRing'
import { defineComponent, onMounted, onUnmounted } from 'vue'

// Moving between pages can add the next one before it removes the last.
let count = 0

/**
 * Shows the focus ring as the user moves focus with their keyboard. Render it once, anywhere in your app.
 *
 * It appears in each `<FocusRingArea>`. Until you render it, they keep the browser's own focus.
 */
export const UserFocusRing = defineComponent({
  name: 'UserFocusRing',
  setup() {
    onMounted(() => {
      count++
      startUserFocusRing()
    })
    onUnmounted(() => {
      count--
      if (!count) stopUserFocusRing()
    })
    return () => null
  },
})
