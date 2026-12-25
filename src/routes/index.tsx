import { createFileRoute } from '@tanstack/react-router'
import { Hero } from '@/components/sections/hero'
import { Projects } from '@/components/sections/projects'
import { Skills } from '@/components/sections/skills'
import { About } from '@/components/sections/about'
import { Cta } from '@/components/sections/cta'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'Doran Yilla | Full-Stack Software Engineer' },
      {
        name: 'description',
        content:
          'Full-stack software engineer with 10+ years delivering React, Next.js, Node.js, and .NET applications for enterprise and public-sector clients, including the U.S. Geological Survey.',
      },
    ],
  }),
  component: Index,
})

function Index() {
  return (
    <main className="relative overflow-hidden">
      <Hero />
      <Projects />
      <Skills />
      <About />
      <Cta />
    </main>
  )
}
