/** The gallery's pages, in order. */
export const galleryPages = [
  'arcade',
  'museum',
  'spotlight',
  'planets',
  'newspaper',
  'rooms',
] as const

export type GalleryPage = (typeof galleryPages)[number]
