import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'
import { Download, Zap, Cloud, GraduationCap, Sparkles } from 'lucide-react'
import { Linkedin, Github } from '@thesvg/react'
import { profile } from '@/lib/profile'
import { achievements, resumeStack } from '@/lib/data'
import { ElevatedCard } from '@/components/ui/elevated-card'
import { CountUp } from '@/components/resume/count-up'
import { TechStackSection } from '@/components/resume/tech-stack-section'
import { ExperienceSection } from '@/components/resume/experience-section'

export const Route = createFileRoute('/resume')({
  head: () => ({
    meta: [
      { title: 'Resume — Doran Yilla | Full Stack Software Engineer' },
      {
        name: 'description',
        content:
          'Doran Yilla — full-stack software engineer with 10+ years building production web applications in React, Next.js, Node.js, and .NET on AWS and Azure.',
      },
      { property: 'og:title', content: 'Resume — Doran Yilla' },
      {
        property: 'og:description',
        content:
          'Full-stack engineer · 10+ years · React, Next.js, Node.js, .NET · AWS and Azure · AI-assisted development.',
      },
      { property: 'og:type', content: 'profile' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
  }),
  component: ResumePage,
})

const stats = [
  { value: 10, suffix: '+', label: 'Years Experience' },
  { value: 4, suffix: '', label: 'Companies' },
  {
    value: resumeStack.flatMap((group) => group.items).length,
    suffix: '',
    label: 'Technologies',
  },
  { value: 2, suffix: '', label: 'Clouds — AWS + Azure' },
]

const education = [
  {
    degree: 'Bachelor of Professional Studies',
    school: 'University of Southern Indiana',
    meta: '2019 · Individualized Studies',
  },
  {
    degree: 'Bachelor of Science — Kinesiology',
    school: 'Western Illinois University',
    meta: 'Minor: Computer Science · Football Scholarship · 2-Year Letterman',
  },
  {
    degree: 'Associate of Arts & Sciences',
    school: 'Kilgore College',
    meta: 'Football Scholarship · Two-time All-Conference · Team Captain',
  },
]

function ResumePage() {
  const [techFilter, setTechFilter] = useState<string[]>([])
  const [activeJobIdx, setActiveJobIdx] = useState(0)

  return (
    <main className="relative overflow-hidden">
      <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden pt-24">
        <div className="pointer-events-none absolute inset-0 bg-hero-glow" />
        <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-primary/10 blur-[100px] animate-pulse-glow" />
        <div className="pointer-events-none absolute -right-40 bottom-20 h-80 w-80 rounded-full bg-primary/5 blur-[100px] animate-pulse-glow delay-500" />
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" />

        <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
          <div className="animate-fade-in-up inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-4 py-1.5 backdrop-blur-sm">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-foreground">
              Full stack · Cloud · AI-assisted delivery
            </span>
          </div>

          <h1 className="mt-8 animate-fade-in-up delay-100 text-balance text-5xl font-bold tracking-tight text-foreground sm:text-6xl md:text-7xl">
            Doran Yilla
          </h1>
          <h2 className="mt-2 animate-fade-in-up delay-200 text-balance text-3xl font-bold tracking-tight text-primary sm:text-4xl md:text-5xl">
            Full Stack Software Engineer
          </h2>

          <p className="mx-auto mt-6 max-w-2xl animate-fade-in-up delay-300 text-balance text-lg leading-relaxed text-muted-foreground md:text-xl">
            Production web applications with React, Next.js, Node.js, and .NET
            on AWS and Azure. AI coding tools speed the work. They are not the
            product.
          </p>

          <div className="mt-6 flex animate-fade-in-up delay-300 flex-wrap items-center justify-center gap-2 text-sm text-muted-foreground">
            <span className="rounded-full border border-border bg-surface px-3 py-1">
              10+ Years Experience
            </span>
            <span className="rounded-full border border-border bg-surface px-3 py-1">
              AWS · Azure
            </span>
            <span className="rounded-full border border-border bg-surface px-3 py-1">
              React · Next.js · .Net· .Node.js
            </span>
          </div>

          <div className="mt-10 flex animate-fade-in-up delay-400 flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="/resume.pdf"
              download="Doran-Yilla-Resume.pdf"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-[0_0_30px_-8px_var(--glow)]"
            >
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <Download className="h-4 w-4" />
              Download Resume
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-3.5 text-base font-semibold text-foreground transition-all hover:border-primary/30 hover:bg-surface-elevated"
            >
              <Linkedin className="h-4 w-4" /> LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-3.5 text-base font-semibold text-foreground transition-all hover:border-primary/30 hover:bg-surface-elevated"
            >
              <Github className="h-4 w-4" /> GitHub
            </a>
          </div>
        </div>
      </section>

      <section className="relative py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-6 md:grid-cols-4">
          {stats.map((s, i) => (
            <ElevatedCard
              key={s.label}
              className="animate-fade-in-up p-6 text-center"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="text-4xl font-bold text-primary md:text-5xl">
                <CountUp end={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-2 text-sm font-medium text-muted-foreground">
                {s.label}
              </div>
            </ElevatedCard>
          ))}
        </div>
      </section>

      <section className="relative py-20">
        <div className="mx-auto max-w-4xl px-6">
          <div className="mb-8 flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">
              About
            </span>
            <div className="h-px flex-1 bg-border" />
          </div>
          <p className="text-2xl font-medium leading-relaxed text-foreground md:text-3xl">
            I build production web applications from the interface through the
            API, the database, and the host.
          </p>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted-foreground">
            <p>
              Over the last 10 years I have delivered React, Next.js, Node.js,
              and .NET systems for enterprise and public-sector clients,
              including the U.S. Geological Survey, on AWS and Azure.
            </p>
            <p>
              Cursor and GitHub Copilot are how I speed implementation and
              review. Application-level AI on this site is a separate, labeled
              portfolio project.
            </p>
          </div>
        </div>
      </section>

      <TechStackSection
        techFilter={techFilter}
        setTechFilter={setTechFilter}
        setActiveJobIdx={setActiveJobIdx}
      />

      <ExperienceSection
        techFilter={techFilter}
        setTechFilter={setTechFilter}
        activeJobIdx={activeJobIdx}
        setActiveJobIdx={setActiveJobIdx}
      />

      <section className="relative py-20">
        <div className="pointer-events-none absolute inset-0 bg-radial-glow opacity-30" />
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="mb-10 flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">
              Highlighted Achievements
            </span>
            <div className="h-px flex-1 bg-border" />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {achievements.map((a, i) => (
              <ElevatedCard
                key={a}
                className="animate-fade-in-up flex items-start gap-3 p-5"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className="relative mt-0.5 inline-flex rounded-lg bg-primary/10 p-2 text-primary shadow-[0_0_20px_-8px_var(--glow)] ring-1 ring-primary/10 backdrop-blur-sm transition-all group-hover:bg-primary/15 group-hover:ring-primary/25">
                  <Zap className="h-4 w-4" />
                </div>
                <p className="relative text-sm leading-relaxed text-foreground md:text-base">
                  {a}
                </p>
              </ElevatedCard>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="mb-10 flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary">
              <GraduationCap className="h-4 w-4" /> Education
            </span>
            <div className="h-px flex-1 bg-border" />
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {education.map((e, i) => (
              <ElevatedCard
                key={e.degree}
                className="animate-fade-in-up p-6"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <h3 className="relative text-lg font-bold text-foreground">
                  {e.degree}
                </h3>
                <p className="relative mt-1 text-sm font-medium text-primary">
                  {e.school}
                </p>
                <p className="relative mt-3 text-sm leading-relaxed text-muted-foreground">
                  {e.meta}
                </p>
              </ElevatedCard>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24">
        <div className="pointer-events-none absolute inset-0 bg-radial-glow opacity-60" />
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            Interested in working together?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Let's build something amazing.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="/resume.pdf"
              download="Doran-Yilla-Resume.pdf"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-primary px-8 py-4 text-lg font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-[0_0_40px_-10px_var(--glow)]"
            >
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <Download className="h-5 w-5" />
              Download Resume
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-full border border-border bg-surface px-8 py-4 text-lg font-semibold text-foreground transition-all hover:border-primary/30 hover:bg-surface-elevated"
            >
              Get in touch
            </Link>
          </div>
          <p className="mt-8 inline-flex items-center gap-2 text-xs text-muted-foreground">
            <Cloud className="h-3.5 w-3.5" /> Last updated · December 2026
          </p>
        </div>
      </section>
    </main>
  )
}
