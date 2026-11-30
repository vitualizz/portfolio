import type { ExperienceEntry } from '../tools/types'
import type { Lang } from '../types'

export const formatExperience = (
  entries: ExperienceEntry[],
  lang: Lang
): string =>
  entries
    .map((e) => {
      const desc = lang === 'es' ? e.description_es : e.description_en
      const end = e.period.end ?? (lang === 'es' ? 'actualidad' : 'present')
      return [
        `${e.role} @ ${e.company} (${e.period.start} – ${end})`,
        e.tech && `Stack: ${e.tech.join(', ')}`,
        desc
      ]
        .filter(Boolean)
        .join('\n')
    })
    .join('\n\n')
