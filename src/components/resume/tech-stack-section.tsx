import { useState } from 'react'
import type { Dispatch, SetStateAction } from 'react'
import {
  Cloud,
  Code2,
  Database,
  Filter,
  FlaskConical,
  Layout,
  Search,
  Server,
  X,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { experience as timeline, resumeStack } from '@/lib/data'
import { TechBadge } from '@/components/resume/tech-badge'

const stackIcons = {
  Frontend: Layout,
  Backend: Server,
  Cloud: Cloud,
  Database: Database,
  'Testing & Tools': FlaskConical,
} as const

type StackTitle = keyof typeof stackIcons

function isStackTitle(title: string): title is StackTitle {
  return title in stackIcons
}

const stack = resumeStack.map((group) => ({
  ...group,
  icon: isStackTitle(group.title) ? stackIcons[group.title] : Layout,
}))

const techFrequency = (() => {
  const counts: Record<string, number> = {}
  for (const job of timeline) {
    for (const tag of job.tags) {
      counts[tag] = (counts[tag] || 0) + 1
    }
  }
  return counts
})()

export function TechStackSection({
  techFilter,
  setTechFilter,
  setActiveJobIdx,
}: {
  techFilter: string[]
  setTechFilter: Dispatch<SetStateAction<string[]>>
  setActiveJobIdx: (i: number) => void
}) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<string | 'all'>('all')

  const filteredStack = stack
    .map((group) => ({
      ...group,
      items: group.items.filter(
        (t) =>
          (category === 'all' || group.title === category) &&
          t.toLowerCase().includes(query.toLowerCase()),
      ),
    }))
    .filter((group) => group.items.length > 0)

  const isFilteredView = category !== 'all' || query.length > 0

  const allTechCount = stack.flatMap((g) => g.items).length
  const visibleCount = filteredStack.flatMap((g) => g.items).length

  const onTechClick = (tech: string) => {
    const already = techFilter.includes(tech)
    setTechFilter((current) =>
      current.includes(tech)
        ? current.filter((item) => item !== tech)
        : [...current, tech],
    )

    if (!already) {
      const firstMatch = timeline.findIndex((j) => j.tags.includes(tech))
      if (firstMatch >= 0) {
        setActiveJobIdx(firstMatch)
        const el = document.getElementById('experience')
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
  }

  return (
    <section className="relative py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <div className="h-px w-8 bg-primary/60" />
              <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                Tech Stack
              </span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Tools I build with
            </h2>
            <p className="mt-2 max-w-xl text-muted-foreground">
              Click one or more technologies to filter the experience section
              below and see where they were used.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:items-end">
            <div className="relative w-full sm:w-64">
              <label htmlFor="tech-search" className="sr-only">
                Find a technology
              </label>
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                id="tech-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Find a technology..."
                className="h-10 w-full rounded-full border border-border bg-surface pl-9 pr-8 text-sm text-foreground outline-none ring-ring transition-all placeholder:text-muted-foreground focus:border-primary/40 focus:ring-2 focus:ring-primary/20"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:text-foreground"
                  aria-label="Clear search"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              ) : null}
            </div>

            {techFilter.length > 0 ? (
              <button
                type="button"
                onClick={() => setTechFilter([])}
                className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-medium text-primary transition-all hover:bg-primary/15"
              >
                <Filter className="h-3 w-3 shrink-0" />
                <span className="truncate">
                  Filtering: {techFilter.join(', ')}
                </span>
                <X className="h-3 w-3 shrink-0" />
              </button>
            ) : null}
          </div>
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setCategory('all')}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all',
              category === 'all'
                ? 'border-primary/50 bg-primary/15 text-primary shadow-[0_0_15px_-6px_var(--glow)]'
                : 'border-border bg-surface text-muted-foreground hover:border-primary/30 hover:text-foreground',
            )}
          >
            <Code2 className="h-3.5 w-3.5" />
            All
          </button>
          {stack.map((group) => {
            const Icon = group.icon
            return (
              <button
                key={group.title}
                type="button"
                onClick={() =>
                  setCategory(category === group.title ? 'all' : group.title)
                }
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all',
                  category === group.title
                    ? 'border-primary/50 bg-primary/15 text-primary shadow-[0_0_15px_-6px_var(--glow)]'
                    : 'border-border bg-surface text-muted-foreground hover:border-primary/30 hover:text-foreground',
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {group.title}
              </button>
            )
          })}
        </div>

        <div
          className={cn(
            'grid gap-4',
            isFilteredView
              ? 'mx-auto max-w-4xl md:grid-cols-2'
              : 'md:grid-cols-2 lg:grid-cols-12',
          )}
        >
          {filteredStack.map((group, gi) => {
            const Icon = group.icon
            const span = !isFilteredView
              ? group.title === 'Frontend'
                ? 'lg:col-span-7'
                : group.title === 'Backend'
                  ? 'lg:col-span-5'
                  : group.title === 'Cloud'
                    ? 'lg:col-span-7'
                    : group.title === 'Database'
                      ? 'lg:col-span-5'
                      : 'lg:col-span-12'
              : ''
            return (
              <div
                key={group.title}
                className={cn(
                  'animate-fade-in-up group relative overflow-hidden rounded-2xl border border-border bg-surface p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:bg-surface-elevated hover:shadow-[0_24px_60px_-16px_var(--glow)]',
                  span,
                )}
                style={{ animationDelay: `${gi * 80}ms` }}
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-primary/[0.04] via-transparent to-transparent" />

                <div className="relative mb-4 flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="inline-flex rounded-xl bg-primary/10 p-2.5 text-primary shadow-[0_0_20px_-8px_var(--glow)] ring-1 ring-primary/10 backdrop-blur-sm transition-all group-hover:bg-primary/15 group-hover:ring-primary/25">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground">
                        {group.title}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        {group.description}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-border bg-background px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
                    {group.items.length}
                  </span>
                </div>

                <div className="relative flex flex-wrap gap-2">
                  {group.items.map((t) => {
                    const freq = techFrequency[t] || 0
                    return (
                      <div key={t} className="group/tech relative">
                        <TechBadge
                          name={t}
                          active={techFilter.includes(t)}
                          onClick={() => onTechClick(t)}
                        />
                        {freq > 0 ? (
                          <span className="pointer-events-none absolute -right-1 -top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-primary text-[8px] font-bold text-primary-foreground opacity-0 transition-opacity group-hover/tech:opacity-100">
                            {freq}
                          </span>
                        ) : null}
                      </div>
                    )
                  })}
                </div>

                {!isFilteredView && group.title === 'Frontend' ? (
                  <div className="pointer-events-none absolute -bottom-6 -right-6 h-32 w-32 rounded-full bg-primary/5 blur-2xl" />
                ) : null}
              </div>
            )
          })}
        </div>

        {visibleCount === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-border bg-surface p-8 text-center">
            <p className="text-muted-foreground">
              No technologies match "{query}".
            </p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="mt-2 text-sm font-medium text-primary hover:underline"
            >
              Clear search
            </button>
          </div>
        ) : null}

        <p className="mt-4 text-center text-xs text-muted-foreground">
          Showing {visibleCount} of {allTechCount} technologies
        </p>
      </div>
    </section>
  )
}
