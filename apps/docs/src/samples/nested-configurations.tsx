import { FocusRingArea } from 'react-proper-focus/FocusRingArea'
import { UserFocusRing } from 'react-proper-focus/UserFocusRing'

export function App() {
  return (
    <>
      <FocusRingArea color="royalblue" thickness={3}>
        <body>
          <FocusRingArea color="white">
            <header>
              <button>Get started</button>
              <button>Learn more</button>
            </header>
          </FocusRingArea>
          <button>Another button</button>
        </body>
      </FocusRingArea>
      <UserFocusRing />
    </>
  )
}
