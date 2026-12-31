import { createOtherFocusRing } from 'proper-focus/createOtherFocusRing'
import { addMade } from './made'
import './ring'

const page = document.querySelector('main')!
const button = document.querySelector<HTMLButtonElement>('footer button')!
const calm = matchMedia('(prefers-reduced-motion: reduce)')
const isFramed = window !== window.parent
const isShared = page.dataset.shared !== undefined
const ring = createOtherFocusRing()

/** Tells the page which element the demo's ring is on, or that it's hidden. */
function tell(element?: HTMLElement) {
  page.dispatchEvent(new CustomEvent('ring', { detail: element }))
}

// Skips most of the menu, to spend the time on the page itself.
const stops = [
  ...page.querySelectorAll<HTMLElement>('a, button, input'),
].filter((stop) => !stop.closest('nav') || stop.dataset.next === 'true')
let current = page.querySelector<HTMLElement>('[data-first]')!
let isShown = false
function show(element: HTMLElement) {
  isShown = true
  current = element
  ring.focus(element)
  tell(element)
}
function hide() {
  isShown = false
  ring.blur()
  tell()
}

let isTaken = false
function next() {
  page.dispatchEvent(new CustomEvent('step'))
  if (isTaken) return

  const view = page.getBoundingClientRect()
  const seen = stops.filter((stop) => {
    const box = stop.getBoundingClientRect()
    return box.top >= view.top && box.bottom <= view.bottom
  })
  const start = stops.indexOf(current)
  const element = seen.find((stop) => stops.indexOf(stop) > start) ?? seen[0]
  if (element) show(element)
}

/** Runs the demo, until someone uses the page. */
function addPlayer() {
  let isKeyboard = false
  // Whether they asked for it to stop, rather than just using the page.
  let isStopped = calm.matches
  let timer: ReturnType<typeof setInterval> | undefined
  function play() {
    clearInterval(timer)
    timer = setInterval(() => (made.isOpen() ? made.next() : next()), 1300)
    button.textContent = button.dataset.pause!
    button.classList.remove('paused')
  }
  function pause() {
    clearInterval(timer)
    timer = undefined
    button.textContent = button.dataset.play!
    button.classList.add('paused')
  }
  function restart() {
    isTaken = false
    show(current)
  }

  const made = addMade(page, (isOpen) => {
    if (isOpen) hide()
    else if (isKeyboard) return
    else restart()
    if (!isStopped) play()
  })

  if (isStopped) pause()
  else play()
  button.addEventListener('click', () => {
    isStopped = !!timer
    if (isStopped) {
      pause()
    } else {
      if (!made.isOpen()) restart()
      play()
    }
  })

  addEventListener('keydown', () => (isKeyboard = true), true)
  addEventListener('mousedown', () => (isKeyboard = false), true)
  page.addEventListener('focusin', () => {
    isTaken = true
    if (!isShared) pause()
    hide()
  })

  // The page's own code follows real focus, such as when someone presses Pause.
  // Listens last, to put the demo's rings back together.
  for (const type of ['focusin', 'focusout', 'mousedown']) {
    addEventListener(type, () => {
      if (isShown) tell(current)
    })
  }
  made.update()
}

// Waits for the page's own script.
addEventListener('DOMContentLoaded', () => {
  show(current)
  if (!isFramed) addPlayer()
})
if (isFramed) {
  addEventListener('message', (event) => {
    if (event.origin === location.origin && event.data === 'next') next()
  })
}

for (const toggle of page.querySelectorAll('button[aria-pressed]')) {
  toggle.addEventListener('click', () => {
    if (!toggle.closest('[data-choice]')) {
      toggle.ariaPressed = `${toggle.ariaPressed !== 'true'}`
      return
    }
    for (const other of toggle.parentElement!.children) {
      other.ariaPressed = `${other === toggle}`
    }
  })
}
