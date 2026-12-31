for (const button of document.querySelectorAll<HTMLButtonElement>(
  '[data-copy]',
)) {
  button.addEventListener('click', async () => {
    const block = button.closest('[data-code]')
    const code = [...(block?.querySelectorAll('pre') ?? [])].find(
      (pre) => pre.offsetParent,
    )
    await navigator.clipboard.writeText(code?.textContent ?? '')
    const { copied = '' } = button.dataset
    const label = button.textContent
    if (label === copied) return
    button.textContent = copied
    setTimeout(() => (button.textContent = label), 1500)
  })
}
