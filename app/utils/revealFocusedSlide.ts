export function revealFocusedSlide(event: FocusEvent) {
  const slider = event.currentTarget
  const link = event.target
  if (!(slider instanceof HTMLElement) || !(link instanceof HTMLElement) || !link.matches(':focus-visible')) return
  if (slider.scrollWidth <= slider.clientWidth) return
  const slide = link.closest('.mobile-slides > *')
  if (slide) slider.scrollLeft += slide.getBoundingClientRect().left - slider.getBoundingClientRect().left
}
