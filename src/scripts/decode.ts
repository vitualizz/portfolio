import { motionAllowed } from 'src/scripts/motion'

const GLYPHS = '01<>/_-=+*#$'

// The settled prefix grows with progress (0..1); every other non-space
// character is a random glyph. Spaces never change, so wrap points stay put.
export function decodeFrame(
  text: string,
  progress: number,
  rand: () => number = Math.random
): string {
  const settled = Math.floor(text.length * Math.min(Math.max(progress, 0), 1))
  return (
    text.slice(0, settled) +
    text
      .slice(settled)
      .replace(/\S/g, () => GLYPHS[Math.floor(rand() * GLYPHS.length)])
  )
}

// Set `el` in --font-mono so the width is constant (no CLS); keep the real
// text in an .sr-only twin and mark `el` aria-hidden.
export function decode(el: HTMLElement, text: string, ms = 500, delay = 0) {
  // Late calls (slow load, soft navigation) skip to the end: no late flicker.
  if (!motionAllowed() || performance.now() > 1500) {
    el.textContent = text
    return
  }
  const start = performance.now() + delay
  const tick = (now: number) => {
    const progress = (now - start) / ms
    el.textContent = decodeFrame(text, progress)
    if (progress < 1) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}
