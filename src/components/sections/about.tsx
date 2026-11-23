import { SectionHeader } from '@/components/ui/section-header'
import { ElevatedCard } from '@/components/ui/elevated-card'
import { aboutContent, aboutHighlights } from '@/lib/data'
import { Building2, Gauge, Activity } from 'lucide-react'

const icons = [Building2, Gauge, Activity]

export function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 bg-radial-glow opacity-30" />
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeader eyebrow="About" title="Engineering With Purpose" />

        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <div className="animate-fade-in-up space-y-6">
            <p className="text-xl font-medium leading-relaxed text-foreground md:text-2xl">
              {aboutContent.headline}
            </p>
            {aboutContent.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-base leading-relaxed text-muted-foreground md:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="grid gap-4">
            {aboutHighlights.map((highlight, index) => {
              const Icon = icons[index] ?? Building2
              return (
                <ElevatedCard
                  key={highlight.title}
                  className="animate-fade-in-up p-6"
                  style={{ animationDelay: `${(index + 1) * 150}ms` }}
                >
                  <div className="relative mb-4 inline-flex rounded-xl bg-primary/10 p-3 text-primary shadow-[0_0_20px_-8px_var(--glow)] ring-1 ring-primary/10">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="relative text-lg font-bold text-foreground">
                    {highlight.title}
                  </h3>
                  <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">
                    {highlight.description}
                  </p>
                </ElevatedCard>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
