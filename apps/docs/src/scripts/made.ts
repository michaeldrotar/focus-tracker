/**
 * Slides a gallery page's code open and closed as the address changes between
 * the page and its code. Both addresses also work as normal links.
 */
export function addMade(
  page: HTMLElement,
  /** Runs after it opens, and before it slides away. */
  onToggle: (isOpen: boolean) => void,
) {
  const made = document.querySelector<HTMLElement>('.made')!
  const frame = made.querySelector('iframe')!
  const close = made.querySelector<HTMLAnchorElement>('.close')!
  const opener = page.querySelector<HTMLAnchorElement>('a[href$="/code"]')!
  const { codeTitle = '', pageTitle = '' } = made.dataset
  let isOpen = false

  async function update() {
    const shouldOpen = /\/code\/?$/.test(location.pathname)
    if (isOpen === shouldOpen) return
    isOpen = shouldOpen
    page.inert = isOpen
    document.documentElement.toggleAttribute('data-made', isOpen)
    document.title = isOpen ? codeTitle : pageTitle
    if (isOpen) {
      if (!frame.src) frame.src = close.href
      if (!made.matches(':popover-open')) made.showPopover()
      // Starts from the closed look, so that it slides.
      made.getBoundingClientRect()
      made.classList.add('open')
      close.focus({ preventScroll: true })
      onToggle(true)
    } else {
      made.classList.remove('open')
      opener.focus({ preventScroll: true })
      onToggle(false)
      const moves = made.getAnimations({ subtree: true })
      await Promise.allSettled(moves.map(({ finished }) => finished))
      if (!isOpen) made.hidePopover()
    }
  }

  function open() {
    history.pushState({ isFromPage: true }, '', opener.href)
    update()
  }
  function leave() {
    if (history.state?.isFromPage) {
      history.back()
    } else {
      history.pushState(null, '', close.href)
      update()
    }
  }

  for (const [link, go] of [
    [opener, open],
    [close, leave],
  ] as const) {
    link.addEventListener('click', (event) => {
      // Leaves new tabs and windows to the browser.
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return
      }
      event.preventDefault()
      go()
    })
  }
  addEventListener('popstate', update)
  addEventListener('keydown', ({ key }) => {
    if (isOpen && key === 'Escape') leave()
  })

  return {
    update,
    isOpen: () => isOpen,
    next: () => frame.contentWindow?.postMessage('next', location.origin),
  }
}
