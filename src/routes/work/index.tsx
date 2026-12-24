import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowUpRight } from 'lucide-react'
import { SectionHeader } from '@/components/ui/section-header'
import { caseStudies } from '@/lib/case-studies'

export const Route = createFileRoute('/work/')({
  head: () => ({
    meta: [
      { title: 'Work | Doran Yilla' },
      {
        name: 'description',
        content:
          'Case studies from production client delivery, a full-stack personal application, a Next.js Pokémon explorer, and a labeled AI portfolio project.',
      },
    ],
  }),
  component: WorkIndexPage,
})

function WorkIndexPage() {
  return (
    <main className="relative min-h-screen pt-32 pb-24">
      <div className="pointer-events-none absolute inset-0 bg-hero-glow" />
      <div className="relative mx-auto max-w-5xl px-6">
        <SectionHeader
          eyebrow="Work"
          title="Evidence by system"
          description="Professional work is labeled separately from personal projects. Sections without public evidence are left out."
        />

        <div className="flex flex-col gap-6">
          {caseStudies.map((study) => (
            <article
              key={study.slug}
              className="rounded-2xl border border-border bg-surface p-6 md:p-8"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                {study.evidence}
              </p>
              <h2 className="mt-2 text-2xl font-bold text-foreground">
                {study.title}
              </h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {study.summary}
              </p>
              <Link
                to="/work/$slug"
                params={{ slug: study.slug }}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
              >
                Read the case study
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </article>
          ))}
          {/* TODO: Add the experience assistant back in */}
          {/* <article className="rounded-2xl border border-primary/30 bg-surface p-6 md:p-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              Portfolio project · not production
            </p>
            <h2 className="mt-2 text-2xl font-bold text-foreground">
              Experience assistant
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              A small application on this site that streams an OpenAI answer,
              requests a structured tool call, and writes a note only after
              you confirm. It does not use retrieval, embeddings, or agents.
            </p>
            <Link
              to="/work/experience-assistant"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
            >
              Open the assistant
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </article> */}
        </div>

        <p className="mt-10 text-sm leading-relaxed text-muted-foreground">
          This website is TanStack Start, React, TypeScript, Tailwind CSS, and a
          contact form validated with Zod on the client and the server. It is
          not listed as a featured system.
        </p>
      </div>
    </main>
  )
}
