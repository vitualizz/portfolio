import { describe, it, expect, vi } from 'vitest'
import { INTENT_EVENTS, onFirstInteraction } from '../motion'

describe('onFirstInteraction', () => {
  it('fires once, whatever intent signals follow', () => {
    const target = new EventTarget()
    const cb = vi.fn()
    onFirstInteraction(cb, target)
    INTENT_EVENTS.forEach((type) => target.dispatchEvent(new Event(type)))
    target.dispatchEvent(new Event('pointermove'))
    expect(cb).toHaveBeenCalledTimes(1)
  })

  it('ignores clicks, which must never carry the GSAP import', () => {
    const target = new EventTarget()
    const cb = vi.fn()
    onFirstInteraction(cb, target)
    target.dispatchEvent(new Event('click'))
    expect(cb).not.toHaveBeenCalled()
  })

  it('never fires once cancelled (page swapped before any input)', () => {
    const target = new EventTarget()
    const cb = vi.fn()
    const cancel = onFirstInteraction(cb, target)
    cancel()
    target.dispatchEvent(new Event('wheel'))
    expect(cb).not.toHaveBeenCalled()
  })
})
