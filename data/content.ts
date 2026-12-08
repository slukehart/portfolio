export interface Profile {
  name: string
  initials: string
  /** Set to a path under /public (e.g. '/images/me.jpg') to swap the initials avatar for a photo. */
  photo: string | null
  title: string
  email: string
  github: string
  linkedin: string
  resumePath: string
}

export interface Job {
  title: string
  company: string
  dates: string
  bullets: string[]
}

export interface Project {
  title: string
  github: string
  description: string
  /** Reserved for future demo embeds (video/iframe). */
  demo: null
}

export interface SkillCategory {
  category: string
  skills: string[]
}

export interface Education {
  school: string
  degree: string
  dates: string
  details: string
  certifications: string[]
}

export const profile: Profile = {
  name: 'Spencer Lukehart',
  initials: 'SL',
  photo: '/images/me.png',
  title: 'senior software engineer',
  email: 'lukehartsc@gmail.com',
  github: 'https://github.com/slukehart',
  linkedin: 'https://www.linkedin.com/in/spencerlukehartprofile/',
  resumePath: '/resume.pdf'
}

export const about: string[] = [
  "Passionate about designing and building client facing applications that solve real world problems.",
  "My degree is in Computing in the Arts, and I still treat software as a creative medium. The best tools feel designed, not just built. If you would like to talk, reach me at lukehartsc@gmail.com."
]

export const jobs: Job[] = [
  {
    title: 'Senior Software Engineer',
    company: 'Lasso',
    dates: 'April 2026–Present',
    bullets: [
      'Designed and shipped a large language model agent that detects production 500 errors in Datadog, reasons about the root cause, and acts across Slack, Jira, and GitHub, replacing manual triage across several tools. The agent fixes errors automatically behind a three-stage evaluation that reproduces the bug with a test, analyzes which other code the fix could affect, and checks the user interface response path, and it escalates to the engineer who owns the area when those checks do not pass. Error rates fell 81% while weekly traffic grew from 3.1 million to 8.8 million requests.',
      'Built a code knowledge graph in FalkorDB that gives AI coding agents a structural understanding of the codebase by indexing about 4,600 files, 1,200 routes, and 300 data models across the inventory API and user interface. The graph links each user interface call to the API route it hits and serves impact analysis to the agents through the Model Context Protocol.',
      'Authored the team’s end-to-end observability roadmap to make production problems easier to trace, connecting database queries, API request flows, and user sessions by a shared request identifier with custom application performance monitoring spans. The roadmap also includes a scheduled autonomous agent fleet that runs every two hours.',
      'Architected and delivered a Vue 3 micro-frontend, built with the single-spa framework, that runs beside the legacy Vue 2 application and also hosts the agentic user interface behind the large language model chat. This lets new features ship on a modern stack while the old application keeps running, since it could not be rewritten all at once. Authored the team’s migration runbook and led team-wide adoption of Claude Code, Cursor, and AI-assisted development workflows.',
      'Partnered with product and operations to turn inventory-audit needs into a reconciliation tool, taking it from proof of concept to production. A MongoDB history log records user actions, so every audit has a full trace.',
      'Eliminated user interface freezes of up to 14 seconds in data-heavy views by implementing windowed virtualization that renders only the visible rows instead of every row at once. Tables of more than 1,000 rows now work without pagination.',
      'Reduced repeated work on every scan by caching feature flag, user, warehouse, and account data in Redis, which removed a per-scan HTTP call to the flag service and thousands of repeated database reads. The flag cache is shared across all Amazon Elastic Container Service tasks and fails open, so flag changes reach the whole fleet within 30 seconds and a Redis outage never breaks a scan. Reverted my first user cache after finding it conflicted with the event bus, then shipped a scoped version.',
      'Replaced BootstrapVue with an AI-native design system as part of the Vue 3 migration, on the path to generative user interfaces. The system uses design tokens compiled with Style Dictionary into a runtime theme, headless reka-ui and Tailwind components, and a machine-readable registry of JSON schemas for more than 40 components that AI agents consume through the Model Context Protocol.'
    ]
  },
  {
    title: 'Software Engineer III',
    company: 'Lasso',
    dates: 'April 2024–April 2026',
    bullets: [
      'Delivered a from-scratch Vue rebuild of a core order-fulfillment tool, turning the product specification into one streamlined workflow for scanning, packing, and tracking orders. The tool now handles about 90,000 operations a week.',
      'Resolved a customer-reported pack-sheet slowdown by tracing it to a full-table refetch on every scan and building an incremental cache and an indexed delta endpoint that refresh only the changed rows. This improved the 95th-percentile scan time from about four seconds to about 1.1 seconds.',
      'Built a compliance-driven warehouse management system in Node.js, Express, Vue, and Amazon Aurora MySQL that supports complex logistics workflows while balancing user configurability with strict regulatory requirements.',
      'Optimized SQL queries in Amazon Aurora MySQL so that real-time tracking and scanning stayed within the service level agreement.',
      'Partnered with principal engineers on large-scale system rebuilds and led technical discovery and end-to-end feature delivery with product stakeholders.'
    ]
  },
  {
    title: 'Software Engineer II',
    company: 'Bear Cognition',
    dates: 'October 2023–April 2024',
    bullets: [
      'Migrated the application from Nuxt 2 to Nuxt 3 and Nitro, moving its backend into server routes on second-generation Cloud Functions with five instances always running, which reduced request latency by avoiding server cold starts.',
      'Shaped onboarding and adoption features from customer feedback relayed through product, so customers could bring their wider organizations onto the app more smoothly.',
      'Established the team’s continuous integration and deployment pipeline in GitHub Actions, with automated lint, type-check, test, and deploy jobs on every pull request, so changes were checked automatically before they shipped.',
      'Architected the move from PostgreSQL to Google Firestore and mentored junior developers through code reviews.'
    ]
  },
  {
    title: 'Software Engineer I',
    company: 'Bear Cognition',
    dates: 'July 2022–October 2023',
    bullets: [
      'Led development of the customer-facing multi-tenant web application at an early-stage startup so that each customer saw only their own data inside one shared application. The server-side-rendered Nuxt app on Google Cloud with Firebase and Cloud Functions passes tenant identifiers through the Tableau API to scope analyst-built dashboards to each customer’s Snowflake data, with user and app data stored in PostgreSQL, so each customer could make business decisions from their own data.',
      'Implemented backend features in Node.js and Google Cloud Functions that power the Nuxt frontend.',
      'Implemented microservices on AWS Lambda to automate internal tasks.'
    ]
  },
  {
    title: 'Developer',
    company: 'Zuora × College of Charleston',
    dates: 'January 2022–April 2022',
    bullets: [
      'Built event-driven REST APIs that keep the company database and Salesforce synchronized asynchronously.'
    ]
  }
]

