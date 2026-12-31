import { FocusRingArea } from 'react-proper-focus/FocusRingArea'

export function Section({ children }: { children: React.ReactNode }) {
  return (
    <FocusRingArea areaRing={{ offset: 0, thickness: 6 }}>
      <section>{children}</section>
    </FocusRingArea>
  )
}
