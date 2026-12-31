import { FocusRingArea } from 'react-proper-focus/FocusRingArea'
import { createOtherFocusRing } from 'proper-focus/createOtherFocusRing'
import { useEffect, useRef, useState } from 'react'
import type { en } from '../i18n/en'
import { getJavaScript, getReact, getVue, type Look } from '../lib/generate'
import { addPlayer, repeat } from '../scripts/player'
import styles from './Generator.module.css'

const start = {
  color: '#F0452D',
  contrastColor: '#14161A',
  thickness: 4,
  offset: 4,
  boxShadow: '',
}

// Matches a new install, instead of the look this site uses.
const defaults = {
  boxShadow: 'none',
  color: '-webkit-focus-ring-color',
  contrastColor: 'transparent',
  motion: 'auto',
  offset: 0,
  ringClass: '',
  target: 'target',
  thickness: 1,
} as const

const languages = { JavaScript: getJavaScript, React: getReact, Vue: getVue }

/** Leaves out settings that match the defaults, so the code stays short. */
function getLook(
  values: typeof start,
  usesBrowserColor: boolean,
  hasContrast: boolean,
): Look {
  const { boxShadow, color, contrastColor, offset, thickness } = values
  const shadow = boxShadow.trim()
  return {
    ...(usesBrowserColor ? {} : { color }),
    ...(hasContrast ? { contrastColor } : {}),
    ...(thickness === defaults.thickness ? {} : { thickness }),
    ...(offset === defaults.offset ? {} : { offset }),
    ...(!shadow || shadow === 'none' ? {} : { boxShadow: shadow }),
  }
}

export function Generator({
  text,
  demo,
  copy,
  copied,
}: {
  text: (typeof en)['generator']
  demo: (typeof en)['demo']
  copy: string
  copied: string
}) {
  const [values, setValues] = useState(start)
  const [usesBrowserColor, setUsesBrowserColor] = useState(false)
  const [hasContrast, setHasContrast] = useState(false)
  const [language, setLanguage] = useState<keyof typeof languages>('JavaScript')
  const [isCopied, setIsCopied] = useState(false)

  const previewRef = useRef<HTMLElement>(null)
  useEffect(() => {
    const preview = previewRef.current
    if (!preview) return
    const targets = preview.querySelectorAll<HTMLElement>('input, button')
    const ring = createOtherFocusRing()
    let index = 0
    const next = () => ring.focus(targets[index++ % targets.length]!)
    next()
    const removePlayer = addPlayer(preview, demo, repeat(next))
    return () => {
      removePlayer()
      ring.destroy()
    }
  }, [demo])

  const look = getLook(values, usesBrowserColor, hasContrast)
  const code = languages[language](look)
  const set = (change: Partial<typeof start>) =>
    setValues((current) => ({ ...current, ...change }))

  return (
    <div className={styles.generator}>
      <form
        className={styles.settings}
        onSubmit={(event) => event.preventDefault()}
      >
        <label>
          {text.color}
          <input
            disabled={usesBrowserColor}
            onChange={(event) => set({ color: event.target.value })}
            type="color"
            value={values.color}
          />
        </label>
        <label className={styles.check}>
          <input
            checked={usesBrowserColor}
            onChange={(event) => setUsesBrowserColor(event.target.checked)}
            type="checkbox"
          />
          {text.browserColor}
        </label>
        <label>
          {text.contrastColor}
          <input
            disabled={!hasContrast}
            onChange={(event) => set({ contrastColor: event.target.value })}
            type="color"
            value={values.contrastColor}
          />
        </label>
        <label className={styles.check}>
          <input
            checked={hasContrast}
            onChange={(event) => setHasContrast(event.target.checked)}
            type="checkbox"
          />
          {text.addContrast}
        </label>
        {(
          [
            ['thickness', 1, 12],
            ['offset', -8, 16],
          ] as const
        ).map(([name, min, max]) => (
          <label key={name}>
            <span>
              {text[name]} <output>{values[name]}</output>
            </span>
            <input
              max={max}
              min={min}
              onChange={(event) => set({ [name]: Number(event.target.value) })}
              type="range"
              value={values[name]}
            />
          </label>
        ))}
        <label>
          {text.boxShadow}
          <input
            onChange={(event) => set({ boxShadow: event.target.value })}
            placeholder="0 0 12px 4px currentColor"
            type="text"
            value={values.boxShadow}
          />
        </label>
      </form>

      <section
        aria-label={text.preview}
        className={styles.preview}
        ref={previewRef}
      >
        <FocusRingArea {...defaults} {...look}>
          <div className={styles.sample} {...{ inert: '' }}>
            <h2>{text.sample.title}</h2>
            <input
              aria-label={text.sample.name}
              placeholder={text.sample.name}
            />
            <label className={styles.check}>
              <input type="checkbox" />
              {text.sample.window}
            </label>
            <div className={styles.buttons}>
              <button type="button">{text.sample.book}</button>
              <button className={styles.quiet} type="button">
                {text.sample.cancel}
              </button>
            </div>
          </div>
        </FocusRingArea>
      </section>

      <section className={styles.code}>
        <div className={styles.bar}>
          {(['JavaScript', 'React', 'Vue'] as const).map((name) => (
            <button
              aria-pressed={name === language}
              key={name}
              onClick={() => setLanguage(name)}
              type="button"
            >
              {name}
            </button>
          ))}
          <button
            className={styles.copy}
            onClick={async () => {
              await navigator.clipboard.writeText(code)
              setIsCopied(true)
              setTimeout(() => setIsCopied(false), 1500)
            }}
            type="button"
          >
            {isCopied ? copied : copy}
          </button>
        </div>
        <pre>{code}</pre>
      </section>
    </div>
  )
}
