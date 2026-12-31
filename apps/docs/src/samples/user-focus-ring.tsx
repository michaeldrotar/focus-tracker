import { FocusRingArea } from 'react-proper-focus/FocusRingArea'
import { UserFocusRing } from 'react-proper-focus/UserFocusRing'

export function App() {
  return (
    <>
      <FocusRingArea color="tomato" thickness={3}>
        <body />
      </FocusRingArea>
      <UserFocusRing />
    </>
  )
}
