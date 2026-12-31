'use client'

import { stopUserFocusRing } from 'proper-focus/stopUserFocusRing'
import { startUserFocusRing } from 'proper-focus/startUserFocusRing'
import { useEffect } from 'react'

/**
 * Shows the focus ring as the user moves focus with their keyboard. Render it once, anywhere in your app.
 *
 * It appears in each `<FocusRingArea>`. Until you render it, they keep the browser's own focus.
 */
export function UserFocusRing(): null {
  useEffect(() => {
    startUserFocusRing()
    return () => {
      stopUserFocusRing()
    }
  }, [])
  return null
}
