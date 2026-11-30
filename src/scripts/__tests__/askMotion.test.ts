import { describe, it, expect } from 'vitest'
import { wirePlan } from '../askMotion'

const agents = (n: Partial<Record<string, string>> = {}) => ({
  experience: 'idle',
  projects: 'idle',
  skills: 'idle',
  blog: 'idle',
  ...n
})

describe('wirePlan', () => {
  it('keeps every wire still while idle', () => {
    expect(wirePlan('idle', undefined, agents())).toEqual({
      hot: [],
      dim: false,
      ride: [],
      loop: false,
      flash: []
    })
  })

  it('rides the input once while routing', () => {
    const plan = wirePlan('routing', undefined, agents())
    expect(plan.ride).toEqual(['in'])
    expect(plan.loop).toBe(false)
  })

  it('sends one packet to each chosen agent and dims the rest', () => {
    const plan = wirePlan(
      'routed',
      'retrieve',
      agents({ experience: 'lit', projects: 'lit', skills: 'off', blog: 'off' })
    )
    expect(plan.hot).toEqual(['to:experience', 'to:projects'])
    expect(plan.ride).toEqual(plan.hot)
    expect(plan.dim).toBe(true)
  })

  it('loops packets agent → answer only while streaming', () => {
    const n = agents({ experience: 'lit', blog: 'lit', skills: 'off' })
    const plan = wirePlan('streaming', 'retrieve', n)
    expect(plan.ride).toEqual(['from:experience', 'from:blog'])
    expect(plan.hot).toEqual([
      'to:experience',
      'to:blog',
      'from:experience',
      'from:blog'
    ])
    expect(plan.loop).toBe(true)
    expect(wirePlan('done', 'retrieve', n).loop).toBe(false)
  })

  it('takes the direct line in direct mode or when no agent was routed', () => {
    const off = agents({ experience: 'off', projects: 'off' })
    expect(wirePlan('streaming', 'direct', off).ride).toEqual(['direct'])
    expect(wirePlan('routed', 'retrieve', off).ride).toEqual(['direct'])
    expect(wirePlan('done', 'direct', off).hot).toEqual(['direct'])
  })

  it('lights only agents that answered once done', () => {
    const plan = wirePlan(
      'done',
      'retrieve',
      agents({ experience: 'used', projects: 'empty' })
    )
    expect(plan.hot).toEqual(['to:experience', 'from:experience'])
    expect(plan.ride).toEqual([])
  })

  it('shakes the failing node and flashes the wires next to it', () => {
    const error = wirePlan('error', 'retrieve', agents())
    expect(error.shake).toBe('answer')
    expect(error.flash).toContain('from:blog')
    const crash = wirePlan('crash', undefined, agents())
    expect(crash.shake).toBe('router')
    expect(crash.flash).toContain('to:experience')
    expect(crash.ride).toEqual([])
  })
})
