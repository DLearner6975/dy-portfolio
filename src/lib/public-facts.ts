export const publicFacts = [
  'Doran Yilla has 10+ years of experience building web applications across frontend, backend, and cloud environments.',
  'At Dynamo Technologies from November 2023 to March 2026, he delivered 15+ user-facing features for government clients, including the U.S. Geological Survey.',
  'That Dynamo work connected React and Next.js interfaces with Node.js services and Azure-hosted data.',
  'A Dynamo REST workflow improved from an average of 450 ms to 120 ms, and role-based access control was added.',
  'TanStack Query, server-side rendering, and offline-first PWA behavior reduced a critical report page from 4.2 seconds to 1.1 seconds.',
  'Vitest, GitHub Actions, and Azure DevOps raised automated test coverage from 35% to 82% at Dynamo.',
  'Azure Monitor and Application Insights were used for logging and production health at Dynamo.',
  'Cursor and GitHub Copilot were used as development tools at Dynamo, not as production AI features.',
  'At On3 from July 2020 to October 2023, he built React, Next.js, TypeScript, and Node.js features and supported AWS Lambda, S3, CloudFront, and ECS during peaks above 150,000 requests per hour.',
  'On3 media processing used S3 notifications and Lambda for about 25,000 assets per day, and CloudWatch was used to troubleshoot production.',
  'He collaborated on two React Native applications at On3.',
  'At Eduphoria from September 2015 to June 2020, he built full-stack features with React, C#, .NET Core, Web API, MySQL, Aurora, and DynamoDB.',
  'At the City of Houston from July 2013 to August 2015, he modernized ASP.NET Web Forms to ASP.NET MVC, used Entity Framework, SQL Server, Oracle, and wrote NUnit and WatiN tests.',
] as const

export type PublicFact = (typeof publicFacts)[number]
