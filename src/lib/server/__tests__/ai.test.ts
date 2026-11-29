import { describe, it, expect } from 'vitest'
import {
  MAX_ANSWER_CONTENT,
  MAX_CONTENT,
  MAX_MESSAGES,
  normalizeMessages
} from '../ai'

describe('normalizeMessages', () => {
  it('keeps only the last messages', () => {
    const many = Array.from({ length: 10 }, (_, i) => ({
      role: 'user',
      content: `q${i}`
    }))
    const out = normalizeMessages(many)
    expect(out).toHaveLength(MAX_MESSAGES)
    expect(out.at(-1)?.content).toBe('q9')
  })

  it('caps each message and trims it', () => {
    const [msg] = normalizeMessages([
      { role: 'user', content: `  ${'x'.repeat(6000)}` }
    ])
    expect(msg.content).toHaveLength(MAX_CONTENT)
  })

  it('gives earlier answers more room than questions', () => {
    const [msg] = normalizeMessages([
      { role: 'assistant', content: 'y'.repeat(6000) }
    ])
    expect(msg.content).toHaveLength(MAX_ANSWER_CONTENT)
  })

  it('drops non-string and empty content', () => {
    expect(
      normalizeMessages([
        { role: 'user', content: 42 },
        { role: 'user', content: '   ' },
        null,
        'hi',
        { role: 'assistant', content: 'ok' }
      ])
    ).toEqual([{ role: 'assistant', content: 'ok' }])
  })

  it('returns nothing for a body that is not a list', () => {
    expect(normalizeMessages({ role: 'user', content: 'hi' })).toEqual([])
  })
})
