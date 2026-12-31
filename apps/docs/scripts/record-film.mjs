// Records the promo video from the page in src/film, one picture at a time.
// Needs Chrome, FFmpeg and `npm run dev`.
import { execFileSync } from 'node:child_process'
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { chromium } from 'playwright-core'

const {
  FFMPEG_PATH = 'ffmpeg',
  FILM_URL = 'http://localhost:3002/film',
  FILM_OUT = 'public/media',
} = process.env
const fps = 60
const workers = 4

/** Replaces time in every page, so each picture is exactly one step later. */
function useSteps() {
  let now = 0
  let id = 0
  const timers = new Map()
  const animations = new Map()
  let frames = new Map()
  const later = (run, wait = 0, repeat, args) => {
    timers.set(++id, { run: () => run(...args), at: now + wait, wait, repeat })
    return id
  }
  window.setTimeout = (run, wait, ...args) => later(run, wait, false, args)
  window.setInterval = (run, wait, ...args) => later(run, wait, true, args)
  window.clearTimeout = window.clearInterval = (key) => timers.delete(key)
  window.requestAnimationFrame = (run) => frames.set(++id, run) && id
  window.cancelAnimationFrame = (key) => frames.delete(key)
  performance.now = () => now

  window.step = (time) => {
    now += time
    for (const [key, timer] of timers) {
      if (timer.at > now) continue
      if (timer.repeat) timer.at = now + timer.wait
      else timers.delete(key)
      timer.run()
    }
    const due = frames
    frames = new Map()
    for (const run of due.values()) run(now)
    for (let i = 0; i < window.length; i++) window[i].step?.(time)

    for (const animation of document.getAnimations()) {
      const age = animations.has(animation)
        ? animations.get(animation) + time
        : 0
      animations.set(animation, age)
      animation.pause()
      if (age < animation.effect.getComputedTiming().endTime) {
        animation.currentTime = age
      } else {
        animation.finish()
      }
    }
  }
}

const browser = await chromium.launch({ channel: 'chrome' })

/** Opens the film and gives a function that moves it to a frame. */
async function openFilm() {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 720 },
    colorScheme: 'dark',
  })
  page.on('pageerror', (error) => console.error(error))
  await page.addInitScript(useSteps)
  // Ignores live reloading, so editing a file can't interrupt it.
  await page.routeWebSocket(/./, () => {})
  await page.goto(FILM_URL)
  while (!(await page.evaluate(() => !!window.film))) {
    await page.evaluate(() => window.step(16))
  }
  const length = await page.evaluate(() => {
    window.film.play()
    return window.film.length
  })
  let current = 0
  const devtools = await page.context().newCDPSession(page)
  return {
    length,
    async show(frame) {
      while (current < frame) {
        await page.evaluate((time) => window.step(time), 1000 / fps)
        // Lets messages between the pages arrive.
        await page.evaluate(
          () =>
            new Promise((done) => {
              const { port1, port2 } = new MessageChannel()
              port1.onmessage = done
              port2.postMessage(0)
            }),
        )
        current++
      }
    },
    async shoot(path) {
      const { data } = await devtools.send('Page.captureScreenshot', {
        format: 'png',
        optimizeForSpeed: true,
        // Twice the size, then made smaller, for smooth edges.
        clip: { x: 0, y: 0, width: 1280, height: 720, scale: 2 },
      })
      await writeFile(path, Buffer.from(data, 'base64'))
    },
  }
}

const folder = await mkdtemp(join(tmpdir(), 'film-'))
const getPath = (frame) => join(folder, `${`${frame}`.padStart(5, '0')}.png`)

const films = await Promise.all(Array.from({ length: workers }, openFilm))
const count = Math.round(films[0].length * fps)
const share = Math.ceil(count / workers)
await Promise.all(
  films.map(async ({ shoot, show }, index) => {
    const end = Math.min(count, (index + 1) * share)
    for (let frame = index * share; frame < end; frame++) {
      await show(frame)
      await shoot(getPath(frame))
    }
  }),
)
await browser.close()

await mkdir(FILM_OUT, { recursive: true })
const size = 'scale=1920:-1:flags=lanczos:out_color_matrix=bt709'
const run = (...args) =>
  execFileSync(FFMPEG_PATH, ['-y', '-loglevel', 'error', ...args], {
    stdio: 'inherit',
  })
run(
  ...['-framerate', `${fps}`, '-i', join(folder, '%05d.png')],
  ...['-vf', `${size},format=yuv420p`],
  ...['-c:v', 'libx264', '-preset', 'slow', '-crf', '27'],
  ...['-g', '600', '-bf', '6'],
  ...['-colorspace', 'bt709', '-color_primaries', 'bt709'],
  ...['-color_trc', 'bt709', '-movflags', '+faststart'],
  join(FILM_OUT, 'proper-focus.mp4'),
)
const save = (name, seconds) =>
  run(
    ...['-i', getPath(Math.round(seconds * fps))],
    ...['-vf', 'scale=1920:-1:flags=lanczos', '-q:v', '3'],
    join(FILM_OUT, name),
  )
save('proper-focus.jpg', 0)
save('proper-focus-still.jpg', 3.35) // The ring is on Edit, in the menu.
await rm(folder, { recursive: true })
