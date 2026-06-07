// ─── Portfolio Data ───────────────────────────────────────────────────────────
// Edit this file to update all resume content on the site.

export const personal = {
  name: 'Raiyan Razi',
  title: 'Senior Software Engineer',
  tagline: 'Fullstack Engineer specializing in distributed systems & high-performance frontends',
  intro:
    'I build resilient, high-throughput systems and pixel-perfect UIs - from transactional outbox pipelines processing thousands of tenants to well architected React Apps.',
  email: 'raiyanrazi3357@gmail.com',
  phone: '+91 8754349192',
  linkedin: 'https://linkedin.com/in/raiyanrazi',
  leetcode: 'https://leetcode.com/raiyanrazi',
  leetcodeStats: '600+ problems solved',
  resumeUrl: '/Raiyan_Razi_Resume.pdf',
  location: 'Bangalore, India',
} as const

// ─── Experience ───────────────────────────────────────────────────────────────

export interface ExperienceItem {
  company: string
  role: string
  period: string
  location: string
  type: 'Full-time'
  highlights: string[]
  stack: string[]
}

export const experience: ExperienceItem[] = [
  {
    company: 'Regie AI',
    role: 'SDE II',
    period: 'Aug 2025 – Present',
    location: 'Bangalore',
    type: 'Full-time',
    highlights: [
      'Architected a distributed task scheduling system using AWS EventBridge, SQS, and Lambda — enabling reliable, multi-tenant background job orchestration at scale.',
      'Built a WYSIWYG template editor in React with rich inline editing, live preview, and custom variable interpolation.',
      'Re-designed the review-task pipeline correctness-first: implemented a transactional outbox pattern with Mongo change-stream relay on ECS Fargate → SQS → Lambda with DLQ and idempotency deduplication, serving thousands of tenants.',
      'Shipped a React rep-review queue with optimistic UI and server-side conflict detection, backed by a Redis-cached NestJS API.',
      'Delivered full-stack Prospect Intent Scoring pipeline — ingestion, scoring model wiring, and dashboard UI.',
    ],
    stack: ['React', 'NestJS', 'TypeScript', 'AWS Lambda', 'SQS', 'EventBridge', 'ECS Fargate', 'MongoDB', 'Redis'],
  },
  {
    company: 'Intract',
    role: 'SDE III',
    period: 'Aug 2024 – Jul 2025',
    location: 'Gurgaon',
    type: 'Full-time',
    highlights: [
      'Led "Intract Rewind" — a Web3 year-end recap product shipped in 10 days that reached 600K users and generated $500K in revenue.',
      'Owned the public Homepage end-to-end: reduced LCP by 50% and FCP by 75% through code-splitting, image optimization, and critical-path CSS inlining.',
      'Raised Lighthouse scores from 30–60 range to consistently 80+, earning a formal founder recognition.',
    ],
    stack: ['React', 'Next.js', 'TypeScript', 'Web3', 'Tailwind CSS', 'Vercel'],
  },
  {
    company: 'Richpanel',
    role: 'Senior Fullstack Engineer · Founding Team',
    period: 'Sep 2020 – Aug 2024',
    location: 'Bangalore',
    type: 'Full-time',
    highlights: [
      'Built an AI-powered Smart Editor (QuillJS) with inline suggestions and auto-complete — adopted by 65–70% of active users.',
      'Architected a scalable Helpdesk Data Importer using SQS + Lambda + micro-frontend React, making migrations 3× faster and powering 10 000+ customer data migrations.',
      'Slashed VueJS app memory from 1.5 GB to < 500 MB by replacing fixed lists with virtual scrolling and eliminating event-listener leaks.',
      'Awarded 50K ESOPs for outsized impact as a founding engineer.',
    ],
    stack: ['React', 'Vue.js', 'Node.js', 'QuillJS', 'AWS Lambda', 'SQS', 'TypeScript', 'GraphQL'],
  },
]

// ─── Skills ───────────────────────────────────────────────────────────────────

