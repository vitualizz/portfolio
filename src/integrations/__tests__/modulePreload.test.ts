import { describe, it, expect } from 'vitest'
import { addModulePreloads } from '../modulePreload'

const files: Record<string, string> = {
  '/_astro/page.A.js':
    'import{m as o}from"./motion.B.js";import"./side.C.js";const h=()=>import("./three.D.js");',
  '/_astro/motion.B.js': 'export*from"./util.E.js";export const m=1;',
  '/_astro/side.C.js': 'console.log(1)',
  '/_astro/util.E.js': 'export const u=import.meta.url',
  '/_astro/router.F.js': 'import{m}from"./motion.B.js";'
}
const read = async (path: string) => files[path]
const preloads = (html: string) =>
  [...html.matchAll(/rel="modulepreload" href="([^"]+)"/g)].map(([, p]) => p)

describe('addModulePreloads', () => {
  it('preloads every module script and its static imports, once, before </head>', async () => {
    const html =
      '<html><head><title>x</title></head><body>' +
      '<script type="module" src="/_astro/page.A.js"></script>' +
      '<script type=module src=/_astro/router.F.js></script>' +
      '<script type="module" src="/_astro/page.A.js"></script>' +
      '</body></html>'
    const out = await addModulePreloads(html, read)
    expect(preloads(out)).toEqual([
      '/_astro/page.A.js',
      '/_astro/router.F.js',
      '/_astro/motion.B.js',
      '/_astro/side.C.js',
      '/_astro/util.E.js'
    ])
    expect(out.indexOf('modulepreload')).toBeLessThan(out.indexOf('</head>'))
  })

  it('puts the preloads before the first module script in head', async () => {
    const html =
      '<head><meta charset=utf-8><script>theme()</script>' +
      '<script type=module src=/_astro/side.C.js></script><style>a{}</style></head>'
    const out = await addModulePreloads(html, read)
    const link = out.indexOf('modulepreload')
    expect(link).toBeGreaterThan(out.indexOf('theme()'))
    expect(link).toBeLessThan(out.indexOf('<script type=module'))
  })

  it('leaves dynamic imports, inline scripts and classic scripts alone', async () => {
    const html =
      '<head></head><script type="module">import("./x.js")</script>' +
      '<script src="/classic.js"></script>'
    expect(await addModulePreloads(html, read)).toBe(html)
  })

  it('skips imports it cannot read without failing', async () => {
    const out = await addModulePreloads(
      '<head></head><script type="module" src="/_astro/missing.js"></script>',
      read
    )
    expect(preloads(out)).toEqual(['/_astro/missing.js'])
  })
})
