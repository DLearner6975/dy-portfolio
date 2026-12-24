import viberHotspotImage from '@/assets/viber-hotspot.webp'
import pikachuFriendsImage from '@/assets/pikachu-and-friends.webp'
import myPortfolioImage from '@/assets/my-portfolio.webp'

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
      'A full-stack social activity platform for creating, joining, and discussing local events, with a React client, an ASP.NET Core API, SQL Server, and a public Azure deployment.',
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
      'Vite',
      'Material UI',
      'Framer Motion',
      'MobX',
      'TanStack Query',
      'React Router',
      'React Hook Form',
      'Zod',
      'React Leaflet',
      'Axios',
      'C#',
      'MediatR',
      'AutoMapper',
      'FluentValidation',
      'ASP.NET Core Identity',
      'Cloudinary',
      'Docker',
      'Azure',
      'Azure App Service',
      'Azure SQL',
      'GitHub Actions',
      'Application Insights',
    ],
    sections: [
      {
        title: 'Overview',
        paragraphs: [
          'Viber Hotspot is a personal full-stack project: a social activity platform where people create, join, and discuss local events. On this site it is the public sample of an application I designed and built from the browser through the API, the database, photo storage, and the Azure host.',
          'A visitor can browse a paginated activity feed and open an event to read the description, date, category, venue, and city. Each activity also has a map location. After signing in, a user can create, edit, or cancel an activity, attend one hosted by someone else, or host their own. Hosting and attending are separate roles on the same event.',
          'The social side of the product sits on top of those activities. Users register and manage a profile, upload a cropped photo, and follow or unfollow other people. Comments on an activity arrive in real time through SignalR, so a discussion updates without a page refresh.',
          'The client is a React and TypeScript single-page app. It talks to an ASP.NET Core API split into Domain, Application, Infrastructure, Persistence, and API projects. SQL Server stores users, activities, attendance, comments, photos, and follow relationships. Cloudinary stores uploaded images. Production runs on Azure App Service with Azure SQL, and GitHub Actions builds and deploys on push to main.',
          'The live app and the GitHub repository are both public. The sections below go through the client, the API, the data model, and the deployment in more detail.',
        ],
      },
      {
        title: 'Frontend',
        paragraphs: [
          'The client is React 19 and TypeScript, built with Vite. Material UI and Framer Motion handle the interface. TanStack Query caches server data, and MobX holds client state. React Router handles navigation.',
          'Forms use React Hook Form with Zod validation. React Leaflet renders activity locations. Axios calls the REST API, and the SignalR client keeps comments on an activity live.',
        ],
      },
      {
        title: 'Backend',
        paragraphs: [
          'The API is ASP.NET Core 9. Controllers cover login and registration, activities, profiles, and photos. Comments go through a SignalR hub at /comments.',
          'Application logic uses MediatR for CQRS handlers, AutoMapper for DTOs, and FluentValidation for request rules. ASP.NET Core Identity handles accounts, with role-based authorization. Cloudinary stores photo uploads.',
        ],
      },
      {
        title: 'Database',
        paragraphs: [
          'Persistence is Entity Framework Core 9 against SQL Server. Local development runs SQL Server 2022 in Docker. Production uses Azure SQL Database.',
          'The model includes users, activities, attendees, comments, photos, and follow relationships. An activity stores title, date, description, category, cancellation state, and venue coordinates. Activities are indexed by date. EF Core migrations and seed data run on first start.',
        ],
      },
      {
        title: 'Deployment',
        paragraphs: [
          'The production app is hosted on Azure App Service at viber-hotspot.azurewebsites.net, with Azure SQL as the database. GitHub Actions builds the React client with pnpm, publishes the .NET API with the frontend bundled, and deploys on push to main using OpenID Connect.',
          'Application Insights is used for performance and error monitoring. Docker runs SQL Server 2022 for local development.',
        ],
      },
    ],
  },
  {
    slug: 'pikachu-and-friends',
    title: 'Pikachu and Friends',
    eyebrow: 'Personal project',
    role: 'Designed and built the application',
    summary:
      'A Next.js Pokémon explorer for browsing, filtering, and inspecting a large PokeAPI catalog, with a normalized data layer, a reducer-driven store, and a public Vercel deployment.',
    image: pikachuFriendsImage,
    featured: true,
    evidence: 'Personal project',
    links: {
      demo: 'https://pokemon-app-nine-amber.vercel.app/',
      repo: 'https://github.com/DLearner6975/pokemon-app',
    },
    tags: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'shadcn/ui',
      'PokeAPI',
      'Radix UI',
      'Lucide',
      'Embla Carousel',
      'tsParticles',
      'Vercel',
      'GitHub Actions',
    ],
    sections: [
      {
        title: 'Overview',
        paragraphs: [
          'Pikachu and Friends is a personal Next.js project: a Pokémon explorer where people browse a large catalog, filter it, and open a species for stats, types, and evolutions. On this site it is the public sample of an application I designed and built around PokeAPI, from the server data layer through the interactive client and the Vercel host.',
          'A visitor can search the catalog by name and filter by type, generation, habitat, shape, color, legendary, and mythical. Results are paginated. Each card shows artwork, types, and abilities, and flips to reveal more of the record. Opening a Pokémon loads a detail page with height, weight, category, abilities, base stats, damage relations, and the evolution chain. Previous and next controls, plus a species picker, move through the catalog.',
          'Search and filter state is written into the URL, so a result set can be shared and restored on reload. The list route bootstraps the catalog on the server, hydrates a reducer-driven store, and then lets the client handle search, filters, and pagination from typed records.',
          'The app is Next.js 15, React 19, and TypeScript, styled with Tailwind CSS and shadcn/ui. Server code fetches PokeAPI catalog, species, evolution, and type endpoints, normalizes the records, caches them, and builds filter indexes. Production runs on Vercel, and GitHub Actions lints and builds on pull requests and on push to main.',
          'The live app and the GitHub repository are both public. The sections below go through the client, the data layer, and the deployment in more detail.',
        ],
      },
      {
        title: 'Frontend',
        paragraphs: [
          'The client is React 19 and TypeScript on the Next.js App Router. Tailwind CSS, shadcn/ui, and Radix UI handle the interface. Lucide supplies icons, Embla Carousel shows detail artwork, and tsParticles adds the background animation.',
          'Catalog, search, filters, and pagination live in a reducer-backed store shared through React Context and custom hooks. Selectors derive the current page, filter option counts, and matching ids from precomputed indexes. Search input is deferred so typing stays responsive while the filtered list updates. Changing a filter or the query resets the page and writes the new state into the URL.',
        ],
      },
      {
        title: 'Data',
        paragraphs: [
          'The data source is the public PokeAPI. The catalog load requests up to 1,025 Pokémon, then fetches details and species for each record with a concurrency limit of 24. Detail pages also load the evolution chain and type data for damage relations.',
          'Raw responses are normalized into typed entities with id, name, artwork, types, abilities, stats, generation, habitat, shape, color, and legendary or mythical flags. The catalog stores entities by id, a name lookup, and indexes for each filter dimension. Fetch results revalidate after 24 hours, and the normalized catalog is cached with next/cache so later requests reuse the prepared data.',
        ],
      },
      {
        title: 'Deployment',
        paragraphs: [
          'The production app is hosted on Vercel at pokemon-app-nine-amber.vercel.app. The Next.js server renders the list and detail routes, fetches PokeAPI on the server, and serves the interactive client.',
          'GitHub Actions installs dependencies with pnpm, then runs lint and a production build on pull requests and on push to main.',
        ],
      },
    ],
  },
  {
    slug: 'my-portfolio',
    title: 'My Portfolio',
    eyebrow: 'Personal project',
    role: 'Designed and built the application',
    summary:
      'This website: a TanStack Start portfolio with typed case studies, an interactive resume, light and dark themes, and a contact form validated with Zod on the client and the server, deployed on Netlify.',
    image: myPortfolioImage,
    featured: true,
    evidence: 'Personal project',
    links: {
      demo: 'https://doran-yilla.netlify.app/',
      repo: 'https://github.com/DLearner6975/dy-portfolio',
    },
    tags: [
      'TanStack Start',
      'TanStack Router',
      'TanStack Form',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'shadcn/ui',
      'Zod',
      'Vite',
      'Nodemailer',
      'Netlify',
      'Lucide',
    ],
    sections: [
      {
        title: 'Overview',
        paragraphs: [
          'My Portfolio is this website: a personal site that presents professional experience, public project write-ups, and a way to get in touch. On this site it is the application I designed and built to host that record, from the routed pages through the contact server function and the Netlify host.',
          'A visitor can start on the home page, which introduces the work, lists selected case studies, groups technical skills, and ends with a contact call to action. The Work page lists each public case study. Each study has its own route with the role, evidence type, stack tags, optional live and source links, and a written breakdown of the system.',
          'The Experience page is the interactive resume. It shows years of experience, company count, technology count, and the two clouds used in production work, then a searchable tech stack. Selecting one or more technologies filters the experience timeline to the roles that used them. On a wide screen the timeline is a keyboard-navigable list beside a detail card. On a small screen each role expands in place. The page also lists highlighted achievements, education, and a downloadable resume PDF.',
          'The Contact page pairs email, location, and response-time details with a form for name, email, subject, and message. Light and dark themes follow the stored preference or the system setting, and a toggle in the header switches them. The site is TanStack Start, React 19, and TypeScript, styled with Tailwind CSS. Production runs on Netlify.',
          'The live site and the GitHub repository are both public. The sections below go through the client, the resume page, the contact path, and the deployment in more detail.',
        ],
      },
      {
        title: 'Frontend',
        paragraphs: [
          'The client is React 19 and TypeScript on TanStack Start. TanStack Router generates routes from files under src/routes, including the home page, work index, case-study pages, resume, contact, and a sitemap.xml server route. Each route sets its own title and description. The root route supplies the document shell, shared navigation, footer, theme provider, and not-found and error screens.',
          'Tailwind CSS 4 and a small set of shared UI components handle the interface. Lucide supplies icons. The header stays fixed, gains a blurred background after scroll, and collapses into a menu on small screens. An inline script applies the saved or preferred theme before hydration so the first paint uses the correct colors. The choice is stored in localStorage. Case-study content, resume data, and profile links live in typed modules, so the pages render from one source of record.',
        ],
      },
      {
        title: 'Resume',
        paragraphs: [
          'The Experience page keeps tech-stack filters and the active role in page state. The stack can be searched by name and narrowed by category. Clicking a technology adds it to the filter, opens the first matching role, and scrolls to the experience section. Roles that do not include the selected technologies stay visible and dimmed, so the rest of the timeline remains in view.',
          'On a wide screen the timeline is a listbox. Arrow keys move between roles, and the detail card shows the period, title, tags, and bullets for the active job. On a small screen the same roles become expandable rows. Summary figures for years, companies, technologies, and clouds count up when they enter the viewport.',
        ],
      },
      {
        title: 'Contact',
        paragraphs: [
          'The form uses TanStack Form. Zod validates name, email, subject, and message on the client, with field-level errors tied to the inputs through aria-invalid and aria-describedby. After a valid submit, a TanStack Start server function parses the same shape again with Zod before any email is sent.',
          'The server function sends mail through Nodemailer and Gmail SMTP. Credentials stay in environment variables. Message fields are escaped before they are written into the HTML body, and the visitor email is set as Reply-To. If mail is not configured or the send fails, the form shows an error. A successful send replaces the form with a confirmation and a way to send another message.',
        ],
      },
      {
        title: 'Deployment',
        paragraphs: [
          'The production site is hosted on Netlify at doran-yilla.netlify.app. The Vite build uses the Netlify TanStack Start plugin. netlify.toml runs vite build and publishes the client output. TanStack Start server-renders the routes, then hydrates the interactive client.',
          'A sitemap.xml route lists the public pages and case studies and caches the response for an hour. Server middleware and the server entry turn unexpected failures into a generic error page with a retry and a link home.',
        ],
      },
    ],
  },
]

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug)
}

export const featuredCaseStudies = caseStudies.filter((study) => study.featured)
