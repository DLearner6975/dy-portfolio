import viberHotspotImage from '@/assets/viber-hotspot.webp'
import pikachuFriendsImage from '@/assets/pikachu-and-friends.webp'
import myPortfolioImage from '@/assets/my-portfolio.webp'

export interface Project {
  id: string
  title: string
  description: string
  tags: string[]
  image?: string
  links?: {
    demo?: string
    repo?: string
  }
}

export interface SkillCategory {
  title: string
  skills: string[]
}

export const projects: Project[] = [
  {
    id: 'viber-hotspot',
    title: 'Viber Hotspot',
    image: viberHotspotImage,
    description:
      'A high-performance, full-stack social activity platform designed for local event discovery and community engagement. Built with ASP.NET Core 9 and React 19, the application leverages SignalR for real-time interaction and a Clean Architecture approach to ensure a scalable, maintainable codebase.',
    links: {
      demo: 'https://viber-hotspot.azurewebsites.net/',
      repo: 'https://github.com/DLearner6975/viber-hotspot',
    },
    tags: [
      'React',
      'TypeScript',
      'ASP.NET Core',
      'Vite',
      'Material UI',
      'SQL Server',
      'Cloudinary',
      'MobX',
      'TanStack Query',
      'SignalR',
      'React Hook Form',
      'Zod',
      'MediatR',
      'AutoMapper',
      'Entity Framework Core',
      'React Leaflet',
      'Axios',
      'Docker',
      'Azure',
    ],
  },
  {
    id: 'pikachu-and-friends',
    title: 'Pikachu and Friends',
    image: pikachuFriendsImage,
    description:
      "A scalable data orchestration layer on top of the PokeAPI, transforming a UI project into a masterclass in state management. By implementing normalization, caching, and a reducer-driven store, I created a high-performance architecture that handles complex data with ease. Inspired by my kids' passion for Pokémon.",
    links: {
      demo: 'https://pokemon-app-nine-amber.vercel.app/',

      repo: 'https://github.com/DLearner6975/pokemon-app',
    },
    tags: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'ShadCN',
      'Axios',
      'PokeAPI',
    ],
  },
  {
    id: 'my-portfolio',
    title: 'My Portfolio',
    image: myPortfolioImage,
    description:
      'A portfolio website built with Next.js, React, TypeScript, Tailwind CSS, ShadCN, and Axios. It showcases my projects and skills.',
    links: {
      demo: 'https://doran-yilla.netlify.app',
      repo: 'https://github.com/DLearner6975/dy-portfolio',
    },
    tags: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'ShadCN UI',
      'TanStack Query',
      'TanStack Router',
      'TanStack Form',
      'TanStack Table',
      'TanStack Pagination',
      'TanStack Sorting',
      'TanStack Filter',
      'TanStack Pagination',
    ],
  },
]

export const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend',
    skills: [
      'React',
      'Next.js',
      'TypeScript',
      'JavaScript',
      'Redux',
      'TanStack',
      'React Hook Form',
      'Tailwind CSS',
      'ShadCN UI',
      'Sass',
      'HTML5',
      'CSS',
      'React Query',
      'React Router',
      'Expo',
      'MobX',
      'Material UI',
      'Angular',
    ],
  },
  {
    title: 'Backend / Database',
    skills: [
      'Node.js',
      '.NET',
      'SQL Server',
      'Oracle',
      'MySQL',
      'PostgreSQL',
      'Redis',
      'Elasticsearch',
      'Kafka',
      'Drizzle',
      'Apollo GraphQL',
      'Prisma',
      'GraphQL',
      'JSON',
    ],
  },
  {
    title: 'Tooling',
    skills: [
      'VS Code',
      'Cursor',
      'Microsoft Copilot',
      'OpenAI ChatGPT',
      'Figma',
      'Vite',
      'Expo',
      'Git',
      'GitHub',
      'Microsoft Teams',
      'Slack',
    ],
  },
  {
    title: 'DevOps',
    skills: [
      'Docker',
      'AWS',
      'Azure',
      'Azure DevOps',
      'GitHub Actions',
      'Jest',
      'Vitest',
      'Cypress',
      'Playwright',
    ],
  },
]

export const aboutContent = {
  headline:
    "I'm a Software Engineer who thrives on solving complex problems with elegant, maintainable code.",
  paragraphs: [
    "My focus is on building systems that scale, whether that's architecting microservices, optimizing database queries, or crafting responsive user interfaces.",
    "What excites me most is the constant evolution of technology. I'm not tied to a single stack or framework — I adapt to whatever tools best solve the problem at hand. Give me a new language, framework, or platform, and I'll dive deep to master it. This adaptability has allowed me to work across React, TypeScript, C#, Node.js, and countless other technologies throughout my career.",
    "I believe great engineering is about more than code — it's about understanding systems, collaborating with teams, and continuously learning. Whether I'm debugging a complex distributed system or learning a new technology to meet project needs, I approach every challenge with curiosity and determination.",
  ],
}
