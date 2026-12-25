import { SectionHeader } from '@/components/ui/section-header'
import { ElevatedCard } from '@/components/ui/elevated-card'
import { skillCategories } from '@/lib/data'

export function Skills() {
  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Technical skills"
          title="What I can defend"
          description="Grouped by the work behind them. No proficiency bars. The AI engineering group is the portfolio assistant only."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((category, categoryIndex) => (
            <ElevatedCard
              key={category.title}
              className="animate-fade-in-up p-6"
              style={{ animationDelay: `${categoryIndex * 80}ms` }}
            >
              <h3 className="relative text-lg font-bold text-foreground">
                {category.title}
              </h3>
              {category.note && (
                <p className="relative mt-2 text-xs leading-relaxed text-muted-foreground">
                  {category.note}
                </p>
              )}
              <div className="relative mt-4 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={`${category.title}-${skill}`}
                    className="rounded-full bg-background/60 px-2.5 py-1 text-xs font-medium text-muted-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
              {/* TODO: Add the experience assistant back in */}
              {/* {category.title === 'AI engineering' && (
                <Link
                  to="/work/experience-assistant"
                  className="relative mt-4 inline-flex text-sm font-semibold text-primary hover:underline"
                >
                  Open the portfolio project
                </Link>
              )} */}
            </ElevatedCard>
          ))}
        </div>
      </div>
    </section>
  )
}
