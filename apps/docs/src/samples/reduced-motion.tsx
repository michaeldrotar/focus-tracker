import { FocusRingArea } from 'react-proper-focus/FocusRingArea'

export function App({ motion }: { motion: 'auto' | 'always' | 'never' }) {
  return (
    <FocusRingArea color="tomato" thickness={3} motion={motion}>
      <body />
    </FocusRingArea>
  )
}