export const projects: Project[] = [
  {
    title: 'Agentic Content Generation',
    github: 'https://github.com/slukehart/agentic-automated-content-generation',
    description:
      'Built a Go pipeline that turns news into short-form video and uploads it to YouTube and TikTok. It finds stories in GDELT through BigQuery with batched Grok relevance scoring, generates summaries and per-platform metadata, and self-hosts narration and avatar video generation on RunPod serverless graphics processors.',
    demo: null
  },
  {
    title: 'Menu Scanner',
    github: 'https://github.com/slukehart/menu-scanner',
    description:
      'Built a Flutter app that translates scanned menu items and shows a photo and the ingredients for each dish, so diners can see what they are ordering. TypeScript Cloud Functions call Gemini and Imagen, with replay protection, per-user and global cost caps, and receipt-verified in-app purchases.',
    demo: null
  },
  {
    title: 'Claude Review Extension',
    github: 'https://github.com/slukehart/claude-review-extension',
    description:
      'Built a Visual Studio Code extension in TypeScript for reviewing Claude’s file changes at the hunk level, so each change can be approved or rejected line by line inside the editor.',
    demo: null
  }
]

export const skillCategories: SkillCategory[] = [
  {
    category: 'AI & Agents',
    skills: [
      'LLM integration',
      'agentic systems',
      'evaluation frameworks',
      'MCP servers',
      'prompt engineering',
      'Claude Code',
      'Cursor'
    ]
  },
  {
    category: 'Backend',
    skills: ['Node.js', 'TypeScript', 'Express', 'Python', 'RESTful APIs', 'microservices']
  },
  {
    category: 'Frontend',
    skills: ['Vue 3', 'Nuxt 3', 'single-spa micro-frontends', 'Pinia', 'Vite', 'Tailwind']
  },
  {
    category: 'Cloud & Infra',
    skills: [
      'AWS (Lambda, S3, ECS, CloudWatch)',
      'GCP',
      'Docker',
      'GitHub Actions',
      'CircleCI',
      'Datadog'
    ]
  },
  {
    category: 'Data',
    skills: ['PostgreSQL', 'MySQL (Aurora)', 'Redis', 'Firestore', 'Snowflake']
  }
]

export const education: Education = {
  school: 'College of Charleston',
  degree: 'B.A. Computing in the Arts: Digital Media',
  dates: 'May 2022',
  details: 'Minor in German Language Studies · Dean’s List',
  certifications: [
    'Google Cloud Digital Leader, 2022',
    'AWS Certified Cloud Practitioner, 2022'
  ]
}
