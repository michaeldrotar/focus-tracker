export function getFocusedElement() {
  const activeElement = document.activeElement
  if (!activeElement || activeElement === document.body) return undefined
  return activeElement
}
