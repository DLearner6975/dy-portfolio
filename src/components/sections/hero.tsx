import { Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-20">
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0 bg-hero-glow" />
      <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-primary/10 blur-[100px] animate-pulse-glow" />
      <div className="pointer-events-none absolute -right-40 bottom-20 h-80 w-80 rounded-full bg-primary/5 blur-[100px] animate-pulse-glow delay-500" />
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <div className="animate-fade-in-up inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-4 py-1.5 backdrop-blur-sm">
          <Sparkles className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium text-foreground">
            Open to new opportunities
          </span>
        </div>

        <h1 className="mt-8 animate-fade-in-up delay-100 text-balance text-5xl font-bold tracking-tight text-foreground sm:text-6xl md:text-7xl lg:text-8xl">
          Doran Yilla
        </h1>

        <h2 className="mt-2 animate-fade-in-up delay-200 text-balance text-4xl font-bold tracking-tight text-primary sm:text-5xl md:text-6xl lg:text-7xl">
          Software Engineer
        </h2>

        <p className="mx-auto mt-6 max-w-2xl animate-fade-in-up delay-300 text-balance text-lg leading-relaxed text-muted-foreground md:text-xl">
          Building scalable systems and elegant solutions across the stack.
          Always learning, always adapting to new technologies and challenges.
        </p>

        <div className="mt-10 flex animate-fade-in-up delay-400 flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            to="/#projects"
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

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="h-10 w-6 rounded-full border-2 border-muted-foreground/30 p-1">
          <div className="h-2 w-full rounded-full bg-primary/60" />
        </div>
      </div>
    </section>
  );
}
