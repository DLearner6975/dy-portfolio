export interface SkillCategory {
  title: string
  note?: string
  skills: string[]
}

export interface ExperienceRole {
  period: string
  company: string
  role: string
  tags: string[]
  bullets: string[]
}

export const heroContent = {
  eyebrow: 'Open to new opportunities',
  name: 'Doran Yilla',
  title: 'Full-Stack Software Engineer',
  subhead: 'Frontend, backend, cloud, and AI-assisted engineering',
  introduction:
    'Software engineer with 10+ years building production web applications for enterprise and public-sector clients, including the U.S. Geological Survey. I design React and Next.js interfaces, Node.js and ASP.NET Core services, and relational data on Azure and AWS. I use Cursor and GitHub Copilot to speed delivery. Application-level AI on this site is a labeled portfolio project, separate from production client work.',
}

export const proofPoints = [
  {
    value: '10+ years',
    label: 'Enterprise and public-sector delivery, including USGS',
  },
  {
    value: '450 ms → 120 ms',
    label: 'API response time on a federal client workflow',
  },
  {
    value: '4.2 s → 1.1 s',
    label: 'Critical report page after SSR, caching, and PWA work',
  },
]

export const aboutContent = {
  headline:
    'I build production applications from the interface through the API and the database.',
  paragraphs: [
    'For the last 10 years I have shipped and maintained web applications for enterprise teams and government clients. At Dynamo Technologies that included the U.S. Geological Survey: React and Next.js interfaces, Node.js services, and Azure-hosted data.',
    'Earlier work includes production React and Next.js features on AWS at On3, full-stack React and .NET systems at Eduphoria, and ASP.NET MVC applications for the City of Houston.',
    'Cursor and GitHub Copilot are part of how I deliver. They are development tools. They are not a substitute for the production systems above, and they are separate from the AI portfolio project on this site.',
  ],
}

export const aboutHighlights = [
  {
    title: 'Public-sector delivery',
    description:
      '15+ user-facing features for government clients, including the U.S. Geological Survey.',
  },
  {
    title: 'Measured results',
    description:
      'API time from 450 ms to 120 ms, a critical page from 4.2 s to 1.1 s, and test coverage from 35% to 82%.',
  },
  {
    title: 'Production operations',
    description:
      'Azure Monitor, Application Insights, and CloudWatch used while supporting live applications.',
  },
]

export const skillCategories: SkillCategory[] = [
  {
    title: 'Languages',
    skills: ['JavaScript', 'TypeScript', 'C#', 'SQL'],
  },
  {
    title: 'Frontend',
    skills: [
      'React',
      'Next.js',
      'TanStack Query',
      'React Hook Form',
      'Zod',
      'Tailwind CSS',
      'Material UI',
      'shadcn/ui',
    ],
  },
  {
    title: 'Backend',
    skills: [
      'Node.js',
      'Express',
      'ASP.NET Core',
      'REST',
      'GraphQL',
      'Entity Framework',
    ],
  },
  {
    title: 'Databases and data',
    skills: [
      'SQL Server',
      'MySQL',
      'PostgreSQL',
      'Oracle',
      'Aurora',
      'DynamoDB',
    ],
  },
  {
    title: 'Cloud and DevOps',
    skills: [
      'Azure App Service',
      'Azure Functions',
      'Azure DevOps',
      'AWS Lambda',
      'Amazon S3',
      'CloudFront',
      'Amazon ECS',
      'Docker',
      'GitHub Actions',
      'CI/CD',
    ],
  },
  {
    title: 'Testing and quality',
    skills: ['Vitest', 'NUnit', 'WatiN'],
  },
  {
    title: 'AI-assisted development',
    note: 'Coding tools used on the job. This is not AI application engineering.',
    skills: ['Cursor', 'GitHub Copilot', 'ChatGPT'],
  },
  {
    title: 'AI engineering',
    note: 'Shown only in the experience-assistant portfolio project. Not production client work.',
    skills: [
      'OpenAI API',
      'Structured outputs',
      'Tool calling',
      'Streaming responses',
    ],
  },
]

