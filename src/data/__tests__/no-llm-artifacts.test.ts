import { describe, it, expect } from 'vitest'
import { readFileSync, readdirSync } from 'node:fs'

// Text pasted from an LLM can carry citation markers ("cite: N" in square
// brackets) into the public page.
const sources = [
  { dir: new URL('../', import.meta.url), ext: '.json' },
  { dir: new URL('../../i18n/locale/', import.meta.url), ext: '.ts' }
]

const files = sources.flatMap(({ dir, ext }) =>
  readdirSync(dir)
    .filter((name) => name.endsWith(ext))
    .map((name) => new URL(name, dir))
)

describe('content has no LLM artifacts', () => {
  it('finds the data and locale files', () => {
    expect(files.length).toBeGreaterThan(2)
  })

  it.each(files.map((url) => [url.pathname.split('/src/')[1], url]))(
    '%s has no citation markers',
    (_, url) => {
      expect(readFileSync(url, 'utf8')).not.toMatch(/\[\s*cite\b/i)
    }
  )
})
