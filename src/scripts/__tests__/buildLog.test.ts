import { describe, it, expect } from 'vitest'
import { buildHours, showLighthouse } from '../buildLog'

const at = (time: string) => ({ at: `2026-11-29T${time}:00-05:00` })

describe('buildHours', () => {
  it.each([
    {
      name: '03:15 → 08:45 gives 6',
      steps: [at('03:15'), at('04:06'), at('08:45')],
      expected: 6
    },
    {
      name: 'missing last at gives null',
      steps: [at('03:15'), {}],
      expected: null
    },
    {
      name: 'unparseable at gives null',
      steps: [at('03:15'), { at: 'tonight' }],
      expected: null
    },
    {
      name: 'span under 30 min gives null',
      steps: [at('03:15'), at('03:40')],
      expected: null
    },
    {
      name: 'last step earlier than the first gives null',
      steps: [at('08:45'), at('03:15')],
      expected: null
    },
    {
      name: 'a pr step in the middle is the end of the span',
      steps: [at('03:15'), { ...at('17:14'), stage: 'pr' }, at('18:11')],
      expected: 14
    },
    { name: '[] gives null', steps: [], expected: null }
  ])('$name', ({ steps, expected }) => {
    expect(buildHours(steps)).toBe(expected)
  })
})

describe('showLighthouse', () => {
  it.each([
    { name: '62 → 91 is true', before: 62, after: 91, expected: true },
    { name: '91 → 91 is false', before: 91, after: 91, expected: false },
    { name: '91 → 62 is false', before: 91, after: 62, expected: false },
    {
      name: 'missing after is false',
      before: 62,
      after: undefined,
      expected: false
    }
  ])('$name', ({ before, after, expected }) => {
    expect(showLighthouse(before, after)).toBe(expected)
  })
})
