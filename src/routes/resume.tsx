import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Download,
  Linkedin,
  Github,
  Zap,
  Cloud,
  Briefcase,
  GraduationCap,
  Sparkles,
  Layout,
  Server,
  Database,
  Search,
  X,
  Filter,
  Code2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { techLinks } from "@/lib/tech-links";
import { ElevatedCard } from "@/components/ui/elevated-card";

export const Route = createFileRoute("/resume")({
  head: () => ({
    meta: [
      { title: "Resume — Doran Yilla | Full Stack Software Engineer" },
      {
        name: "description",
        content:
          "Doran Yilla — Full Stack Software Engineer with 13+ years building cloud-native apps in React, Next.js, Node.js and .NET on AWS and Azure.",
      },
      { property: "og:title", content: "Resume — Doran Yilla" },
      {
        property: "og:description",
        content:
          "Full Stack Engineer • 13+ years • React, Next.js, Node, .NET • AWS + Azure • AI-assisted development.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ResumePage,
});

// ---------- data ----------

const stats = [
  { value: 13, suffix: "+", label: "Years Experience" },
  { value: 4, suffix: "", label: "Companies" },
  { value: 20, suffix: "+", label: "Technologies" },
  { value: 2, suffix: "", label: "Clouds — AWS + Azure" },
];

type StackGroup = {
  title: string;
  icon: React.ElementType;
  description: string;
  items: string[];
};

const stack: StackGroup[] = [
  {
    title: "Frontend",
    icon: Layout,
    description: "Interfaces, design systems & state management",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Material UI",
      "TanStack Query",
      "Redux",
    ],
  },
  {
    title: "Backend",
    icon: Server,
    description: "APIs, services & business logic",
    items: ["Node.js", "Express", ".NET", "C#", "GraphQL", "REST"],
  },
  {
    title: "Cloud",
    icon: Cloud,
    description: "Infrastructure, platforms & DevOps",
    items: ["AWS", "Azure", "Docker", "CI/CD", "GitHub Actions"],
  },
  {
    title: "Database",
    icon: Database,
    description: "Relational data modeling & storage",
    items: ["PostgreSQL", "MySQL", "SQL Server", "Oracle"],
  },
];

const timeline = [
  {
    period: "2023 — 2026",
    company: "Dynamo Technologies",
    role: "Senior Consultant — Full Stack Engineer",
    tags: ["React", "Next.js", "Azure", "Node.js", "GraphQL"],
    bullets: [
      "Built cloud-native architecture on Azure App Service + Functions",
      "Designed GraphQL & REST APIs secured by Microsoft Entra ID",
      "TanStack Query for state; PWAs with offline caching",
      "AI-assisted development with Copilot & Cursor",
    ],
  },
  {
    period: "2020 — 2023",
    company: "On3",
    role: "Software Engineer — Frontend Focused",
    tags: ["React", "Next.js", "AWS", "Lambda", "S3", "CloudFront"],
    bullets: [
      "SSR + SSG with Next.js behind CloudFront for global low-latency delivery",
      "Serverless media pipelines using Lambda + S3 event triggers",
      "Shipped React Native apps to App Store & Google Play",
      "Performance optimization at scale for high-traffic spikes",
    ],
  },
  {
    period: "2015 — 2020",
    company: "Eduphoria",
    role: "Software Engineer — Full Stack",
    tags: ["React", ".NET Core", "AWS", "Aurora", "DynamoDB", "ECS"],
    bullets: [
      "Full-stack React + .NET Core + Web API solutions",
      "Containerized modernization on AWS ECS",
      "Dual-database strategy: Aurora + DynamoDB for query efficiency",
    ],
  },
  {
    period: "2013 — 2015",
    company: "City of Houston",
    role: "Application Developer",
    tags: ["ASP.NET", "MVC", "SQL Server", "Oracle", "Entity Framework"],
    bullets: [
      "Modernized legacy ASP.NET Web apps to ASP.NET MVC + Kendo UI",
      "T-SQL, stored procedures, and Entity Framework CRUD",
      "Automated web testing with NUnit and WatiN",
    ],
  },
];

const techFrequency = (() => {
  const counts: Record<string, number> = {};
  for (const job of timeline) {
    for (const tag of job.tags) {
      counts[tag] = (counts[tag] || 0) + 1;
    }
  }
  return counts;
})();

const achievements = [
  "Built cloud-native architectures on Azure App Service and Functions",
  "Developed scalable React and Next.js platforms serving high traffic",
  "Improved performance with SSR, CloudFront and CDN strategies",
  "Designed REST and GraphQL APIs with enterprise-grade auth",
  "Led modernization of legacy applications into cloud-native systems",
  "Accelerated delivery using AI tools like Cursor and GitHub Copilot",
];


const education = [
  {
    degree: "Bachelor of Professional Studies",
    school: "University of Southern Indiana",
    meta: "2019 · Individualized Studies",
  },
  {
    degree: "Bachelor of Science — Kinesiology",
    school: "Western Illinois University",
    meta: "Minor: Computer Science · Football Scholarship · 2-Year Letterman",
  },
  {
    degree: "Associate of Arts & Sciences",
    school: "Kilgore College",
    meta: "Football Scholarship · Two-time All-Conference · Team Captain",
  },
];

// ---------- helpers ----------



function useInView<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && (setInView(true), io.disconnect()),
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function CountUp({ end, suffix = "" }: { end: number; suffix?: string }) {
  const { ref, inView } = useInView<HTMLSpanElement>(0.4);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const duration = 1200;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      setN(Math.round(end * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, end]);
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

function TechBadge({
  name,
  active,
  onClick,
}: {
  name: string;
  active?: boolean;
  onClick?: (e: React.MouseEvent) => void;
}) {
  const href = techLinks[name];
  const cls = cn(
    "rounded-full border px-3 py-1 text-xs font-medium transition-all",
    active
      ? "border-primary/50 bg-primary/15 text-primary shadow-[0_0_18px_-6px_var(--glow)] -translate-y-0.5"
      : "border-border bg-surface text-muted-foreground hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/10 hover:text-primary hover:shadow-[0_0_20px_-8px_var(--glow)]",
  );
  const body = (
    <span className={cls}>
      {name}
    </span>
  );
  if (onClick) {
    return (
      <button type="button" onClick={onClick} className="inline-block">
        {body}
      </button>
    );
  }
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className="inline-block">
      {body}
    </a>
  ) : (
    <span className="inline-block">{body}</span>
  );
}

function FrequencyDots({ count, max }: { count: number; max: number }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`Used in ${count} role${count === 1 ? "" : "s"}`}>
      {Array.from({ length: max }).map((_, i) => (
        <span
          key={i}
          className={cn(
            "h-1 w-1 rounded-full",
            i < count ? "bg-primary" : "bg-border",
          )}
        />
      ))}
    </span>
  );
}

function TechStackSection({
  techFilter,
  setTechFilter,
  setActiveJobIdx,
}: {
  techFilter: string | null;
  setTechFilter: (t: string | null) => void;
  setActiveJobIdx: (i: number) => void;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | "all">("all");
  const maxFreq = useMemo(
    () => Math.max(...Object.values(techFrequency), 1),
    [],
  );

  const filteredStack = useMemo(() => {
    return stack
      .map((group) => ({
        ...group,
        items: group.items.filter(
          (t) =>
            (category === "all" || group.title === category) &&
            t.toLowerCase().includes(query.toLowerCase()),
        ),
      }))
      .filter((group) => group.items.length > 0);
  }, [category, query]);

  const isFilteredView = category !== "all" || query.length > 0;

  const allTechCount = stack.flatMap((g) => g.items).length;
  const visibleCount = filteredStack.flatMap((g) => g.items).length;

  const onTechClick = (tech: string) => {
    const already = techFilter === tech;
    const next = already ? null : tech;
    setTechFilter(next);

    if (next) {
      const firstMatch = timeline.findIndex((j) => j.tags.includes(next));
      if (firstMatch >= 0) {
        setActiveJobIdx(firstMatch);
        const el = document.getElementById("experience");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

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
              Click any technology to filter the experience section below and
              see where it was used.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:items-end">
            {/* Search */}
            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Find a technology..."
                className="h-10 w-full rounded-full border border-border bg-surface pl-9 pr-8 text-sm text-foreground outline-none ring-ring transition-all placeholder:text-muted-foreground focus:border-primary/40 focus:ring-2 focus:ring-primary/20"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:text-foreground"
                  aria-label="Clear search"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Active filter chip */}
            {techFilter && (
              <button
                type="button"
                onClick={() => setTechFilter(null)}
                className="inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-medium text-primary transition-all hover:bg-primary/15"
              >
                <Filter className="h-3 w-3" />
                Filtering: {techFilter}
                <X className="h-3 w-3" />
              </button>
            )}
          </div>
        </div>

        {/* Category tabs */}
        <div className="mb-8 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setCategory("all")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all",
              category === "all"
                ? "border-primary/50 bg-primary/15 text-primary shadow-[0_0_15px_-6px_var(--glow)]"
                : "border-border bg-surface text-muted-foreground hover:border-primary/30 hover:text-foreground",
            )}
          >
            <Code2 className="h-3.5 w-3.5" />
            All
          </button>
          {stack.map((group) => {
            const Icon = group.icon;
            return (
              <button
                key={group.title}
                type="button"
                onClick={() =>
                  setCategory(category === group.title ? "all" : group.title)
                }
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all",
                  category === group.title
                    ? "border-primary/50 bg-primary/15 text-primary shadow-[0_0_15px_-6px_var(--glow)]"
                    : "border-border bg-surface text-muted-foreground hover:border-primary/30 hover:text-foreground",
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {group.title}
              </button>
            );
          })}
        </div>

        {/* Bento grid */}
        <div
          className={cn(
            "grid gap-4",
            isFilteredView
              ? "mx-auto max-w-4xl md:grid-cols-2"
              : "md:grid-cols-2 lg:grid-cols-12",
          )}
        >
          {filteredStack.map((group, gi) => {
            const Icon = group.icon;
            const span =
              !isFilteredView
                ? group.title === "Frontend"
                  ? "lg:col-span-7 lg:row-span-2"
                  : group.title === "Backend"
                    ? "lg:col-span-5"
                    : group.title === "Cloud"
                      ? "lg:col-span-5"
                      : "lg:col-span-12"
                : "";
            return (
              <div
                key={group.title}
                className={cn(
                  "animate-fade-in-up group relative overflow-hidden rounded-2xl border border-border bg-surface p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:bg-surface-elevated hover:shadow-[0_24px_60px_-16px_var(--glow)]",
                  span,
                )}
                style={{ animationDelay: `${gi * 80}ms` }}
              >
                {/* Top highlight */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                {/* Soft gradient depth */}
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
                    const freq = techFrequency[t] || 0;
                    return (
                      <div key={t} className="group/tech relative">
                        <TechBadge
                          name={t}
                          active={techFilter === t}
                          onClick={() => onTechClick(t)}
                        />
                        {freq > 0 && (
                          <span className="pointer-events-none absolute -right-1 -top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-primary text-[8px] font-bold text-primary-foreground opacity-0 transition-opacity group-hover/tech:opacity-100">
                            {freq}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>

                {!isFilteredView && group.title === "Frontend" && (
                  <div className="pointer-events-none absolute -bottom-6 -right-6 h-32 w-32 rounded-full bg-primary/5 blur-2xl" />
                )}
              </div>
            );
          })}
        </div>

        {visibleCount === 0 && (
          <div className="mt-8 rounded-2xl border border-dashed border-border bg-surface p-8 text-center">
            <p className="text-muted-foreground">
              No technologies match "{query}".
            </p>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="mt-2 text-sm font-medium text-primary hover:underline"
            >
              Clear search
            </button>
          </div>
        )}

        <p className="mt-4 text-center text-xs text-muted-foreground">
          Showing {visibleCount} of {allTechCount} technologies
        </p>
      </div>
    </section>
  );
}

// ---------- page ----------

function ResumePage() {
  const [techFilter, setTechFilter] = useState<string | null>(null);
  const [activeJobIdx, setActiveJobIdx] = useState(0);

  return (
    <main className="relative overflow-hidden">
      {/* Hero */}
      <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden pt-24">
        <div className="pointer-events-none absolute inset-0 bg-hero-glow" />
        <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-primary/10 blur-[100px] animate-pulse-glow" />
        <div className="pointer-events-none absolute -right-40 bottom-20 h-80 w-80 rounded-full bg-primary/5 blur-[100px] animate-pulse-glow delay-500" />
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" />

        <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
          <div className="animate-fade-in-up inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-4 py-1.5 backdrop-blur-sm">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-foreground">
              Full Stack · Cloud · AI-assisted
            </span>
          </div>

          <h1 className="mt-8 animate-fade-in-up delay-100 text-balance text-5xl font-bold tracking-tight text-foreground sm:text-6xl md:text-7xl">
            Doran Yilla
          </h1>
          <h2 className="mt-2 animate-fade-in-up delay-200 text-balance text-3xl font-bold tracking-tight text-primary sm:text-4xl md:text-5xl">
            Full Stack Software Engineer
          </h2>

          <p className="mx-auto mt-6 max-w-2xl animate-fade-in-up delay-300 text-balance text-lg leading-relaxed text-muted-foreground md:text-xl">
            Building scalable cloud-native applications with React, Next.js,
            Node.js, .NET and AI.
          </p>

          <div className="mt-6 flex animate-fade-in-up delay-300 flex-wrap items-center justify-center gap-2 text-sm text-muted-foreground">
            <span className="rounded-full border border-border bg-surface px-3 py-1">
              13+ Years Experience
            </span>
            <span className="rounded-full border border-border bg-surface px-3 py-1">
              AWS · Azure
            </span>
            <span className="rounded-full border border-border bg-surface px-3 py-1">
              React · Next.js · TypeScript
            </span>
          </div>

          <div className="mt-10 flex animate-fade-in-up delay-400 flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-[0_0_30px_-8px_var(--glow)]"
            >
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <Download className="h-4 w-4" />
              Download Resume
            </a>
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-3.5 text-base font-semibold text-foreground transition-all hover:border-primary/30 hover:bg-surface-elevated"
            >
              <Linkedin className="h-4 w-4" /> LinkedIn
            </a>
            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-3.5 text-base font-semibold text-foreground transition-all hover:border-primary/30 hover:bg-surface-elevated"
            >
              <Github className="h-4 w-4" /> GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-6 md:grid-cols-4">
          {stats.map((s, i) => (
            <ElevatedCard
              key={s.label}
              className="animate-fade-in-up p-6 text-center"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="text-4xl font-bold text-primary md:text-5xl">
                {typeof s.value === "number" ? (
                  <CountUp end={s.value} suffix={s.suffix} />
                ) : (
                  s.value
                )}
              </div>
              <div className="mt-2 text-sm font-medium text-muted-foreground">
                {s.label}
              </div>
            </ElevatedCard>
          ))}
        </div>
      </section>

      {/* About */}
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
            I build modern web applications from frontend to cloud
            infrastructure.
          </p>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted-foreground">
            <p>
              Over the last 13 years I've designed systems using React,
              Next.js, Node.js and .NET while helping teams deliver scalable
              software on AWS and Azure.
            </p>
            <p>
              Recently I've focused heavily on AI-assisted development,
              performance optimization and cloud-native architecture.
            </p>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <TechStackSection
        techFilter={techFilter}
        setTechFilter={setTechFilter}
        setActiveJobIdx={setActiveJobIdx}
      />

      {/* Experience */}
      <ExperienceSection
        techFilter={techFilter}
        setTechFilter={setTechFilter}
        activeJobIdx={activeJobIdx}
        setActiveJobIdx={setActiveJobIdx}
      />


      {/* Achievements */}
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


      {/* Education */}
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

      {/* Bottom CTA */}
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
              target="_blank"
              rel="noopener noreferrer"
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
            <Cloud className="h-3.5 w-3.5" /> Last updated · July 2026
          </p>
        </div>
      </section>
    </main>
  );
}

// ---------- subcomponents ----------

function ExperienceSection({
  techFilter,
  setTechFilter,
  activeJobIdx,
  setActiveJobIdx,
}: {
  techFilter: string | null;
  setTechFilter: (t: string | null) => void;
  activeJobIdx: number;
  setActiveJobIdx: (i: number) => void;
}) {
  const [openMobile, setOpenMobile] = useState<number>(activeJobIdx);
  const railRef = useRef<HTMLDivElement | null>(null);

  const allTechs = Array.from(
    new Set(timeline.flatMap((j) => j.tags)),
  );

  const active = timeline[activeJobIdx];
  const isDimmed = (i: number) =>
    techFilter ? !timeline[i].tags.includes(techFilter) : false;

  const onRailKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveJobIdx(Math.min(timeline.length - 1, activeJobIdx + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveJobIdx(Math.max(0, activeJobIdx - 1));
    }
  };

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

        {/* Filter row */}
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Filter:
          </span>
          {allTechs.map((t) => {
            const active = techFilter === t;
            return (
              <button
                key={t}
                type="button"
                onClick={() => setTechFilter(active ? null : t)}
                className={cn(
                  "rounded-full border px-2.5 py-0.5 text-xs font-medium transition-all",
                  active
                    ? "border-primary/50 bg-primary/15 text-primary shadow-[0_0_15px_-6px_var(--glow)]"
                    : "border-border bg-surface text-muted-foreground hover:border-primary/30 hover:text-foreground",
                )}
              >
                {t}
              </button>
            );
          })}
          {techFilter && (
            <button
              type="button"
              onClick={() => setTechFilter(null)}
              className="text-xs font-medium text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
            >
              Clear
            </button>
          )}
        </div>

        {/* Desktop two-pane */}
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
              const isActive = i === activeJobIdx;
              const dim = isDimmed(i);
              return (
                <button
                  key={job.company}
                  role="option"
                  aria-selected={isActive}
                  onClick={() => setActiveJobIdx(i)}
                  className={cn(
                    "group relative flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-all",
                    isActive
                      ? "border-primary/40 bg-primary/10 shadow-[0_0_20px_-10px_var(--glow)]"
                      : "border-border bg-surface hover:border-primary/25 hover:bg-surface-elevated",
                    dim && "opacity-40",
                  )}
                >
                  <span
                    className={cn(
                      "h-2 w-2 shrink-0 rounded-full transition-all",
                      isActive
                        ? "bg-primary shadow-[0_0_0_4px_var(--glow)]"
                        : "bg-border group-hover:bg-primary/50",
                    )}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[10px] font-semibold uppercase tracking-widest text-primary">
                      {job.period}
                    </span>
                    <span
                      className={cn(
                        "block truncate text-sm font-semibold",
                        isActive ? "text-foreground" : "text-foreground/80",
                      )}
                    >
                      {job.company}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="sticky top-24 h-fit">
            <DetailCard key={active.company} job={active} />
          </div>
        </div>

        {/* Mobile accordion */}
        <div className="space-y-2 md:hidden">
          {timeline.map((job, i) => {
            const open = openMobile === i;
            const dim = isDimmed(i);
            return (
              <div
                key={job.company}
                className={cn(
                  "overflow-hidden rounded-xl border border-border bg-surface transition-all",
                  open && "border-primary/30",
                  dim && "opacity-40",
                )}
              >
                <button
                  type="button"
                  onClick={() => setOpenMobile(open ? -1 : i)}
                  aria-expanded={open}
                  className="flex w-full items-center gap-3 px-4 py-3 text-left"
                >
                  <span
                    className={cn(
                      "h-2 w-2 shrink-0 rounded-full",
                      open ? "bg-primary" : "bg-border",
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
                      "text-muted-foreground transition-transform",
                      open && "rotate-180",
                    )}
                    aria-hidden
                  >
                    ▾
                  </span>
                </button>
                {open && (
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
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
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
  );
}


