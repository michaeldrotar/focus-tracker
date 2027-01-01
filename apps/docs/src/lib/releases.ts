const releases = {
  '0.4.0': async () => ({
    ...(await import('proper-focus-0.4.0/createOtherFocusRing')),
    ...(await import('proper-focus-0.4.0/registerFocusRingArea')),
  }),
}

const loadLatest = async () => ({
  ...(await import('proper-focus/createOtherFocusRing')),
  ...(await import('proper-focus/registerFocusRingArea')),
})

/**
 * Gets the focus ring from an earlier release, or this one if it isn't listed.
 *
 * Each release keeps its own areas and rings, so they can share a page. Don't
 * start an earlier one for the user, since the site already has a ring for that.
 */
export function loadRelease(version: string) {
  return version in releases
    ? releases[version as keyof typeof releases]()
    : loadLatest()
}
