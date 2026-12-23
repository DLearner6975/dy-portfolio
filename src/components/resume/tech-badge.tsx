import type { MouseEvent } from 'react'
import { cn } from '@/lib/utils'
import { techLinks } from '@/lib/tech-links'

export function TechBadge({
  name,
  active,
  onClick,
}: {
  name: string
  active?: boolean
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void
}) {
  const href = techLinks[name]
  const cls = cn(
    'rounded-full border px-3 py-1 text-xs font-medium transition-all',
    active
      ? 'border-primary/50 bg-primary/15 text-primary shadow-[0_0_18px_-6px_var(--glow)] -translate-y-0.5'
      : 'border-border bg-surface text-muted-foreground hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/10 hover:text-primary hover:shadow-[0_0_20px_-8px_var(--glow)]',
  )
  const body = <span className={cls}>{name}</span>
  if (onClick) {
    return (
      <button type="button" onClick={onClick} className="inline-block">
        {body}
      </button>
    )
  }
  return href ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block"
    >
      {body}
    </a>
  ) : (
    <span className="inline-block">{body}</span>
  )
}