export interface SkillCategory {
  label: string
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    label: 'Languages & Tooling',
    skills: ['TypeScript', 'JavaScript (ES6+)', 'Python', 'HTML/CSS/SCSS', 'Tailwind CSS', 'Babel', 'ESLint'],
  },
  {
    label: 'Frameworks',
    skills: ['React', 'Next.js', 'NestJS', 'Node.js', 'Express'],
  },
  {
    label: 'Data Fetching',
    skills: ['GraphQL', 'REST', 'tRPC', 'TanStack Query', 'WebSockets'],
  },
  {
    label: 'Build Tooling',
    skills: ['Vite', 'Webpack', 'ESBuild', 'Rollup', 'Parcel', 'npm / Yarn / pnpm'],
  },
  {
    label: 'Backend & Cloud',
    skills: ['AWS Lambda', 'AWS SQS', 'AWS RDS', 'AWS EventBridge', 'ECS Fargate', 'MongoDB', 'Redis', 'PostgreSQL'],
  },
]

// ─── System Design Highlights ─────────────────────────────────────────────────

export interface SystemDesignCase {
  id: string
  title: string
  company: string
  problem: string
  approach: string
  outcome: string
  tech: string[]
  nodes: { id: string; label: string; type: 'trigger' | 'queue' | 'compute' | 'store' | 'ui' }[]
  edges: { from: string; to: string; label?: string }[]
}

export const systemDesignCases: SystemDesignCase[] = [
  {
    id: 'task-scheduler',
    title: 'Distributed Task Scheduler',
    company: 'Regie AI',
    problem:
      'Multi-tenant background jobs needed reliable scheduling with per-tenant isolation — cron-based approaches were brittle and had no retry semantics.',
    approach:
      'Used EventBridge Scheduler as the trigger layer (one rule per tenant/task), fanning out to SQS queues with visibility-timeout-based retries, consumed by Lambda workers that emit status events back to MongoDB.',
    outcome: 'Zero missed jobs at scale; retry/DLQ catches transient failures; per-tenant rate limiting via SQS.',
    tech: ['AWS EventBridge', 'SQS', 'Lambda', 'MongoDB', 'NestJS'],
    nodes: [
      { id: 'eb', label: 'EventBridge\nScheduler', type: 'trigger' },
      { id: 'sqs', label: 'SQS Queue\n(per tenant)', type: 'queue' },
      { id: 'dlq', label: 'DLQ', type: 'queue' },
      { id: 'lambda', label: 'Lambda\nWorker', type: 'compute' },
      { id: 'mongo', label: 'MongoDB\n(status)', type: 'store' },
    ],
    edges: [
      { from: 'eb', to: 'sqs', label: 'schedule' },
      { from: 'sqs', to: 'lambda', label: 'consume' },
      { from: 'sqs', to: 'dlq', label: 'failed' },
      { from: 'lambda', to: 'mongo', label: 'write' },
    ],
  },
  {
    id: 'outbox-pipeline',
    title: 'Transactional Outbox Review Pipeline',
    company: 'Regie AI',
    problem:
      'Review tasks were created and dispatched in two separate DB writes — any crash between them silently dropped work for thousands of tenants.',
    approach:
      'Implemented the transactional outbox pattern: tasks are written atomically to MongoDB outbox collection. A change-stream relay running on ECS Fargate tails the collection and publishes to SQS. Lambda consumers process with idempotency keys so duplicate deliveries are safe.',
    outcome: 'Eliminated silent data loss; end-to-end at-least-once with dedup; easy replay via DLQ re-drive.',
    tech: ['MongoDB Change Streams', 'ECS Fargate', 'SQS', 'Lambda', 'Redis (dedup)'],
    nodes: [
      { id: 'api', label: 'NestJS API', type: 'ui' },
      { id: 'outbox', label: 'Outbox\nCollection', type: 'store' },
      { id: 'relay', label: 'Change-stream\nRelay (Fargate)', type: 'compute' },
      { id: 'sqs2', label: 'SQS', type: 'queue' },
      { id: 'lambda2', label: 'Lambda\n(idempotent)', type: 'compute' },
      { id: 'redis', label: 'Redis\n(dedup keys)', type: 'store' },
    ],
    edges: [
      { from: 'api', to: 'outbox', label: 'atomic write' },
      { from: 'outbox', to: 'relay', label: 'change stream' },
      { from: 'relay', to: 'sqs2', label: 'publish' },
      { from: 'sqs2', to: 'lambda2', label: 'consume' },
      { from: 'lambda2', to: 'redis', label: 'check dedup' },
    ],
  },
  {
    id: 'intent-scoring',
    title: 'Prospect Intent Scoring Pipeline',
    company: 'Regie AI',
    problem:
      'Sales reps had no real-time signal on which prospects were actively researching — intent data was batched nightly and stale by the time reps saw it.',
    approach:
      'Built an event ingestion layer (webhook + API) that streams intent signals into a NestJS scoring service. Scores are persisted to Postgres and pushed to a Redis cache. The React dashboard polls the cache via a TanStack Query subscription, surfacing ranked prospects with score delta badges.',
    outcome: 'Real-time intent visibility; reps act on warm leads within minutes of a signal, not 24 hours.',
    tech: ['NestJS', 'PostgreSQL', 'Redis', 'React', 'TanStack Query', 'WebSockets'],
    nodes: [
      { id: 'webhook', label: 'Webhook\nIngestion', type: 'trigger' },
      { id: 'scorer', label: 'Scoring\nService (NestJS)', type: 'compute' },
      { id: 'pg', label: 'PostgreSQL', type: 'store' },
      { id: 'cache', label: 'Redis Cache', type: 'store' },
      { id: 'dashboard', label: 'React\nDashboard', type: 'ui' },
    ],
    edges: [
      { from: 'webhook', to: 'scorer', label: 'signal' },
      { from: 'scorer', to: 'pg', label: 'persist' },
      { from: 'scorer', to: 'cache', label: 'cache score' },
      { from: 'cache', to: 'dashboard', label: 'poll / WS' },
    ],
  },
]

