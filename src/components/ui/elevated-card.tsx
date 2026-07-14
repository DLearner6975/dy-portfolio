import * as React from "react";
import { cn } from "@/lib/utils";

type ElevatedCardOwnProps = {
  as?: "div" | "article" | "section" | "button" | "a";
  className?: string;
  children: React.ReactNode;
};

type ElevatedCardProps = ElevatedCardOwnProps &
  Omit<React.HTMLAttributes<HTMLElement>, keyof ElevatedCardOwnProps> &
  Record<string, unknown>;

/**
 * Shared "elevated" card visual treatment used across the site:
 * subtle lift on hover, colored glow shadow, top highlight line,
 * and a soft vertical gradient depth overlay.
 *
 * Overlays are absolutely positioned and rendered before children,
 * so `children` naturally paint on top without needing z-index.
 */
export function ElevatedCard({
  as: Tag = "div",
  className,
  children,
  ...rest
}: ElevatedCardProps) {
  const Comp = Tag as React.ElementType;
  return (
    <Comp
      {...rest}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:bg-surface-elevated hover:shadow-[0_24px_60px_-16px_var(--glow)]",
        className,
      )}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-0 transition-opacity group-hover:opacity-100"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-primary/[0.04] via-transparent to-transparent"
      />
      {children}
    </Comp>
  );
}
