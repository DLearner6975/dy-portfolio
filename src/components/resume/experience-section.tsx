import { useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { Briefcase } from 'lucide-react'
import { cn } from '@/lib/utils'
import { experience as timeline } from '@/lib/data'
import { ElevatedCard } from '@/components/ui/elevated-card'
import { TechBadge } from '@/components/resume/tech-badge'

export function ExperienceSection({
  techFilter,
  setTechFilter,
  activeJobIdx,
  setActiveJobIdx,
}: {
  techFilter: string | null
  setTechFilter: (t: string | null) => void
  activeJobIdx: number
  setActiveJobIdx: (i: number) => void
}) {
  const [collapsedJobIdx, setCollapsedJobIdx] = useState<number | null>(null)
  const railRef = useRef<HTMLDivElement | null>(null)

  const allTechs = Array.from(new Set(timeline.flatMap((j) => j.tags)))
  const active = timeline[activeJobIdx] ?? timeline[0]
  const isDimmed = (i: number) =>
    techFilter !== null && !timeline[i].tags.includes(techFilter)

  const onRailKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveJobIdx(Math.min(timeline.length - 1, activeJobIdx + 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveJobIdx(Math.max(0, activeJobIdx - 1))
    }
  }

  return (
    <section id="experience" className="relative py-14 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-border" />
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary">
            <Briefcase className="h-4 w-4" /> Experience
          </span>
          <div className="h-px flex-1 bg-border" />
        </div>

        <div className="mb-6 flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Filter:
          </span>
          {allTechs.map((t) => {
            const isActiveFilter = techFilter === t
            return (
              <button
                key={t}
                type="button"
                onClick={() => setTechFilter(isActiveFilter ? null : t)}
                className={cn(
                  'rounded-full border px-2.5 py-0.5 text-xs font-medium transition-all',
                  isActiveFilter
                    ? 'border-primary/50 bg-primary/15 text-primary shadow-[0_0_15px_-6px_var(--glow)]'
                    : 'border-border bg-surface text-muted-foreground hover:border-primary/30 hover:text-foreground',
                )}
              >
                {t}
              </button>
            )
          })}
          {techFilter ? (
            <button
              type="button"
              onClick={() => setTechFilter(null)}
              className="text-xs font-medium text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
            >
              Clear
            </button>
          ) : null}
        </div>

        <div className="hidden gap-6 md:grid md:grid-cols-[minmax(0,0.9fr)_minmax(0,2fr)]">
          <div
            ref={railRef}
            role="listbox"
            tabIndex={0}
            onKeyDown={onRailKey}
            aria-label="Experience timeline"
            className="sticky top-24 h-fit space-y-1.5 focus:outline-none"
          >
            {timeline.map((job, i) => {
              const isActive = i === activeJobIdx
              const dim = isDimmed(i)
              return (
                <button
                  key={job.company}
                  role="option"
                  aria-selected={isActive}
                  onClick={() => setActiveJobIdx(i)}
                  className={cn(
                    'group relative flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-all',
                    isActive
                      ? 'border-primary/40 bg-primary/10 shadow-[0_0_20px_-10px_var(--glow)]'
                      : 'border-border bg-surface hover:border-primary/25 hover:bg-surface-elevated',
                    dim && 'opacity-40',
                  )}
                >
                  <span
                    className={cn(
                      'h-2 w-2 shrink-0 rounded-full transition-all',
                      isActive
                        ? 'bg-primary shadow-[0_0_0_4px_var(--glow)]'
                        : 'bg-border group-hover:bg-primary/50',
                    )}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[10px] font-semibold uppercase tracking-widest text-primary">
                      {job.period}
                    </span>
                    <span
                      className={cn(
                        'block truncate text-sm font-semibold',
                        isActive ? 'text-foreground' : 'text-foreground/80',
                      )}
                    >
                      {job.company}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>

          <div className="sticky top-24 h-fit">
            <DetailCard key={active.company} job={active} />
          </div>
        </div>

        <div className="space-y-2 md:hidden">
          {timeline.map((job, i) => {
            const open = collapsedJobIdx !== activeJobIdx && activeJobIdx === i
            const dim = isDimmed(i)
            return (
              <div
                key={job.company}
                className={cn(
                  'overflow-hidden rounded-xl border border-border bg-surface transition-all',
                  open && 'border-primary/30',
                  dim && 'opacity-40',
                )}
              >
                <button
                  type="button"
                  onClick={() => {
                    if (open) {
                      setCollapsedJobIdx(i)
                      return
                    }
                    setCollapsedJobIdx(null)
                    setActiveJobIdx(i)
                  }}
                  aria-expanded={open}
                  className="flex w-full items-center gap-3 px-4 py-3 text-left"
                >
                  <span
                    className={cn(
                      'h-2 w-2 shrink-0 rounded-full',
                      open ? 'bg-primary' : 'bg-border',
                    )}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[10px] font-semibold uppercase tracking-widest text-primary">
                      {job.period}
                    </span>
                    <span className="block truncate text-sm font-semibold text-foreground">
                      {job.company}
                    </span>
                    <span className="block truncate text-xs text-muted-foreground">
                      {job.role}
                    </span>
                  </span>
                  <span
                    className={cn(
                      'text-muted-foreground transition-transform',
                      open && 'rotate-180',
                    )}
                    aria-hidden="true"
                  >
                    ▾
                  </span>
                </button>
                {open ? (
                  <div className="border-t border-border px-4 pb-4 pt-3">
                    <div className="flex flex-wrap gap-1.5">
                      {job.tags.map((t) => (
                        <TechBadge key={t} name={t} />
                      ))}
                    </div>
                    <ul className="mt-3 space-y-1 text-sm leading-relaxed text-muted-foreground">
                      {job.bullets.map((b, bi) => (
                        <li
                          key={b}
                          className="animate-fade-in-up"
                          style={{ animationDelay: `${bi * 30}ms` }}
                        >
                          • {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function DetailCard({ job }: { job: (typeof timeline)[number] }) {
  return (
    <ElevatedCard className="animate-fade-in-up p-5">
      <div className="relative flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">
          {job.period}
        </p>
      </div>
      <h3 className="relative mt-1 text-2xl font-bold text-foreground">
        {job.company}
      </h3>
      <p className="relative mt-0.5 text-sm font-medium text-muted-foreground">
        {job.role}
      </p>
      <div className="relative mt-3 flex flex-wrap gap-1.5">
        {job.tags.map((t) => (
          <TechBadge key={t} name={t} />
        ))}
      </div>
      <ul className="relative mt-4 space-y-1 text-sm leading-relaxed text-muted-foreground">
        {job.bullets.map((b, i) => (
          <li
            key={b}
            className="animate-fade-in-up"
            style={{ animationDelay: `${i * 40}ms` }}
          >
            • {b}
          </li>
        ))}
      </ul>
    </ElevatedCard>
  )
}
