import { FocusRingArea } from 'react-proper-focus/FocusRingArea'
import { UserFocusRing } from 'react-proper-focus/UserFocusRing'

export function App() {
  return (
    <>
      <FocusRingArea color="tomato" ringClass="ring-corners" thickness={0}>
        <body />
      </FocusRingArea>
      <UserFocusRing />
    </>
  )
}
