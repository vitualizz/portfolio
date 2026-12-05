import type { AstroIntegration } from 'astro'
import { readFile, readdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

type ReadModule = (path: string) => Promise<string | undefined>

const SCRIPT_TAG = /<script\b([^>]*)>/g
const FIRST_MODULE_OR_HEAD_END = /<script\b[^>]*\btype=["']?module\b|<\/head>/
const STATIC_IMPORT =
  /\b(?:import|export)\s*(?:[^"'();]*?\bfrom\s*)?["']([./][^"']*\.js)["']/g

const attr = (attrs: string, name: string) =>
  attrs.match(new RegExp(`\\b${name}=["']?([^"'\\s>]+)`))?.[1]

export async function addModulePreloads(html: string, readModule: ReadModule) {
  const queue = [...html.matchAll(SCRIPT_TAG)]
    .map(([, attrs]) => attrs)
    .filter((attrs) => attr(attrs, 'type') === 'module')
    .map((attrs) => attr(attrs, 'src'))
    .filter((src): src is string => !!src?.startsWith('/'))

  const modules = new Set<string>()
  while (queue.length) {
    const path = queue.shift()!
    if (modules.has(path)) continue
    modules.add(path)
    const code = await readModule(path)
    for (const [, spec] of code?.matchAll(STATIC_IMPORT) ?? [])
      queue.push(new URL(spec, `http://x${path}`).pathname)
  }

  if (!modules.size) return html
  const links = [...modules]
    .map((path) => `<link rel="modulepreload" href="${path}">`)
    .join('')
  const at = html.search(FIRST_MODULE_OR_HEAD_END)
  return html.slice(0, at) + links + html.slice(at)
}

export default function modulePreload(): AstroIntegration {
  return {
    name: 'module-preload',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const root = fileURLToPath(dir)
        const readModule: ReadModule = (path) =>
          readFile(join(root, path), 'utf8').catch(() => undefined)
        const pages = (await readdir(root, { recursive: true })).filter((f) =>
          f.endsWith('.html')
        )
        await Promise.all(
          pages.map(async (page) => {
            const file = join(root, page)
            const html = await readFile(file, 'utf8')
            await writeFile(file, await addModulePreloads(html, readModule))
          })
        )
      }
    }
  }
}
