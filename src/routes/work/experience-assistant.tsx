import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { publicFacts } from '@/lib/public-facts'
import type { NoteProposal } from '@/lib/assistant-schema'
import type { SavedNote } from '@/lib/assistant-store'

interface DraftResponse {
  id: string
  proposal: NoteProposal
}

export const Route = createFileRoute('/work/experience-assistant')({
  head: () => ({
    meta: [
      { title: 'Experience assistant | Doran Yilla' },
      {
        name: 'description',
        content:
          'A portfolio demo that streams an OpenAI answer, proposes a structured note through tool calling, and saves it only after confirmation. Not production AI experience.',
      },
    ],
  }),
  component: ExperienceAssistantPage,
})

function ExperienceAssistantPage() {
  const [question, setQuestion] = useState(
    'Which production results are safe to talk about in an interview?',
  )
  const [answer, setAnswer] = useState('')
  const [draft, setDraft] = useState<DraftResponse | null>(null)
  const [notes, setNotes] = useState<SavedNote[]>([])
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState<'answer' | 'draft' | 'save' | null>(
    null,
  )

  useEffect(() => {
    let cancelled = false

    void fetch('/api/notes')
      .then(async (response) => {
        if (!response.ok) return
        const body = (await response.json()) as { notes?: SavedNote[] }
        if (!cancelled && body.notes) setNotes(body.notes)
      })
      .catch(() => {
        /* Saved notes stay empty if the list cannot be loaded. */
      })

    return () => {
      cancelled = true
    }
  }, [])

  const ask = async (mode: 'answer' | 'draft') => {
    setError(null)
    setPending(mode)
    if (mode === 'answer') setAnswer('')
    if (mode === 'draft') setDraft(null)

    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode, question }),
      })

      if (!response.ok) {
        const body = (await response.json().catch(() => null)) as {
          error?: string
        } | null
        setError(body?.error || 'The assistant request failed.')
        return
      }

      if (mode === 'draft') {
        setDraft((await response.json()) as DraftResponse)
        return
      }

      if (!response.body) {
        setError('The assistant returned an empty response.')
        return
      }

      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let text = ''
      let result = await reader.read()
      while (!result.done) {
        text += decoder.decode(result.value, { stream: true })
        setAnswer(text)
        result = await reader.read()
      }
      if (!text.trim()) {
        setError('The model returned no answer. Try another question.')
      }
    } catch {
      setError('The assistant could not be reached.')
    } finally {
      setPending(null)
    }
  }

  const confirm = async () => {
    if (!draft) return
    setError(null)
    setPending('save')
    try {
      const response = await fetch('/api/notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: draft.id }),
      })
      const body = (await response.json()) as {
        error?: string
        notes?: SavedNote[]
      }
      if (!response.ok) {
        setError(body.error || 'The note was not saved.')
        return
      }
      setNotes(body.notes ?? [])
      setDraft(null)
    } catch {
      setError('The save request could not be reached.')
    } finally {
      setPending(null)
    }
  }

  return (
    <main className="relative min-h-screen pt-32 pb-24">
      <div className="pointer-events-none absolute inset-0 bg-hero-glow" />
      <div className="relative mx-auto max-w-3xl px-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">
          Portfolio project · not production
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
          Experience assistant
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          This demo answers from a fixed list of public resume facts. It streams
          the reply, and a separate action asks the model for a structured note
          through a tool call. Nothing is stored until you confirm. There is no
          retrieval pipeline, vector database, or agent workflow.
        </p>

        <section className="mt-10 space-y-3 text-sm leading-relaxed text-muted-foreground">
          <h2 className="text-xl font-bold text-foreground">How it is built</h2>
          <p>
            The page is React. “Answer” calls a server route that streams tokens
            from the OpenAI chat API. “Draft a note” calls the same route with
            tool calling forced to <code>proposeInterviewNote</code>. The
            arguments are validated with Zod and held in server memory. “Save
            note” is a second route that writes the note only when that draft id
            still exists.
          </p>
        </section>

        <form
          className="mt-10 space-y-4 rounded-2xl border border-border bg-surface p-6"
          onSubmit={(event) => {
            event.preventDefault()
            void ask('answer')
          }}
        >
          <div className="space-y-2">
            <Label htmlFor="question">Question</Label>
            <Textarea
              id="question"
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              rows={4}
              maxLength={500}
            />
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button type="submit" disabled={pending !== null}>
              {pending === 'answer' && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
              Answer
            </Button>
            <Button
              type="button"
              variant="outline"
              disabled={pending !== null}
              onClick={() => void ask('draft')}
            >
              {pending === 'draft' && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
              Draft a note
            </Button>
          </div>
        </form>

        {error && (
          <div
            role="alert"
            className="mt-6 rounded-xl border border-destructive/20 bg-destructive/10 p-4 text-sm text-destructive"
          >
            {error}
          </div>
        )}

        <section className="mt-8" aria-live="polite">
          <h2 className="text-lg font-bold text-foreground">Answer</h2>
          <p className="mt-3 min-h-16 whitespace-pre-wrap leading-relaxed text-muted-foreground">
            {answer || 'A streamed answer will appear here.'}
          </p>
        </section>

        {draft && (
          <section className="mt-8 rounded-2xl border border-primary/30 bg-surface p-6">
            <h2 className="text-lg font-bold text-foreground">Proposed note</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              This is not saved yet. Confirm to write it on the server.
            </p>
            <h3 className="mt-4 font-semibold text-foreground">
              {draft.proposal.title}
            </h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
              {draft.proposal.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
            <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Based on
            </p>
            <ul className="mt-2 space-y-2 text-sm text-muted-foreground">
              {draft.proposal.basedOn.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Button
                type="button"
                disabled={pending !== null}
                onClick={() => void confirm()}
              >
                {pending === 'save' && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                Save note
              </Button>
              <Button
                type="button"
                variant="outline"
                disabled={pending !== null}
                onClick={() => setDraft(null)}
              >
                Discard
              </Button>
            </div>
          </section>
        )}

        <section className="mt-8">
          <h2 className="text-lg font-bold text-foreground">Saved notes</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Saved for this browser session on the server. Restarting the app
            clears them. Nothing is emailed.
          </p>
          {notes.length === 0 ? (
            <p className="mt-3 text-sm text-muted-foreground">
              No notes saved in this session.
            </p>
          ) : (
            <ul className="mt-4 space-y-4">
              {notes.map((note) => (
                <li
                  key={note.id}
                  className="rounded-2xl border border-border bg-surface p-4"
                >
                  <p className="font-semibold text-foreground">{note.title}</p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                    {note.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          )}
        </section>

        <details className="mt-10 rounded-2xl border border-border bg-surface p-5">
          <summary className="cursor-pointer font-semibold text-foreground">
            Public facts this demo is allowed to use
          </summary>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
            {publicFacts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </details>
      </div>
    </main>
  )
}
