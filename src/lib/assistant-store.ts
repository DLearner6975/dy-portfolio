import type { NoteProposal } from '@/lib/assistant-schema'

export interface SavedNote extends NoteProposal {
  id: string
  savedAt: string
}

interface PendingNote {
  id: string
  proposal: NoteProposal
}

const pending = new Map<string, PendingNote>()
const saved: SavedNote[] = []

export function holdProposal(proposal: NoteProposal) {
  const id = crypto.randomUUID()
  pending.set(id, { id, proposal })
  if (pending.size > 20) {
    const oldest = pending.keys().next().value
    if (oldest) pending.delete(oldest)
  }
  return { id, proposal }
}

export function confirmProposal(id: string) {
  const item = pending.get(id)
  if (!item) return null
  pending.delete(id)
  const note: SavedNote = {
    ...item.proposal,
    id,
    savedAt: new Date().toISOString(),
  }
  saved.unshift(note)
  return note
}

export function listNotes() {
  return saved
}
