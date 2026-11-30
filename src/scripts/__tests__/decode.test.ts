import { describe, it, expect } from 'vitest'
import { decodeFrame } from '../decode'
import { splitWords } from 'src/components/shared/i18nRichText'

const text = 'Senior Fullstack Engineer'

describe('decodeFrame', () => {
  it('scrambles every non-space character at progress 0', () => {
    const frame = decodeFrame(text, 0, () => 0)
    expect(frame).toBe('000000 000000000 00000000')
  })

  it('keeps the length and the spaces at every step', () => {
    for (const p of [-1, 0.1, 0.5, 0.9]) {
      const frame = decodeFrame(text, p)
      expect(frame).toHaveLength(text.length)
      expect([...frame].map((c) => c === ' ')).toEqual(
        [...text].map((c) => c === ' ')
      )
    }
  })

  it('settles a growing prefix and ends on the real text', () => {
    expect(decodeFrame(text, 0.5, () => 0).startsWith('Senior Fulls')).toBe(
      true
    )
    expect(decodeFrame(text, 1)).toBe(text)
    expect(decodeFrame(text, 3)).toBe(text)
  })
})

describe('splitWords', () => {
  it('wraps words, keeps tags and spaces, and counts them', () => {
    const { html, n } = splitWords(
      'Build web<br/><span class="hl">that ships.</span>'
    )
    expect(n).toBe(4)
    expect(html).toBe(
      '<span class="w" style="--i:0">Build</span> <span class="w" style="--i:1">web</span><br/>' +
        '<span class="hl"><span class="w" style="--i:2">that</span> <span class="w" style="--i:3">ships.</span></span>'
    )
  })
})
