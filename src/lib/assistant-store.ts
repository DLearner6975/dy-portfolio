import type { NoteProposal } from '@/lib/assistant-schema'

export interface SavedNote extends NoteProposal {
  id: string
  savedAt: string
}

interface PendingNote {
  id: string
  proposal: NoteProposal
}

interface SessionStore {
  pending: Map<string, PendingNote>
  saved: SavedNote[]
}

const SESSION_COOKIE = 'assistant_session'
const SESSION_ID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
const MAX_SESSIONS = 200
const MAX_PENDING_PER_SESSION = 5
const MAX_SAVED_PER_SESSION = 20
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24

const sessions = new Map<string, SessionStore>()

function getSession(sessionId: string) {
  const existing = sessions.get(sessionId)
  if (existing) return existing

  const store: SessionStore = { pending: new Map(), saved: [] }
  sessions.set(sessionId, store)
  if (sessions.size > MAX_SESSIONS) {
    const oldest = sessions.keys().next().value
    if (oldest) sessions.delete(oldest)
  }
  return store
}

export function readAssistantSessionId(request: Request) {
  const cookie = request.headers.get('cookie')
  if (!cookie) return null

  for (const part of cookie.split(';')) {
    const [rawName, ...rest] = part.trim().split('=')
    if (rawName !== SESSION_COOKIE) continue
    const value = rest.join('=')
    return SESSION_ID_PATTERN.test(value) ? value : null
  }

  return null
}

export function ensureAssistantSession(request: Request) {
  const existing = readAssistantSessionId(request)
  if (existing) {
    getSession(existing)
    return { sessionId: existing, setCookie: null as string | null }
  }

  const sessionId = crypto.randomUUID()
  getSession(sessionId)
  const secure = new URL(request.url).protocol === 'https:' ? '; Secure' : ''
  return {
    sessionId,
    setCookie: `${SESSION_COOKIE}=${sessionId}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${SESSION_MAX_AGE_SECONDS}${secure}`,
  }
}

export function withAssistantSessionCookie(
  response: Response,
  setCookie: string | null,
) {
  if (!setCookie) return response
  const headers = new Headers(response.headers)
  headers.append('Set-Cookie', setCookie)
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  })
}

export function holdProposal(sessionId: string, proposal: NoteProposal) {
  const store = getSession(sessionId)
  const id = crypto.randomUUID()
  store.pending.set(id, { id, proposal })
  if (store.pending.size > MAX_PENDING_PER_SESSION) {
    const oldest = store.pending.keys().next().value
    if (oldest) store.pending.delete(oldest)
  }
  return { id, proposal }
}

export function confirmProposal(sessionId: string, id: string) {
  const store = sessions.get(sessionId)
  if (!store) return null

  const item = store.pending.get(id)
  if (!item) return null

  store.pending.delete(id)
  const note: SavedNote = {
    ...item.proposal,
    id,
    savedAt: new Date().toISOString(),
  }
  store.saved.unshift(note)
  if (store.saved.length > MAX_SAVED_PER_SESSION) {
    store.saved.length = MAX_SAVED_PER_SESSION
  }
  return note
}

export function listNotes(sessionId: string) {
  return sessions.get(sessionId)?.saved ?? []
}
