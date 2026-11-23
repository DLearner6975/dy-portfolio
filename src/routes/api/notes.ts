import { createFileRoute } from '@tanstack/react-router'
import { confirmSchema } from '@/lib/assistant-schema'
import { confirmProposal, listNotes } from '@/lib/assistant-store'

export const Route = createFileRoute('/api/notes')({
  server: {
    handlers: {
      GET: async () => {
        return Response.json({ notes: listNotes() })
      },
      POST: async ({ request }) => {
        let json: unknown
        try {
          json = await request.json()
        } catch {
          return Response.json({ error: 'Send a JSON body.' }, { status: 400 })
        }

        const parsed = confirmSchema.safeParse(json)
        if (!parsed.success) {
          return Response.json(
            { error: 'Confirm a draft before saving a note.' },
            { status: 400 },
          )
        }

        const note = confirmProposal(parsed.data.id)
        if (!note) {
          return Response.json(
            {
              error:
                'That draft is no longer available. Draft the note again, then confirm it.',
            },
            { status: 404 },
          )
        }

        return Response.json({ note, notes: listNotes() })
      },
    },
  },
})
