import { createFileRoute } from '@tanstack/react-router'
import type {} from '@tanstack/react-start'

// TODO: replace with your project URL once a custom domain is set.
const BASE_URL = 'https://doran-yilla.netlify.app'

interface SitemapEntry {
  path: string
  lastmod?: string
  changefreq?:
    'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never'
  priority?: string
}

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: async () => {
        const entries: SitemapEntry[] = [
          { path: '/', changefreq: 'weekly', priority: '1.0' },
          { path: '/work', changefreq: 'monthly', priority: '0.9' },
          {
            path: '/work/federal-client-delivery',
            changefreq: 'monthly',
            priority: '0.8',
          },
          {
            path: '/work/viber-hotspot',
            changefreq: 'monthly',
            priority: '0.8',
          },
          {
            path: '/work/pikachu-and-friends',
            changefreq: 'monthly',
            priority: '0.6',
          },
          {
            path: '/work/my-portfolio',
            changefreq: 'monthly',
            priority: '0.6',
          },
          {
            path: '/work/experience-assistant',
            changefreq: 'monthly',
            priority: '0.7',
          },
          { path: '/resume', changefreq: 'monthly', priority: '0.8' },
          { path: '/contact', changefreq: 'monthly', priority: '0.8' },
        ]

        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
            e.changefreq
              ? `    <changefreq>${e.changefreq}</changefreq>`
              : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join('\n'),
        )

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join('\n')

        return new Response(xml, {
          headers: {
            'Content-Type': 'application/xml',
            'Cache-Control': 'public, max-age=3600',
          },
        })
      },
    },
  },
})
