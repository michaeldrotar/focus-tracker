import { transformerMetaHighlight } from '@shikijs/transformers'

/** How code looks, both in Markdown and in the `Code` component. */
export const codeStyle = {
  themes: { light: 'github-light-default', dark: 'github-dark' },
  defaultColor: 'light-dark()',
  transformers: [transformerMetaHighlight()],
} as const
