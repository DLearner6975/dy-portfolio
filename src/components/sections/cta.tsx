import { Link } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'

export function Cta() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 bg-radial-glow opacity-60" />
      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <h2 className="animate-fade-in-up text-balance text-3xl font-bold tracking-tight text-foreground md:text-5xl">
          Let's Build Something Together
        </h2>
        <p className="mx-auto mt-6 max-w-2xl animate-fade-in-up delay-100 text-balance text-lg text-muted-foreground">
          Open to full-stack, frontend, backend, and AI-application roles.
          The production record and the portfolio AI project are labeled
          separately.
        </p>
        <div className="mt-10 animate-fade-in-up delay-200">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-lg font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-[0_0_40px_-10px_var(--glow)]"
          >
            Get In Touch
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  )
}
