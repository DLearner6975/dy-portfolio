import { createFileRoute } from '@tanstack/react-router'
import { confirmSchema } from '@/lib/assistant-schema'
import {
  confirmProposal,
  ensureAssistantSession,
  listNotes,
  withAssistantSessionCookie,
} from '@/lib/assistant-store'

export const Route = createFileRoute('/api/notes')({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const { sessionId, setCookie } = ensureAssistantSession(request)
        return withAssistantSessionCookie(
          Response.json({ notes: listNotes(sessionId) }),
          setCookie,
        )
      },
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

        const parsed = confirmSchema.safeParse(json)
        if (!parsed.success) {
          return withAssistantSessionCookie(
            Response.json(
              { error: 'Confirm a draft before saving a note.' },
              { status: 400 },
            ),
            setCookie,
          )
        }

        const note = confirmProposal(sessionId, parsed.data.id)
        if (!note) {
          return withAssistantSessionCookie(
            Response.json(
              {
                error:
                  'That draft is no longer available. Draft the note again, then confirm it.',
              },
              { status: 404 },
            ),
            setCookie,
          )
        }

        return withAssistantSessionCookie(
          Response.json({ note, notes: listNotes(sessionId) }),
          setCookie,
        )
      },
    },
  },
})
