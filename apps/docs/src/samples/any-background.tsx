import { FocusRingArea } from 'react-proper-focus/FocusRingArea'
import { UserFocusRing } from 'react-proper-focus/UserFocusRing'

export function App() {
  return (
    <>
      <FocusRingArea color="white" contrastColor="black" thickness={3}>
        <body />
      </FocusRingArea>
      <UserFocusRing />
    </>
  )
}
