import { Code2, Mail } from 'lucide-react'
import { Linkedin, Github, Gmail } from '@thesvg/react'
import { profile } from '@/lib/profile'

const socialLinks = [
  { label: 'GitHub', href: profile.github, icon: Github },
  { label: 'LinkedIn', href: profile.linkedin, icon: Linkedin },
  { label: 'Email', href: `mailto:${profile.email}`, icon: Gmail },
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-2">
            <Code2 className="h-5 w-5 text-primary" />
            <span className="text-sm font-semibold text-foreground">
              Doran Yilla
            </span>
          </div>

          <p className="text-sm text-muted-foreground">
            &copy; {currentYear} Doran Yilla. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            {socialLinks.map((link) => {
              const Icon = link.icon
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={
                    link.href.startsWith('http')
                      ? 'noopener noreferrer'
                      : undefined
                  }
                  className="rounded-full bg-muted p-2.5 text-muted-foreground transition-all hover:bg-primary hover:text-primary-foreground"
                  aria-label={link.label}
                >
                  <Icon className="h-4 w-4" />
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </footer>
  )
}
