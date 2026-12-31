import '../styles/player.css'

/**
 * Makes a demo one big button that plays and pauses it.
 *
 * Calls `next` for each step, but only while the demo is on screen. Dark glass
 * with a play icon covers it while it's paused, which is how it starts for
 * people who prefer reduced motion.
 */
export function addPlayer(
  demo: HTMLElement,
  text: { play: string; pause: string },
  next: () => void,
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
  let timer: ReturnType<typeof setInterval> | undefined

  function update() {
    clearInterval(timer)
    if (isPlaying && isSeen) timer = setInterval(next, 1200)
    button.ariaLabel = isPlaying ? text.pause : text.play
    demo.classList.toggle('paused', !isPlaying)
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
    clearInterval(timer)
    observer.disconnect()
    button.remove()
    cover.remove()
  }
}
