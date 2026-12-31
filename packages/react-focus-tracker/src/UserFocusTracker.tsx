'use client'

import { stopUserFocusTracker } from 'proper-focus/stopUserFocusTracker'
import { startUserFocusTracker } from 'proper-focus/startUserFocusTracker'
import { useEffect } from 'react'

export function UserFocusTracker(): null {
  useEffect(() => {
    startUserFocusTracker()
    return () => {
      stopUserFocusTracker()
    }
  }, [])
  return null
}
