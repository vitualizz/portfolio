import type { APIRoute } from 'astro'
import { getCollection } from 'astro:content'
import { loadExperience, loadProjects, loadSkills } from 'src/ia/tools/loaders'
import { formatExperience } from 'src/ia/formatters/experience.formatter'
import { formatProjects } from 'src/ia/formatters/projects.formatter'
import { formatSkills } from 'src/ia/formatters/skills.formatter'
import { CV_PATH_BY_LANG, withLangPath } from 'src/i18n/constants'
import en from 'src/i18n/locale/en'

export const prerender = true

export const GET: APIRoute = async ({ site }) => {
  const url = (path: string) => new URL(path, site).href
  const posts = (await getCollection('blog', (e) => e.data.lang === 'en'))
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
    .map((p) => {
      const [slug] = p.slug.split('/')
      return `- [${p.data.title}](${url(withLangPath('en', `/blog/${slug}/`))}): ${p.data.shortDescription}`
    })

  const body = [
    '# Lee Palacios',
    `> ${en.seo.description}`,
    'Based in Lima, Peru (UTC−5). Spanish (native), English (B2). The site is in Spanish (/es/) and English (/en/).',
    '## Resume',
    `- [Resume in English (PDF)](${url(CV_PATH_BY_LANG.en)})\n- [CV in Spanish (PDF)](${url(CV_PATH_BY_LANG.es)})`,
    '## Experience',
    formatExperience(loadExperience(), 'en'),
    '## Projects',
    formatProjects(loadProjects(), 'en'),
    '## Skills',
    formatSkills(loadSkills()),
    '## Writing',
    posts.join('\n'),
    '## Contact',
    `- [Contact form](${url(withLangPath('en', '#contact'))})\n- [LinkedIn](https://www.linkedin.com/in/vitualizz)\n- [GitHub](https://github.com/vitualizz)`
  ].join('\n\n')

  return new Response(`${body}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  })
}
