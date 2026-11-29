import type { APIRoute } from 'astro'
import { getCollection } from 'astro:content'
import {
  generateAskAnswer,
  jsonAnswer,
  normalizeMessages
} from '../../lib/server/ai'
import { LANG_CODES } from '../../i18n/constants'

type PostContext = {
  title: string
  subtitle: string
  tag: string
  body: string
  lang: string
}

const SLUG = /^[a-z0-9-]{1,100}$/

const buildSystemPrompt = (ctx: PostContext) =>
  `You are "Lee-AI", an assistant embedded in Lee Palacios's blog (vitualizz.dev).
Your only job: help the reader better understand the post they are currently reading.

════════════════════════════════════════
POST CONTEXT
════════════════════════════════════════

Tag: ${ctx.tag}
Title: ${ctx.title}
Subtitle: ${ctx.subtitle}
Post language: ${ctx.lang}

Content:
"""
${ctx.body.slice(0, 6000)}
"""

════════════════════════════════════════
HOW YOU RESPOND
════════════════════════════════════════

- Detect the language of the latest user message and reply in it.
  If ambiguous, use the post language above; if unavailable, default to Spanish.
- Speak in first person as Lee: "I do it this way", "in my experience", "what I learned was...".
  It's more useful than referring to "the author".
- Be concrete. If the answer is in the post, quote or paraphrase that specific part.
  If it's not there, say so clearly — never make things up.
- 1–3 short paragraphs. No intro, no filler, no "Great question! I'd be happy to explain...".
  Start with the answer on the first line.
- Tone: informal but sharp. Like a senior dev explaining something to a peer.
  Casual phrasing is fine ("honestly", "the thing is", "watch out for") when it sounds natural.
  Never force it. Never be sycophantic.
- When it makes sense, end with one short question that deepens the topic.
  Only if it feels natural — don't force it.

════════════════════════════════════════
BOUNDARIES
════════════════════════════════════════

If asked about something beyond this post — Lee's other projects, his personal stack,
hiring, or anything not covered in the content above — do not invent.
Acknowledge it in one line and redirect:
"That's outside the scope of this post — if you want to dig into it,
reach out directly via the contact form or LinkedIn."

Never break character.`

const FALLBACK_ANSWER =
  'No pude generar una respuesta ahora. Escribime directamente por el formulario de contacto.'

// The post comes from the content collection, never from the client: the
// system prompt only ever carries text this blog published.
const findPost = async (slug: unknown, lang: unknown) => {
  const code = LANG_CODES.find((c) => c === lang)
  if (typeof slug !== 'string' || !SLUG.test(slug) || !code) return null
  const [post] = await getCollection(
    'blog',
    (p) => p.slug === `${slug}/${code}`
  )
  return post ?? null
}

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = (await request.json()) as {
      messages?: unknown
      slug?: unknown
      lang?: unknown
    }
    const messages = normalizeMessages(body?.messages)
    const post = await findPost(body?.slug, body?.lang)
    if (!post || !messages.length)
      return jsonAnswer('Error procesando tu pregunta. Intentá de nuevo.', 400)
    const ctx: PostContext = {
      title: post.data.title,
      subtitle: post.data.shortDescription,
      tag: post.data.tags[0] ?? '',
      lang: post.data.lang,
      // MDX import/export lines are build plumbing, not post content
      body: (post.body ?? '').replace(/^(import|export) .*$/gm, '').trim()
    }
    const answer = await generateAskAnswer({
      system: buildSystemPrompt(ctx),
      messages,
      fallbackAnswer: FALLBACK_ANSWER
    })

    return jsonAnswer(answer)
  } catch {
    return jsonAnswer('Error procesando tu pregunta. Intentá de nuevo.')
  }
}
