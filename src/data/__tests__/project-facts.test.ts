import { describe, it, expect } from 'vitest'
import projects from '../projects.json'
import experience from '../experience.json'

// A project row shows a year only when experience.json backs it: no invented
// dates on the home.
const dated = projects.filter((p) => p.year)

describe('project years come from experience.json', () => {
  it('finds dated projects', () => {
    expect(dated.length).toBeGreaterThan(0)
  })

  it.each(dated.map((p) => [p.title, p.year]))(
    '%s matches its experience period',
    (title, year) => {
      const job = experience.find((e) => e.company === title)
      expect(job).toBeDefined()
      const from = job!.period.start.slice(0, 4)
      const to = job!.period.end?.slice(0, 4)
      expect(year).toBe(to && to !== from ? `${from}–${to.slice(2)}` : from)
    }
  )
})
