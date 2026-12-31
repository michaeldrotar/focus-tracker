type Point = { x: number; y: number }
type View = Point & { zoom: number }
type Box = View & { width: number; height: number; corners: Point[] }

const width = 1280
const height = 720
const middle = { x: width / 2, y: height / 2 }

const find = (id: string) => document.getElementById(id)!

type Scene = {
  id: string
  /**
   * How it takes over from the scene before. `in` dives through the ring and
   * finds it inside. `out` pulls back until the last scene is a part of it.
   */
  enter?: 'in' | 'out'
  /** The element that the scenes share. It has the ring at that moment. */
  door?: string
  /** What the camera shows at the start, and after each move. */
  views: View[]
  /** How many times the ring moves once the scene has arrived. */
  moves?: number
  /** Stops to skip before the scene shows. */
  skip?: number
  /** How long it stays after the last move. */
  rest: number
}

/** The middle of the key. */
const keyView = { x: 198, y: 132, zoom: 1 }
const buttonView = (index: number) => ({
  x: (index * 330 + 320) * 2,
  y: 288,
  zoom: 1.1,
})
const scenes: Scene[] = [
  { id: 'start', views: [keyView], rest: 0.75 },
  {
    id: 'app',
    enter: 'out',
    door: '.like',
    views: [
      { x: 640, y: 286, zoom: 1.1 },
      { x: 645, y: 286, zoom: 1.12 },
      { x: 650, y: 288, zoom: 1.14 },
      { x: 745, y: 350, zoom: 1.14 },
      { x: 750, y: 355, zoom: 1.16 },
    ],
    moves: 4,
    rest: 0.45,
  },
  {
    id: 'looks',
    enter: 'in',
    door: '.edit',
    views: [0, 1, 2, 3].map(buttonView),
    moves: 3,
    rest: 0.55,
  },
  {
    id: 'museum',
    enter: 'out',
    door: '.film',
    skip: 1,
    views: [
      { x: 905, y: 380, zoom: 1.13 },
      { x: 912, y: 378, zoom: 1.16 },
      { x: 900, y: 382, zoom: 1.18 },
      { x: 905, y: 384, zoom: 1.21 },
    ],
    moves: 3,
    rest: 0.45,
  },
  {
    id: 'planets',
    enter: 'in',
    door: '.prints',
    skip: 1,
    views: [
      { x: 500, y: 442, zoom: 1.7 },
      { x: 610, y: 442, zoom: 1.75 },
      { x: 862, y: 446, zoom: 1.9 },
    ],
    moves: 2,
    rest: 0.7,
  },
  {
    id: 'arcade',
    enter: 'out',
    door: '.heroes button:nth-child(5)',
    skip: 4,
    views: [
      { x: 870, y: 460, zoom: 1.1 },
      { x: 870, y: 461, zoom: 1.13 },
      { x: 874, y: 463, zoom: 1.16 },
    ],
    moves: 2,
    rest: 0.75,
  },
  {
    id: 'spotlight',
    enter: 'in',
    door: '.heroes button:nth-child(7)',
    skip: 2,
    views: [
      { x: 950, y: 468, zoom: 1.34 },
      { x: 950, y: 472, zoom: 1.37 },
      { x: 950, y: 476, zoom: 1.4 },
    ],
    moves: 2,
    rest: 0.55,
  },
  {
    id: 'end',
    enter: 'in',
    door: '.shows button:nth-child(3)',
    views: [keyView],
    rest: 0.25,
  },
]

/** Seconds between two moves, and for a change of scene. */
const beat = 0.44
const change = 0.72

type Shot = { start: number; pans: { at: number; to: View }[] }
const shots = new Map<string, Shot>()
const cues: { at: number; run: () => void }[] = []

const frameOf = (id: string) => find(id).querySelector('iframe')!
const send = (id: string) =>
  frameOf(id).contentWindow!.postMessage('next', location.origin)

let time = 0
for (const { enter, id, moves = 0, rest, skip = 0, views } of scenes) {
  const start = time
  if (enter) time += change
  for (let index = 0; index < skip; index++) {
    cues.push({ at: 0.1 * index, run: () => send(id) })
  }
  const pans = [{ at: 0, to: views[0]! }]
  for (let index = 0; index < moves; index++) {
    const at = time + (index + 0.3) * beat
    cues.push({ at, run: () => send(id) })
    pans.push({ at, to: views[index + 1]! })
  }
  if (moves) time += (moves - 0.7) * beat
  time += rest
  shots.set(id, { start, pans })
}
export const length = time
cues.sort((a, b) => a.at - b.at)

const clamp = (value: number) => Math.min(1, Math.max(0, value))
const ease = (value: number) => {
  const x = clamp(value)
  return x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2
}
const settle = (value: number) => 1 - (1 - clamp(value)) ** 3
const mix = (from: number, to: number, amount: number) =>
  from + (to - from) * amount
/** Zooming looks even when each step multiplies the size. */
const mixZoom = (from: number, to: number, amount: number) =>
  from * (to / from) ** amount

function getView({ pans }: Shot, now: number): View {
  let view = pans[0]!.to
  for (const { at, to } of pans) {
    const amount = settle((now - at) / 0.5)
    view = {
      x: mix(view.x, to.x, amount),
      y: mix(view.y, to.y, amount),
      zoom: mixZoom(view.zoom, to.zoom, amount),
    }
  }
  return view
}

