import '../styles/player.css'

/**
 * Makes a demo one big button that plays and pauses it.
 *
 * Calls `start` to play it, but only while the demo is on screen, and the
 * function that `start` returns to stop it. If it can't play, `start` can call
 * `block` to show it as paused. Dark glass with a play icon covers it while it's
 * paused, which is how it starts for people who prefer reduced motion.
 */
export function addPlayer(
  demo: HTMLElement,
  text: { play: string; pause: string },
  start: (block: () => void) => () => void,
) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)')
  const button = document.createElement('button')
  button.type = 'button'
  button.className = 'player-button'
  const cover = document.createElement('div')
  cover.className = 'player-cover'
  cover.innerHTML = '<div class="glass"><i></i></div><div class="edge"></div>'
  demo.classList.add('player')
  demo.append(button, cover)

  let isPlaying = !calm.matches
  let isSeen = false
  let stop: (() => void) | undefined

  function update() {
    stop?.()
    stop = isPlaying && isSeen ? start(block) : undefined
    button.ariaLabel = isPlaying ? text.pause : text.play
    demo.classList.toggle('paused', !isPlaying)
  }

  function block() {
    isPlaying = false
    update()
  }

  button.addEventListener('click', () => {
    isPlaying = !isPlaying
    update()
  })

  const observer = new IntersectionObserver(
    (entries) => {
      isSeen = !!entries.at(-1)?.isIntersecting
      update()
    },
    { threshold: 0.25 },
  )
  observer.observe(demo)
  update()

  return function remove() {
    stop?.()
    observer.disconnect()
    button.remove()
    cover.remove()
  }
}

/** Plays a demo by calling `next` for each step. */
export function repeat(next: () => void) {
  return () => {
    const timer = setInterval(next, 1200)
    return () => clearInterval(timer)
  }
}
