import { noteProposalSchema } from '@/lib/assistant-schema'
import type { NoteProposal } from '@/lib/assistant-schema'
import { publicFacts } from '@/lib/public-facts'

const factList = publicFacts.map((fact) => `- ${fact}`).join('\n')

const answerSystem = `You answer questions about Doran Yilla using only the facts below. If a fact is not listed, say that it is not in the public record. Do not invent employers, metrics, dates, or technologies. Do not describe this demo as retrieval-augmented generation, an agent platform, or production AI. Keep the answer under 160 words.

Facts:
${factList}`

const draftSystem = `You prepare an interview note about Doran Yilla. Call proposeInterviewNote. Every basedOn entry must be copied exactly from the fact list. Use only those facts in the bullets. Do not invent anything.

Facts:
${factList}`

function model() {
  return process.env.OPENAI_MODEL || 'gpt-4o-mini'
}

async function openAiError(response: Response) {
  if (response.status === 401) {
    return 'OpenAI rejected the API key.'
  }
  try {
    const body = (await response.json()) as { error?: { message?: string } }
    const message = body.error?.message
    if (
      message &&
      message.length < 180 &&
      !/api key|bearer|sk-/i.test(message)
    ) {
      return message
    }
  } catch {
    /* The body was not JSON. */
  }
  return `OpenAI request failed (${response.status}).`
}

function toTextStream(body: ReadableStream<Uint8Array>) {
  const decoder = new TextDecoder()
  const encoder = new TextEncoder()
  let buffer = ''

  return new ReadableStream<Uint8Array>({
    async start(controller) {
      const reader = body.getReader()
      try {
        let result = await reader.read()
        while (!result.done) {
          buffer += decoder.decode(result.value, { stream: true })
          const lines = buffer.split('\n')
          buffer = lines.pop() ?? ''
          for (const line of lines) {
            const trimmed = line.trim()
            if (!trimmed.startsWith('data:')) continue
            const data = trimmed.slice(5).trim()
            if (!data || data === '[DONE]') continue
            try {
              const json = JSON.parse(data) as {
                choices?: Array<{ delta?: { content?: string } }>
              }
              const token = json.choices?.[0]?.delta?.content
              if (token) controller.enqueue(encoder.encode(token))
            } catch {
              /* Ignore a partial SSE frame. */
            }
          }
          result = await reader.read()
        }
        controller.close()
      } catch (error) {
        controller.error(error)
      }
    },
  })
}

export async function streamAnswer(question: string) {
  const upstream = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: model(),
      stream: true,
      temperature: 0.2,
      messages: [
        { role: 'system', content: answerSystem },
        { role: 'user', content: question },
      ],
    }),
  })

  if (!upstream.ok || !upstream.body) {
    return Response.json({ error: await openAiError(upstream) }, { status: 502 })
  }

  return new Response(toTextStream(upstream.body), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-cache',
    },
  })
}

export async function draftNote(question: string): Promise<NoteProposal> {
  const upstream = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: model(),
      temperature: 0.2,
      messages: [
        { role: 'system', content: draftSystem },
        { role: 'user', content: question },
      ],
      tools: [
        {
          type: 'function',
          function: {
            name: 'proposeInterviewNote',
            description:
              'Propose an interview-prep note. This does not save the note. The user must confirm before anything is written.',
            parameters: {
              type: 'object',
              additionalProperties: false,
              properties: {
                title: { type: 'string' },
                bullets: {
                  type: 'array',
                  minItems: 2,
                  maxItems: 5,
                  items: { type: 'string' },
                },
                basedOn: {
                  type: 'array',
                  minItems: 1,
                  maxItems: 4,
                  items: { type: 'string', enum: [...publicFacts] },
                },
              },
              required: ['title', 'bullets', 'basedOn'],
            },
          },
        },
      ],
      tool_choice: {
        type: 'function',
        function: { name: 'proposeInterviewNote' },
      },
    }),
  })

  if (!upstream.ok) {
    throw new Error(await openAiError(upstream))
  }

  const body = (await upstream.json()) as {
    choices?: Array<{
      message?: {
        tool_calls?: Array<{ function?: { arguments?: string } }>
      }
    }>
  }
  const raw = body.choices?.[0]?.message?.tool_calls?.[0]?.function?.arguments
  if (!raw) {
    throw new Error('The model did not return a structured note. Try again.')
  }

  let parsed: unknown
  try {
    parsed = JSON.parse(raw)
  } catch {
    throw new Error('The model returned invalid JSON. Try again.')
  }

  const proposal = noteProposalSchema.safeParse(parsed)
  if (!proposal.success) {
    throw new Error(
      'The note did not match the required structure or cited a fact that is not public. Try again.',
    )
  }
  return proposal.data
}
