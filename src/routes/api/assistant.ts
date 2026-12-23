import { createFileRoute } from '@tanstack/react-router'
import { questionSchema } from '@/lib/assistant-schema'
import {
  ensureAssistantSession,
  holdProposal,
  withAssistantSessionCookie,
} from '@/lib/assistant-store'
import { draftNote, streamAnswer } from '@/lib/openai-assistant'

export const Route = createFileRoute('/api/assistant')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { sessionId, setCookie } = ensureAssistantSession(request)

        let json: unknown
        try {
          json = await request.json()
        } catch {
          return withAssistantSessionCookie(
            Response.json({ error: 'Send a JSON body.' }, { status: 400 }),
            setCookie,
          )
        }

        const parsed = questionSchema.safeParse(json)
        if (!parsed.success) {
          return withAssistantSessionCookie(
            Response.json(
              { error: 'Ask a question between 8 and 500 characters.' },
              { status: 400 },
            ),
            setCookie,
          )
        }

        if (!process.env.OPENAI_API_KEY) {
          return withAssistantSessionCookie(
            Response.json(
              {
                error:
                  'OpenAI is not configured. Add OPENAI_API_KEY to the server environment to run this portfolio demo.',
              },
              { status: 503 },
            ),
            setCookie,
          )
        }

        if (parsed.data.mode === 'answer') {
          return withAssistantSessionCookie(
            await streamAnswer(parsed.data.question),
            setCookie,
          )
        }

        try {
          const proposal = await draftNote(parsed.data.question)
          return withAssistantSessionCookie(
            Response.json(holdProposal(sessionId, proposal)),
            setCookie,
          )
        } catch (error) {
          return withAssistantSessionCookie(
            Response.json(
              {
                error:
                  error instanceof Error
                    ? error.message
                    : 'The model did not return a valid note.',
              },
              { status: 502 },
            ),
            setCookie,
          )
        }
      },
    },
  },
})