// ─── Achievements ─────────────────────────────────────────────────────────────

export interface Achievement {
  title: string
  description: string
  icon: 'trophy' | 'star' | 'zap' | 'award'
}

export const achievements: Achievement[] = [
  {
    title: '50K ESOPs',
    description: 'Awarded equity options at Richpanel for outsized impact as a founding engineer.',
    icon: 'award',
  },
  {
    title: 'Intract Rewind — 600K Users',
    description: 'Led a Web3 year-end product from zero to 600K users and $500K revenue in 10 days.',
    icon: 'zap',
  },
  {
    title: 'Lighthouse 30 → 80+',
    description: 'Halved LCP, reduced FCP by 75%, and earned founder recognition at Intract.',
    icon: 'star',
  },
  {
    title: 'ACM @ VIT Hackathon Winner',
    description: 'First place at the ACM VIT Vellore hackathon during undergraduate studies.',
    icon: 'trophy',
  },
]

// ─── Education ────────────────────────────────────────────────────────────────

export const education = {
  degree: 'B.Tech',
  institution: 'Vellore Institute of Technology',
  period: '2016 – 2020',
  cgpa: '8.7',
  location: 'Vellore, Tamil Nadu',
} as const

// ─── Distributed Systems Deep-Dives ───────────────────────────────────────────
// Interactive whiteboards I build to reason through distributed-systems internals.

export interface DiagramPreview {
  title: string
  /** Path to the preview image (served from /public). Swap for a hosted URL anytime. */
  image: string
  /** External link opened in a new tab (the interactive Excalidraw board). */
  href: string
  caption?: string
}

export const deepDives: DiagramPreview[] = [
  {
    title: 'Anatomy of Apache Kafka',
    image: '/anatomy_of_apache_kafka_preview.png',
    href: 'https://link.excalidraw.com/l/9AAZcGghLwq/AY6h7aXLzA0',
    caption:
      'Event-streaming from first principles — producers, topics & partitions, consumer groups, ordering guarantees, high throughput, durability and resilience.',
  },
  {
    title: 'Review Tasks — SaaS Architecture',
    image: '/review_task_saas_excalidraw_preview.png',
    href: 'https://link.excalidraw.com/l/9AAZcGghLwq/81osdTdLIGm',
    caption:
      'End-to-end system map: Salesforce ingestion → review gate → disposition → write-back, with a transactional outbox relay, idempotent consumers and conflict handling.',
  },
]
