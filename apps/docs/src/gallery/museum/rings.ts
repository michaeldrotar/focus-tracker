import type { FocusRingConfiguration } from 'proper-focus'
import { registerFocusRingArea } from 'proper-focus/registerFocusRingArea'
import { startUserFocusRing } from 'proper-focus/startUserFocusRing'

registerFocusRingArea(document.querySelector('main')!, {
  color: '#16130f',
  offset: 5,
  thickness: 4,
})

// Each hall changes only what it needs to.
const halls: Record<string, Partial<FocusRingConfiguration>> = {
  '.sculpture': { offset: 7, thickness: 12 },
  '.film': {
    boxShadow: '0 0 0 15px #f4ecdb, 0 0 0 19px #1f45c9',
    color: '#1f45c9',
  },
  '.photos': { color: '#d8321f', offset: 9, thickness: 7 },
  '.design': { boxShadow: '16px 16px 0 6px #f2b51d', offset: 4 },
  '.prints': {
    boxShadow: '0 0 0 11px #0b7a6366',
    color: '#0b7a63',
    offset: 16,
    thickness: 2,
  },
  '.textiles': { color: '#1f45c9', offset: 0, thickness: 14 },
}
for (const [hall, look] of Object.entries(halls)) {
  registerFocusRingArea(document.querySelector<HTMLElement>(hall)!, look)
}

startUserFocusRing()
