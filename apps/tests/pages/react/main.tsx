import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { FocusRingArea } from 'react-proper-focus/FocusRingArea'
import { UserFocusRing } from 'react-proper-focus/UserFocusRing'

function App() {
  const [isOn, setIsOn] = useState(true)
  return (
    <>
      <FocusRingArea color="#f00" contrastColor="#00f" thickness={3}>
        <main>
          <p>
            <a href="#link">Link</a>
          </p>
          <p>
            <button>Button</button>
          </p>
          <p>
            <input aria-label="Text box" />
          </p>
          <p>
            <button onClick={() => setIsOn(false)}>Turn off</button>
          </p>
        </main>
      </FocusRingArea>
      {isOn && <UserFocusRing />}
    </>
  )
}

const root = document.getElementById('root')
if (root) {
  createRoot(root).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
