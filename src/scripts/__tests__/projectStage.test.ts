import { describe, it, expect } from 'vitest'
import { urlTyping } from '../projectStage'

describe('urlTyping', () => {
  it('skips the step when there is no URL to type', () => {
    expect(urlTyping('', 500)).toBeNull()
  })

  it('types one step per character at 28 ms each', () => {
    expect(urlTyping('patrimore.com', 500)).toEqual({
      duration: 364,
      easing: 'steps(13)'
    })
  })

  it('never runs past the cap (500 ms build, 250 ms swap)', () => {
    expect(urlTyping('inmology.vercel.app', 500)?.duration).toBe(500)
    expect(urlTyping('patrimore.com', 250)?.duration).toBe(250)
  })
})
