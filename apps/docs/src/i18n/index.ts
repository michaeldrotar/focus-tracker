import { en } from './en'

// Add a language here, then its pages in `content/docs`.
const languages = { en }

export type Language = keyof typeof languages

export function getText(language: string | undefined): typeof en {
  return languages[(language ?? 'en') as Language] ?? en
}
