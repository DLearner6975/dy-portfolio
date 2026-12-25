import { Link } from '@tanstack/react-router'
import { ArrowRight, Sparkles } from 'lucide-react'
import { heroContent, proofPoints } from '@/lib/data'

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="pointer-events-none absolute inset-0 bg-hero-glow" />
      <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-primary/10 blur-[100px] animate-pulse-glow" />
      <div className="pointer-events-none absolute -right-40 bottom-20 h-80 w-80 rounded-full bg-primary/5 blur-[100px] animate-pulse-glow delay-500" />
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <div className="animate-fade-in-up inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-4 py-1.5 backdrop-blur-sm">
          <Sparkles className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium text-foreground">
            {heroContent.eyebrow}
          </span>
        </div>

        <h1 className="mt-8 animate-fade-in-up delay-100 text-balance text-5xl font-bold tracking-tight text-foreground sm:text-6xl md:text-7xl">
          {heroContent.name}
        </h1>

        <h2 className="mt-3 animate-fade-in-up delay-200 text-balance text-3xl font-bold tracking-tight text-primary sm:text-4xl md:text-5xl">
          {heroContent.title}
        </h2>

        <p className="mt-3 animate-fade-in-up delay-200 text-sm font-semibold uppercase tracking-widest text-muted-foreground">
          {heroContent.subhead}
        </p>

        <p className="mx-auto mt-6 max-w-3xl animate-fade-in-up delay-300 text-balance text-lg leading-relaxed text-muted-foreground">
          {heroContent.introduction}
        </p>

        <dl className="mx-auto mt-10 grid max-w-3xl animate-fade-in-up delay-300 gap-4 text-left sm:grid-cols-3">
          {proofPoints.map((point) => (
            <div
              key={point.value}
              className="rounded-2xl border border-border bg-surface/80 p-4"
            >
              <dt className="text-base font-bold text-foreground">
                {point.value}
              </dt>
              <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {point.label}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-10 flex animate-fade-in-up delay-400 flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            to="/work"
            className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-[0_0_30px_-8px_var(--glow)]"
          >
            View My Work
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center rounded-full border border-border bg-surface px-7 py-3.5 text-base font-semibold text-foreground transition-all hover:border-primary/30 hover:bg-surface-elevated"
          >
            Get In Touch
          </Link>
        </div>
      </div>
    </section>
  )
}
