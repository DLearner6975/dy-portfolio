import { z } from 'zod'
import { publicFacts } from '@/lib/public-facts'

export const questionSchema = z.object({
  mode: z.enum(['answer', 'draft']),
  question: z.string().trim().min(8).max(500),
})

export const noteProposalSchema = z.object({
  title: z.string().trim().min(3).max(120),
  bullets: z.array(z.string().trim().min(3).max(240)).min(2).max(5),
  basedOn: z
    .array(z.enum(publicFacts))
    .min(1)
    .max(4),
})

export const confirmSchema = z.object({
  id: z.string().uuid(),
})

export const savedNoteSchema = noteProposalSchema.extend({
  id: z.string().uuid(),
  savedAt: z.string().min(1),
})

export const draftResponseSchema = z.object({
  id: z.string().uuid(),
  proposal: noteProposalSchema,
})

export const notesResponseSchema = z.object({
  notes: z.array(savedNoteSchema),
})

export const assistantErrorSchema = z.object({
  error: z.string().optional(),
})

export type NoteProposal = z.infer<typeof noteProposalSchema>
export type SavedNote = z.infer<typeof savedNoteSchema>
export type DraftResponse = z.infer<typeof draftResponseSchema>
