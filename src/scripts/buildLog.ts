import data from '../data/build-log.json'

export type BuildStep = {
  /** set on the first step of each round; rendered as a divider */
  round?: number
  stage: string
  title_es: string
  title_en: string
  at?: string
  cmd: string
  output_es?: string[]
  output_en?: string[]
  decision_es: string
  decision_en: string
}

export type BuildLog = {
  pr_url?: string
  commits?: number
  lighthouse_before?: number
  lighthouse_after?: number
  steps: BuildStep[]
}

const HOUR_MS = 3_600_000

export const buildLog = data as BuildLog
export const hasBuildLog = buildLog.steps.length > 0

export function buildHours(steps: Pick<BuildStep, 'at'>[]): number | null {
  const first = Date.parse(steps[0]?.at ?? '')
  const last = Date.parse(steps[steps.length - 1]?.at ?? '')
  const hours = Math.round((last - first) / HOUR_MS)
  // NaN (missing or unparseable `at`) and negative spans fail this check too.
  return hours >= 1 ? hours : null
}

export const showLighthouse = (before?: number, after?: number) =>
  before !== undefined && after !== undefined && after > before