export const experience: ExperienceRole[] = [
  {
    period: 'Nov 2023 — Mar 2026',
    company: 'Dynamo Technologies',
    role: 'Software Engineer / Consultant',
    tags: [
      'React',
      'Next.js',
      'TypeScript',
      'Node.js',
      'Express',
      'Azure',
      'REST',
      'TanStack Query',
      'Vitest',
      'GitHub Actions',
      'PostgreSQL',
      'React Hook Form',
      'Zod',
      'Tailwind CSS',
      'Material UI',
      'shadcn/ui',
      'React Hook Form',
      'Tailwind CSS',
      'Material UI',
      'Rest',
      'Playwright',
      'PWA',
    ],
    bullets: [
      'Developed and delivered 15+ user-facing features for government clients, including the U.S. Geological Survey, connecting React and Next.js interfaces with Node.js services and Azure-hosted data.',
      'Built and maintained REST APIs and optimized data access, reducing average response time from 450 ms to 120 ms, and implemented role-based access controls.',
      'Implemented TanStack Query, server-side rendering, and offline-first PWA behavior. Dashboard and critical report page load time improved from 4.2 seconds to 1.1 seconds.',
      'Added unit tests and CI checks with Vitest, GitHub Actions, and Azure DevOps, increasing automated test coverage from 35% to 82%.',
      'Configured logging, health telemetry, and monitoring with Azure Monitor and Application Insights.',
      'Used Cursor and GitHub Copilot in day-to-day development, code review, and delivery. These are coding tools, not production AI features.',
    ],
  },
  {
    period: 'Jul 2020 — Oct 2023',
    company: 'On3',
    role: 'Software Engineer',
    tags: [
      'React',
      'Next.js',
      'TypeScript',
      'Node.js',
      'AWS',
      'Lambda',
      'S3',
      'CloudFront',
      'ECS',
      'React Hook Form',
      'Yup',
      'Formik',
      'Tailwind CSS',
      'XUnit',
      'Material UI',
      'Rest',
      'ASP.NET Core',
    ],
    bullets: [
      'Built and supported production web features with React, Next.js, TypeScript, and Node.js.',
      'Supported high-traffic applications using server-side rendering and AWS Lambda, S3, CloudFront, and ECS, including peaks above 150,000 requests per hour.',
      'Developed event-triggered file and image processing with S3 notifications and Lambda, handling about 25,000 media assets per day.',
      'Used CloudWatch logs to troubleshoot production issues during high-traffic periods.',
      'Collaborated on two React Native applications released on iOS and Android.',
    ],
  },
  {
    period: 'Sep 2015 — Jun 2020',
    company: 'Eduphoria',
    role: 'Software Engineer',
    tags: [
      'React',
      'C#',
      '.NET',
      'REST',
      'MySQL',
      'AWS',
      'Aurora',
      'DynamoDB',
      'Node.js',
      'Material UI',
      'Rest',
      'Web API',
      'ASP.NET Core',
      'Asp.Net Web Forms',
      'ASP.NET MVC',
      'Selenium',
      'Cypress',
    ],
    bullets: [
      'Developed and maintained full-stack features with React, C#, .NET Core, Web API, and MySQL.',
      'Created REST APIs that connected user-facing workflows to business logic and persisted data.',
      'Worked on application modernization involving AWS services and application data storage.',
      'Used MySQL, Aurora, and DynamoDB for different data access needs.',
    ],
  },
  {
    period: 'Jul 2013 — Aug 2015',
    company: 'City of Houston',
    role: 'Application Developer',
    tags: [
      'ASP.NET',
      'C#',
      'SQL Server',
      'Oracle',
      'Entity Framework',
      'Kendo UI',
      'Bootstrap',
      'NUnit',
      'WatiN',
      'Rest',
      'ASP.NET MVC',
      'ASP.NET Web Forms',
      'Node.js',
    ],
    bullets: [
      'Worked on a five-person team modernizing ASP.NET Web Forms applications to ASP.NET MVC.',
      'Built UI with C#, ASP.NET MVC, Bootstrap, and Kendo UI, plus controller logic, view models, and Entity Framework data access.',
      'Created and maintained SQL Server and Oracle objects, including T-SQL queries, stored procedures, and views.',
      'Wrote automated web tests with NUnit and WatiN.',
    ],
  },
]

export const achievements = [
  'Delivered 15+ features for government clients, including the U.S. Geological Survey',
  'Reduced a key API workflow from 450 ms to 120 ms and added role-based access control',
  'Cut a critical report page from 4.2 s to 1.1 s with SSR, TanStack Query, and offline-first PWA behavior',
  'Raised automated test coverage from 35% to 82% with Vitest, GitHub Actions, and Azure DevOps',
  'Supported high-traffic React and Next.js applications on AWS, including Lambda, S3, CloudFront, and ECS',
  'Used Cursor and GitHub Copilot to speed implementation, review, and debugging',
]

export const resumeStack = [
  {
    title: 'Frontend',
    description: 'Interfaces used in production client work',
    items: [
      'React',
      'Next.js',
      'TypeScript',
      'TanStack Query',
      'React Hook Form',
      'Zod',
      'Tailwind CSS',
      'Material UI',
      'shadcn/ui',
      'Kendo UI',
      'Bootstrap',
      'Formik',
      'Yup',
    ],
  },
  {
    title: 'Backend',
    description: 'Services, APIs, and data access',
    items: [
      'Node.js',
      'C#',
      '.NET',
      'REST',
      'Entity Framework',
      'Express',
      'ASP.NET Core',
      'ASP.NET Web Forms',
      'ASP.NET MVC',
    ],
  },
  {
    title: 'Cloud',
    description: 'Platforms and delivery used on the job',
    items: ['AWS', 'Azure', 'Lambda', 'S3', 'CloudFront', 'GitHub Actions'],
  },
  {
    title: 'Database',
    description: 'Stores named in production work',
    items: [
      'SQL Server',
      'MySQL',
      'Oracle',
      'Aurora',
      'DynamoDB',
      'PostgreSQL',
    ],
  },
]
