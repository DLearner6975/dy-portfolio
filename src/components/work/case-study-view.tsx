import { Link } from '@tanstack/react-router'
import { ArrowLeft, ExternalLink, Github } from 'lucide-react'
import type { CaseStudy } from '@/lib/case-studies'

export function CaseStudyView({ study }: { study: CaseStudy }) {
  return (
    <main className="relative min-h-screen pt-32 pb-24">
      <div className="pointer-events-none absolute inset-0 bg-hero-glow" />
      <article className="relative mx-auto max-w-3xl px-6">
        <Link
          to="/work"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          All work
        </Link>

        <p className="mt-8 text-xs font-semibold uppercase tracking-widest text-primary">
          {study.eyebrow}
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
          {study.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          {study.summary}
        </p>

        <dl className="mt-6 flex flex-col gap-2 text-sm text-muted-foreground">
          <div>
            <dt className="inline font-semibold text-foreground">Role: </dt>
            <dd className="inline">{study.role}</dd>
          </div>
          {study.period && (
            <div>
              <dt className="inline font-semibold text-foreground">
                Period:{' '}
              </dt>
              <dd className="inline">{study.period}</dd>
            </div>
          )}
          <div>
            <dt className="inline font-semibold text-foreground">
              Evidence:{' '}
            </dt>
            <dd className="inline">{study.evidence}</dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap gap-2">
          {study.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>

        {(study.links?.demo || study.links?.repo) && (
          <div className="mt-6 flex flex-wrap gap-3">
            {study.links.demo && (
              <a
                href={study.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
              >
                <ExternalLink className="h-4 w-4" />
                Live app
              </a>
            )}
            {study.links.repo && (
              <a
                href={study.links.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-foreground"
              >
                <Github className="h-4 w-4" />
                Source
              </a>
            )}
          </div>
        )}

        {study.image && (
          <img
            src={study.image}
            alt={`${study.title} screenshot`}
            width={1280}
            height={800}
            className="mt-10 h-auto w-full rounded-2xl border border-border"
          />
        )}

        <div className="mt-12 space-y-10">
          {study.sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-2xl font-bold text-foreground">
                {section.title}
              </h2>
              <div className="mt-3 space-y-4">
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="leading-relaxed text-muted-foreground"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </article>
    </main>
  )
}
