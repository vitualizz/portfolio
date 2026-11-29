import { describe, it, expect } from 'vitest'
import { escHtml, renderMd } from '../richText'

const ALLOWED = /<\/?(p|b|code)>|<br\/>/g

describe('escHtml', () => {
  it('escapes markup, quotes and ampersands', () => {
    expect(escHtml(`<script>alert("x")</script> & 'y'`)).toBe(
      '&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt; &amp; &#39;y&#39;'
    )
  })
})

describe('renderMd', () => {
  it('renders bold, inline code and paragraphs', () => {
    expect(renderMd('**hi** use `a < b`\n\nnext\nline')).toBe(
      '<p><b>hi</b> use <code>a &lt; b</code></p><p>next<br/>line</p>'
    )
  })

  it('keeps markup inside bold and code escaped', () => {
    expect(renderMd('**<img src=x onerror=alert(1)>**')).toBe(
      '<p><b>&lt;img src=x onerror=alert(1)&gt;</b></p>'
    )
    expect(renderMd('`"><script>`')).toBe(
      '<p><code>&quot;&gt;&lt;script&gt;</code></p>'
    )
  })

  it('lets nothing unescaped through besides its own tags', () => {
    const hostile = `<a href="javascript:x" onclick='y'>**\`<svg/onload=1>\`**</a>\n\n<iframe>`
    expect(renderMd(hostile).replace(ALLOWED, '')).not.toMatch(/[<>"']/)
  })
})
