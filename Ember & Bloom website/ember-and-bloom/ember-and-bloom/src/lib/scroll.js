export function scrollToId(id) {
  // Wait a frame so a closing drawer has released the page scroll lock.
  requestAnimationFrame(() => requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView()))
}
