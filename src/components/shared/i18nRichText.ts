const ALLOWED_TAGS = new Set(['span', 'em', 'strong', 'b', 'br'])
const ALLOWED_CLASSES = new Set([
  'hl',
  'hl-soft',
  'hl-title',
  'text-ink',
  'text-white',
  'text-mint',
  'not-italic',
  'text-nowrap'
])

function sanitizeClasses(rawClass: string | undefined): string {
  if (!rawClass) return ''

  const valid = rawClass
    .split(/\s+/)
    .map((token) => token.trim())
    .filter(Boolean)
    .filter((token) => ALLOWED_CLASSES.has(token))

  if (valid.length > 0) return valid.join(' ')

  return 'hl'
}

export function safeI18nHtml(input: string): string {
  if (!input) return ''

  const withoutDangerousBlocks = input
    .replace(/<\s*script[^>]*>[\s\S]*?<\s*\/\s*script\s*>/gi, '')
    .replace(/<\s*style[^>]*>[\s\S]*?<\s*\/\s*style\s*>/gi, '')

  return withoutDangerousBlocks.replace(
    /<\/?([a-z0-9-]+)([^>]*)>/gi,
    (full, rawTag, rawAttrs) => {
      const tag = String(rawTag).toLowerCase()
      const isClosingTag = full.startsWith('</')

      if (!ALLOWED_TAGS.has(tag)) return ''

      if (isClosingTag) {
        if (tag === 'br') return ''
        return `</${tag}>`
      }

      if (tag === 'br') return '<br/>'

      const classMatch = String(rawAttrs || '').match(
        /\bclass\s*=\s*(['"])(.*?)\1/i
      )
      const safeClass = sanitizeClasses(classMatch?.[2])

      return safeClass ? `<${tag} class="${safeClass}">` : `<${tag}>`
    }
  )
}

// Runs after safeI18nHtml (the sanitizer strips `style`). Each word becomes
// <span class="w" style="--i:N">; `n` is the word count for the caller's --n.
export function splitWords(html: string): { html: string; n: number } {
  let n = 0
  const out = html
    .split(/(<[^>]+>|\s+)/)
    .map((tok) =>
      !tok || tok.startsWith('<') || !tok.trim()
        ? tok
        : `<span class="w" style="--i:${n++}">${tok}</span>`
    )
    .join('')
  return { html: out, n }
}
