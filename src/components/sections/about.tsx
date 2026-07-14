import { SectionHeader } from "@/components/ui/section-header";
import { ElevatedCard } from "@/components/ui/elevated-card";
import { aboutContent } from "@/lib/data";
import { Code2, Lightbulb, Users } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description: "Elegant, maintainable solutions that stand the test of time.",
  },
  {
    icon: Lightbulb,
    title: "Fast Learner",
    description: "Adapts quickly to new languages, frameworks, and platforms.",
  },
  {
    icon: Users,
    title: "Team Player",
    description: "Collaborates effectively and values shared understanding.",
  },
];

export function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 bg-radial-glow opacity-30" />
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="About Me"
          title="Engineering With Purpose"
        />

        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <div className="animate-fade-in-up space-y-6">
            <p className="text-xl font-medium leading-relaxed text-foreground md:text-2xl">
              {aboutContent.headline}
            </p>
            {aboutContent.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-relaxed text-muted-foreground md:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {highlights.map((highlight, index) => {
              const Icon = highlight.icon;
              return (
                <ElevatedCard
                  key={highlight.title}
                  className="animate-fade-in-up p-6"
                  style={{ animationDelay: `${(index + 1) * 150}ms` }}
                >
                  <div className="relative mb-4 inline-flex rounded-xl bg-primary/10 p-3 text-primary shadow-[0_0_20px_-8px_var(--glow)] ring-1 ring-primary/10 backdrop-blur-sm transition-all group-hover:bg-primary/15 group-hover:ring-primary/25">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="relative text-lg font-bold text-foreground">
                    {highlight.title}
                  </h3>
                  <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">
                    {highlight.description}
                  </p>
                </ElevatedCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
