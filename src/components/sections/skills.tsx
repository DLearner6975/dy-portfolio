import { SectionHeader } from "@/components/ui/section-header";
import { ElevatedCard } from "@/components/ui/elevated-card";
import { skillCategories } from "@/lib/data";

export function Skills() {
  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Technical Expertise"
          title="Versatile Toolkit"
          description="A versatile toolkit for solving problems. Quick to learn and master new technologies."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((category, categoryIndex) => (
            <ElevatedCard
              key={category.title}
              className="animate-fade-in-up p-6"
              style={{ animationDelay: `${categoryIndex * 100}ms` }}
            >
              <h3 className="relative mb-5 text-lg font-bold text-foreground">
                {category.title}
              </h3>
              <div className="relative flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={`${category.title}-${skill}`}
                    className="rounded-full bg-background/60 px-2.5 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </ElevatedCard>
          ))}
        </div>
      </div>
    </section>
  );
}

