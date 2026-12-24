import { Link } from '@tanstack/react-router'
import { ArrowUpRight } from 'lucide-react'
import { SectionHeader } from '@/components/ui/section-header'
import { featuredCaseStudies } from '@/lib/case-studies'

export function Projects() {
  return (
    <section id="work" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 bg-radial-glow opacity-50" />
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Selected work"
          title="Systems, not demos"
          description="Two pieces of evidence: production delivery for a federal client, and a personal application that runs from the UI to SQL Server."
        />

        <div className="flex flex-col gap-8">
          {featuredCaseStudies.map((study) => (
            <article
              key={study.slug}
              className="overflow-hidden rounded-2xl border border-border bg-surface p-6 shadow-sm md:p-8"
            >
              <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-10">
                {study.image && (
                  <div className="lg:w-2/5 lg:flex-shrink-0">
                    <img
                      src={study.image}
                      alt={`${study.title} screenshot`}
                      width={1280}
                      height={800}
                      loading="lazy"
                      className="h-auto w-full rounded-xl border border-border"
                    />
                  </div>
                )}
                <div className="flex-1">
                  <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                    {study.evidence}
                  </p>
                  <h3 className="mt-2 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                    {study.title}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                    {study.summary}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {study.tags.slice(0, 6).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link
                    to="/work/$slug"
                    params={{ slug: study.slug }}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                  >
                    Read the case study
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/work"
            className="text-sm font-semibold text-primary hover:underline"
          >
            All work, including the Pokémon explorer and the AI portfolio project
          </Link>
        </div>
      </div>
    </section>
  )
}
