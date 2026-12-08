import viberHotspotImage from '@/assets/viber-hotspot.webp'
import pikachuFriendsImage from '@/assets/pikachu-and-friends.webp'

export interface CaseStudySection {
  title: string
  paragraphs: string[]
}

export interface CaseStudy {
  slug: string
  title: string
  eyebrow: string
  summary: string
  role: string
  period?: string
  image?: string
  tags: string[]
  featured: boolean
  evidence: 'Professional experience' | 'Personal project'
  links?: {
    demo?: string
    repo?: string
  }
  sections: CaseStudySection[]
}

export const caseStudies: CaseStudy[] = [
  // {
  //   slug: 'federal-client-delivery',
  //   title: 'Government client delivery',
  //   eyebrow: 'Professional experience · Dynamo Technologies',
  //   period: 'Nov 2023 — Mar 2026',
  //   role: 'Software Engineer / Consultant',
  //   summary:
  //     'User-facing features for government clients, including the U.S. Geological Survey, across React, Next.js, Node.js services, and Azure-hosted data.',
  //   featured: true,
  //   evidence: 'Professional experience',
  //   tags: [
  //     'React',
  //     'Next.js',
  //     'TypeScript',
  //     'Node.js',
  //     'Azure',
  //     'REST',
  //     'TanStack Query',
  //     'Vitest',
  //     'GitHub Actions',
  //   ],
  //   sections: [
  //     {
  //       title: 'Overview',
  //       paragraphs: [
  //         'At Dynamo Technologies I delivered production features for government clients. The public record names the U.S. Geological Survey. The work connected React and Next.js interfaces to Node.js services and data hosted on Azure.',
  //         'This is client work. I am not publishing private repositories, schemas, or internal diagrams.',
  //       ],
  //     },
  //     {
  //       title: 'Role and contribution',
  //       paragraphs: [
  //         'I was a software engineer and consultant on the delivery team. I built user-facing features, REST APIs, data-access changes, automated tests, and production telemetry. I also used Cursor and GitHub Copilot while implementing that work.',
  //       ],
  //     },
  //     {
  //       title: 'Frontend',
  //       paragraphs: [
  //         'Interfaces were React and Next.js with TypeScript. TanStack Query handled server state. Server-side rendering and offline-first PWA behavior kept key workflows usable when connectivity was poor. A dashboard and critical report page improved from 4.2 seconds to 1.1 seconds.',
  //       ],
  //     },
  //     {
  //       title: 'Backend and API',
  //       paragraphs: [
  //         'Node.js services exposed REST APIs for the workflows I owned. I optimized data access on a key path from an average of 450 ms to 120 ms and added role-based access control. I am not describing unpublished endpoint contracts here.',
  //       ],
  //     },
  //     {
  //       title: 'Data',
  //       paragraphs: [
  //         'The application data for this work was hosted on Azure. The resume does not publish the schema, indexes, or query plans, so those details are not repeated as if they were public artifacts.',
  //       ],
  //     },
  //     {
  //       title: 'Delivery and operations',
  //       paragraphs: [
  //         'Vitest, GitHub Actions, and Azure DevOps raised automated test coverage from 35% to 82%. Azure Monitor and Application Insights provided logging, health telemetry, and a way to investigate production issues.',
  //       ],
  //     },
  //     {
  //       title: 'Results',
  //       paragraphs: [
  //         '15+ core user-facing features shipped for government clients. The measured changes above are the ones I am willing to put on a public page because they are already stated on my resume.',
  //       ],
  //     },
  //   ],
  // },
  {
    slug: 'viber-hotspot',
    title: 'Viber Hotspot',
    eyebrow: 'Personal project',
    role: 'Designed and built the application',
    summary:
      'A social activity application for local event discovery, with a React client, an ASP.NET Core API, SQL Server, and a public Azure deployment.',
    image: viberHotspotImage,
    featured: true,
    evidence: 'Personal project',
    links: {
      demo: 'https://viber-hotspot.azurewebsites.net/',
      repo: 'https://github.com/DLearner6975/viber-hotspot',
    },
    tags: [
      'React',
      'TypeScript',
      'ASP.NET Core',
      'SQL Server',
      'Entity Framework Core',
      'SignalR',
      'Material UI',
      'TanStack Query',
      'Docker',
      'Azure',
    ],
    sections: [
      {
        title: 'Overview',
        paragraphs: [
          'Viber Hotspot is a personal project for discovering local events and activity. It is the public full-stack sample on this site: a browser client, a .NET API, a relational database, and an Azure host.',
          'The public GitHub repository does not include an architecture write-up. The layers below are the stack published with the project. I am not filling in schema, auth flows, or test results that are not documented there.',
        ],
      },
      {
        title: 'Frontend',
        paragraphs: [
          'The client is React and TypeScript. The published stack includes Material UI, TanStack Query, MobX, React Hook Form, Zod, React Leaflet, and a SignalR client for live updates.',
        ],
      },
      {
        title: 'Backend',
        paragraphs: [
          'The API is ASP.NET Core. The published stack includes Entity Framework Core, SignalR, MediatR, and AutoMapper, organized with a clean-architecture layout.',
        ],
      },
      {
        title: 'Database',
        paragraphs: [
          'The application uses SQL Server through Entity Framework Core. Table design and indexing are not documented in the public repo, so they are not described here.',
        ],
      },
      {
        title: 'Deployment',
        paragraphs: [
          'The live app is hosted on Azure App Service. Docker is part of the published stack. There is no public write-up of the pipeline, logging, or monitoring for this project.',
        ],
      },
    ],
  },
  {
    slug: 'pikachu-and-friends',
    title: 'Pikachu and Friends',
    eyebrow: 'Personal project · frontend',
    role: 'Built the client',
    summary:
      'A Next.js client over PokeAPI. It shows typed data shaping, caching, and a reducer-driven store. It is not a system I host end to end.',
    image: pikachuFriendsImage,
    featured: true,
    evidence: 'Personal project',
    links: {
      demo: 'https://pokemon-app-nine-amber.vercel.app/',
      repo: 'https://github.com/DLearner6975/pokemon-app',
    },
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'shadcn/ui'],
    sections: [
      {
        title: 'Overview',
        paragraphs: [
          'This is a personal frontend project inspired by my kids and Pokémon. It reads the public PokeAPI and presents that data in a Next.js interface styled with Tailwind CSS and shadcn/ui.',
        ],
      },
      {
        title: 'Frontend',
        paragraphs: [
          'The client normalizes API records, caches them, and keeps view state in a reducer-driven store so repeated views do not depend on raw response shape. That is the engineering point of the project.',
        ],
      },
      {
        title: 'What this project does not show',
        paragraphs: [
          'There is no database, authentication, or API that I operate. Deployment is a static client on Vercel in front of a third-party API. I treat it as a frontend sample, not as proof of backend or cloud work.',
        ],
      },
    ],
  },
]

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug)
}

export const featuredCaseStudies = caseStudies.filter((study) => study.featured)