/** How much bigger a scene's page is drawn. */
const getScale = (id: string) => (id === 'app' || id === 'looks' ? 2 : 1)

/** Where an element is in its scene, and how round its corners are. */
function getDoor(id: string, selector: string): Box {
  const scale = getScale(id)
  const element = frameOf(id).contentDocument!.querySelector(selector)!
  const box = element.getBoundingClientRect()
  const style = getComputedStyle(element)
  const corners = (
    ['TopLeft', 'TopRight', 'BottomRight', 'BottomLeft'] as const
  ).map((corner) => {
    const [x = '0', y = x] = style[`border${corner}Radius`].split(' ')
    const size = (value: string, side: number) =>
      value.endsWith('%') ? (parseFloat(value) / 100) * side : parseFloat(value)
    return { x: size(x, box.width) * scale, y: size(y, box.height) * scale }
  })
  return {
    x: (box.x + box.width / 2) * scale,
    y: (box.y + box.height / 2) * scale,
    width: box.width * scale,
    height: box.height * scale,
    zoom: 1,
    corners,
  }
}

function drawScene(id: string, view: View, at: Point = middle, size = 1) {
  const scene = find(id)
  scene.style.visibility = 'visible'
  scene.style.clipPath = ''
  scene.style.opacity = ''
  scene.style.zIndex = '1'
  const zoom = view.zoom * size
  const content = scene.querySelector<HTMLElement>('iframe, .key')!
  content.style.transform = `translate(${at.x - view.x * zoom}px, ${at.y - view.y * zoom}px) scale(${zoom * getScale(id)})`
}

/** How far past the edges the ring goes, to take its corners along. */
const past = 1.35

/**
 * Draws one scene inside an element of another. At 0 it's the size of the
 * element, and at 1 it fills the screen.
 */
function drawDoor(
  outer: { id: string; view: View },
  inner: { id: string; view: View },
  selector: string,
  amount: number,
) {
  const door = getDoor(outer.id, selector)
  const { view } = outer
  const fill = Math.max(width / door.width, height / door.height)
  const zoom = mixZoom(view.zoom, fill * past, amount)
  const at = {
    x: mix(middle.x + (door.x - view.x) * view.zoom, middle.x, amount),
    y: mix(middle.y + (door.y - view.y) * view.zoom, middle.y, amount),
  }
  drawScene(outer.id, { ...door, zoom }, at)

  const size = (zoom / fill) * mix(1, 1 / past, amount)
  drawScene(inner.id, inner.view, at, size)
  const { style } = find(inner.id)
  const left = at.x - (door.width * zoom) / 2
  const top = at.y - (door.height * zoom) / 2
  const right = width - left - door.width * zoom
  const bottom = height - top - door.height * zoom
  const xs = door.corners.map(({ x }) => `${x * zoom}px`).join(' ')
  const ys = door.corners.map(({ y }) => `${y * zoom}px`).join(' ')
  style.clipPath = `inset(${top}px ${right}px ${bottom}px ${left}px round ${xs} / ${ys})`
  style.opacity = `${clamp(amount / 0.12)}`
  style.zIndex = '2'
}

function drawScenes(now: number) {
  for (const { id } of scenes) find(id).style.visibility = 'hidden'
  const index = scenes.findLastIndex(({ id }) => now >= shots.get(id)!.start)
  const { door, enter, id } = scenes[index]!
  const shot = shots.get(id)!
  const amount = enter ? (now - shot.start) / change : 1
  const view = getView(shot, now)
  if (amount >= 1) {
    drawScene(id, view)
    return
  }
  const last = scenes[index - 1]!
  const lastView = getView(shots.get(last.id)!, now)
  const current = { id, view }
  const previous = { id: last.id, view: lastView }
  if (enter === 'in') drawDoor(previous, current, door!, ease(amount))
  else drawDoor(current, previous, door!, 1 - ease(amount))
}

/** The key goes down just before the first scene changes. */
function drawKey(now: number) {
  const since = now - shots.get('app')!.start + 0.12
  const press = clamp(since / 0.07) - clamp((since - 0.2) / 0.12)
  const { style } = find('start').querySelector<HTMLElement>('.key')!
  style.setProperty('--press', `${press}`)
}

let next = 0
function draw(now: number) {
  while (cues[next] && cues[next]!.at <= now) cues[next++]!.run()
  drawScenes(now)
  drawKey(now)
}

function play() {
  const start = performance.now()
  function loop() {
    const now = (performance.now() - start) / 1000
    draw(Math.min(now, length))
    if (now < length) requestAnimationFrame(loop)
  }
  loop()
}

addEventListener('load', async () => {
  await document.fonts.ready
  for (const frame of document.querySelectorAll('iframe')) {
    const page = frame.contentDocument!
    await page.fonts.ready
    const style = page.createElement('style')
    // Close-ups only need the controls. The arcade's grid would stop at the
    // edge of its page.
    style.textContent = `
      main > nav, h1, .words, .players, astro-dev-toolbar { visibility: hidden }
      main:has(.players) .layout { background: none !important }`
    page.head.append(style)
  }
  draw(0)
  Object.assign(window, { film: { length, play } })
  if (!navigator.webdriver) play()
})
