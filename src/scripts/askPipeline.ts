export type AgentOutcome = 'used' | 'empty' | 'idle'

export function agentOutcomes(
  routed: string[],
  doneAgents: string[] | null
): Record<string, AgentOutcome> {
  return Object.fromEntries(
    routed.map((key) => [
      key,
      doneAgents === null ? 'idle' : doneAgents.includes(key) ? 'used' : 'empty'
    ])
  )
}

export function finalState(r: {
  failed: boolean
  answer: string
  done: boolean
}): 'done' | 'error' {
  return !r.failed && r.answer !== '' && r.done ? 'done' : 'error'
}
