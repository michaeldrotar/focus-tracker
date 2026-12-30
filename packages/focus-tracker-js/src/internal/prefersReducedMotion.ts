let query: MediaQueryList | undefined

/**
 * Whether the user has asked their device for less motion.
 *
 * Reads the live setting on each call, so changes apply while the page is open.
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !('matchMedia' in window)) return false
  query ??= window.matchMedia('(prefers-reduced-motion: reduce)')
  return query.matches
}
