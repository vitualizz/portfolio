import { describe, it, expect } from 'vitest'
import { agentOutcomes, finalState } from '../askPipeline'

describe('agentOutcomes', () => {
  it.each([
    {
      name: 'every routed agent in done → used',
      routed: ['projects', 'skills'],
      done: ['projects', 'skills'],
      expected: { projects: 'used', skills: 'used' }
    },
    {
      name: 'routed agent missing from done → empty',
      routed: ['projects', 'skills'],
      done: ['projects'],
      expected: { projects: 'used', skills: 'empty' }
    },
    {
      name: 'done is null → idle',
      routed: ['experience', 'blog'],
      done: null,
      expected: { experience: 'idle', blog: 'idle' }
    },
    {
      name: 'direct (routed = []) → {}',
      routed: [],
      done: ['projects'],
      expected: {}
    }
  ])('$name', ({ routed, done, expected }) => {
    expect(agentOutcomes(routed, done)).toEqual(expected)
  })
})

describe('finalState', () => {
  it.each([
    {
      name: 'not failed, answer, done → done',
      input: { failed: false, answer: 'hi', done: true },
      expected: 'done'
    },
    {
      name: 'failed → error',
      input: { failed: true, answer: 'hi', done: true },
      expected: 'error'
    },
    {
      name: 'empty answer → error',
      input: { failed: false, answer: '', done: true },
      expected: 'error'
    },
    {
      name: 'no done → error',
      input: { failed: false, answer: 'hi', done: false },
      expected: 'error'
    }
  ])('$name', ({ input, expected }) => {
    expect(finalState(input)).toBe(expected)
  })
})
