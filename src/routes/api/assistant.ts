import { createFileRoute } from '@tanstack/react-router'
import { questionSchema } from '@/lib/assistant-schema'
import { holdProposal } from '@/lib/assistant-store'
import { draftNote, streamAnswer } from '@/lib/openai-assistant'

export const Route = createFileRoute('/api/assistant')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let json: unknown
        try {
          json = await request.json()
        } catch {
          return Response.json({ error: 'Send a JSON body.' }, { status: 400 })
        }

        const parsed = questionSchema.safeParse(json)
        if (!parsed.success) {
          return Response.json(
            { error: 'Ask a question between 8 and 500 characters.' },
            { status: 400 },
          )
        }

        if (!process.env.OPENAI_API_KEY) {
          return Response.json(
            {
              error:
                'OpenAI is not configured. Add OPENAI_API_KEY to the server environment to run this portfolio demo.',
            },
            { status: 503 },
          )
        }

        if (parsed.data.mode === 'answer') {
          return streamAnswer(parsed.data.question)
        }

        try {
          const proposal = await draftNote(parsed.data.question)
          return Response.json(holdProposal(proposal))
        } catch (error) {
          return Response.json(
            {
              error:
                error instanceof Error
                  ? error.message
                  : 'The model did not return a valid note.',
            },
            { status: 502 },
          )
        }
      },
    },
  },
})
