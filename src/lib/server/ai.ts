import { createOpenAI } from '@ai-sdk/openai'
import { generateText, streamText, type ModelMessage } from 'ai'

const openai = createOpenAI({
  apiKey: import.meta.env.OPENAI_API_KEY
})

export type ChatMessage = { role: string; content: string }

export const OPENAI_MODEL = 'gpt-4o-mini'
export const MAX_OUTPUT_TOKENS = 1000

type AskOptions = {
  system: string
  messages: ChatMessage[]
  fallbackAnswer: string
}

export const jsonAnswer = (answer: string, status = 200) =>
  new Response(JSON.stringify({ answer }), {
    status,
    headers: { 'Content-Type': 'application/json' }
  })

// The public endpoints accept no more than a short chat: bounded tokens per call.
// Earlier answers get more room than questions so follow-ups keep their context.
export const MAX_MESSAGES = 6
export const MAX_CONTENT = 500
export const MAX_ANSWER_CONTENT = 2000

export const normalizeMessages = (value: unknown): ChatMessage[] => {
  if (!Array.isArray(value)) return []

  return value
    .filter((item): item is ChatMessage => {
      if (!item || typeof item !== 'object') return false

      const candidate = item as Partial<ChatMessage>
      return (
        typeof candidate.role === 'string' &&
        typeof candidate.content === 'string'
      )
    })
    .map((item) => ({
      role: item.role,
      content: item.content
        .trim()
        .slice(0, item.role === 'assistant' ? MAX_ANSWER_CONTENT : MAX_CONTENT)
    }))
    .filter((item) => item.content)
    .slice(-MAX_MESSAGES)
}

export const toModelMessage = (message: ChatMessage): ModelMessage => ({
  role: message.role === 'assistant' ? 'assistant' : 'user',
  content: message.content
})

export const streamAskAnswer = ({
  system,
  messages
}: {
  system: string
  messages: ChatMessage[]
}) =>
  streamText({
    model: openai(OPENAI_MODEL),
    system,
    messages: messages.map(toModelMessage),
    maxOutputTokens: MAX_OUTPUT_TOKENS
  })

export const generateRouterDecision = async (
  system: string,
  userText: string
): Promise<string> => {
  if (!import.meta.env.OPENAI_API_KEY) return ''
  const { text } = await generateText({
    model: openai(OPENAI_MODEL),
    system,
    messages: [{ role: 'user', content: userText }],
    temperature: 0,
    maxOutputTokens: 60
  })
  return text
}

export const generateAskAnswer = async ({
  system,
  messages,
  fallbackAnswer
}: AskOptions) => {
  if (!import.meta.env.OPENAI_API_KEY || messages.length === 0) {
    return fallbackAnswer
  }

  try {
    const { text } = await generateText({
      model: openai(OPENAI_MODEL),
      system,
      messages: messages.map(toModelMessage),
      maxOutputTokens: MAX_OUTPUT_TOKENS
    })

    return text.trim() || fallbackAnswer
  } catch (error) {
    return fallbackAnswer
  }
}

export const generateDomainAnswer = async (
  system: string,
  question: string,
  history: { role: 'user' | 'assistant'; content: string }[]
): Promise<string> => {
  const { text } = await generateText({
    model: openai(OPENAI_MODEL),
    system,
    messages: [
      ...history.map(toModelMessage),
      { role: 'user', content: question }
    ],
    maxOutputTokens: 300
  })
  return text
}
