import { useState } from "react";
import { ExternalLink, Github, Plus, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/data";
import { techLinks } from "@/lib/tech-links";

interface ProjectCardProps {
  project: Project;
  index: number;
}

const DESCRIPTION_LIMIT = 180;
const VISIBLE_TAGS = 3;

export function ProjectCard({ project, index }: ProjectCardProps) {
  const [descExpanded, setDescExpanded] = useState(false);
  const [tagsExpanded, setTagsExpanded] = useState(false);

  const isLong = project.description.length > DESCRIPTION_LIMIT;
  const displayedDescription =
    !isLong || descExpanded
      ? project.description
      : project.description.slice(0, DESCRIPTION_LIMIT).trimEnd() + "…";

  const visibleTags = tagsExpanded
    ? project.tags
    : project.tags.slice(0, VISIBLE_TAGS);
  const hiddenCount = project.tags.length - VISIBLE_TAGS;

  const demoHref = project.links?.demo;
  const repoHref = project.links?.repo;

  return (
    <article
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-border bg-surface p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:bg-surface-elevated hover:shadow-[0_24px_60px_-16px_var(--glow)] md:p-8",
        "animate-fade-in-up",
      )}
      style={{ animationDelay: `${index * 150}ms` }}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-0 transition-opacity group-hover:opacity-100"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-primary/[0.04] via-transparent to-transparent"
      />

      {/* Corner action icons */}
      {(demoHref || repoHref) && (
        <div className="absolute right-4 top-4 z-10 flex items-center gap-2">
          {demoHref && (
            <a
              href={demoHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} live demo`}
              title="Live demo"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background/80 text-muted-foreground backdrop-blur transition-all hover:border-primary/40 hover:bg-primary hover:text-primary-foreground"
            >
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
          {repoHref && (
            <a
              href={repoHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} source code on GitHub`}
              title="Source code"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background/80 text-muted-foreground backdrop-blur transition-all hover:border-primary/40 hover:bg-primary hover:text-primary-foreground"
            >
              <Github className="h-4 w-4" />
            </a>
          )}
        </div>
      )}

      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-10">
        {project.image && (
          <div className="lg:w-2/5 lg:flex-shrink-0">
            {demoHref ? (
              <a
                href={demoHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} live demo`}
                className="block overflow-hidden rounded-xl border border-border bg-background/50 transition-all hover:border-primary/40 hover:shadow-[0_0_30px_-10px_var(--glow)]"
              >
                <img
                  src={project.image}
                  alt={`${project.title} dashboard screenshot`}
                  width={1280}
                  height={800}
                  loading="lazy"
                  className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </a>
            ) : (
              <div className="overflow-hidden rounded-xl border border-border bg-background/50">
                <img
                  src={project.image}
                  alt={`${project.title} dashboard screenshot`}
                  width={1280}
                  height={800}
                  loading="lazy"
                  className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
            )}
          </div>
        )}

        <div className="flex flex-1 flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
          <div className="flex-1">
            <h3 className="pr-24 text-2xl font-bold tracking-tight text-foreground transition-colors group-hover:text-primary md:text-3xl">
              {project.title}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {displayedDescription}
              {isLong && (
                <button
                  type="button"
                  onClick={() => setDescExpanded((v) => !v)}
                  className="ml-1 inline text-primary underline-offset-4 hover:underline"
                  aria-expanded={descExpanded}
                >
                  {descExpanded ? "Show less" : "Read more"}
                </button>
              )}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              {visibleTags.map((tag) => {
                const href = techLinks[tag];
                const baseClasses =
                  "rounded-full border border-border bg-background/50 px-3 py-1 text-xs font-medium text-muted-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-primary/10 hover:text-primary hover:shadow-[0_0_15px_-4px_var(--glow)]";
                return href ? (
                  <a
                    key={tag}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`${tag} docs`}
                    aria-label={`Open ${tag} documentation`}
                    className={baseClasses}
                  >
                    {tag}
                  </a>
                ) : (
                  <span key={tag} className={baseClasses}>
                    {tag}
                  </span>
                );
              })}
              {hiddenCount > 0 && (
                <button
                  type="button"
                  onClick={() => setTagsExpanded((v) => !v)}
                  aria-expanded={tagsExpanded}
                  aria-label={
                    tagsExpanded
                      ? "Show fewer technologies"
                      : `Show ${hiddenCount} more technologies`
                  }
                  className="inline-flex items-center gap-1 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary transition-colors hover:bg-primary/20"
                >
                  {tagsExpanded ? (
                    <>
                      <X className="h-3 w-3" />
                      Show less
                    </>
                  ) : (
                    <>
                      <Plus className="h-3 w-3" />
                      {hiddenCount} more
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
