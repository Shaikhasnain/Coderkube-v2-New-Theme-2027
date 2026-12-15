export type BlogTopicKey = "all" | "engineering" | "architecture" | "uiux";

export interface BlogArticle {
  id: string;
  number: string;
  topic: Exclude<BlogTopicKey, "all">;
  topicLabel: string;
  readTime: string;
  title: string;
  excerpt: string;
  takeaways: string[];
  href: string;
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: "offshore-js-development",
    number: "01",
    topic: "engineering",
    topicLabel: "Engineering",
    readTime: "6 min read",
    title: "Why US SMBs Choose Offshore JS Development",
    excerpt:
      "Running a tech business in 2026 depends on how fast you can build and scale without over-extending local hiring budgets—especially across React, Node.js, and Next.js teams.",
    takeaways: [
      "Dedicated React, Next.js & Node.js pods cut time-to-MVP cleanly",
      "Time-zone overlap workflows keep daily standups and QA predictable",
      "Lower fixed overhead lets founders invest directly in product iteration",
    ],
    href: "/blogs/offshore-js-development",
  },
  {
    id: "prototyping-design-systems",
    number: "02",
    topic: "uiux",
    topicLabel: "UI/UX Design",
    readTime: "5 min read",
    title: "Prototyping Faster with Modern Design Systems",
    excerpt:
      "When product designers spend 60% of a sprint redrawing basic inputs and buttons, velocity stalls. Tokenized Figma systems bridge validated ideas and working software fast.",
    takeaways: [
      "Centralize typography, spacing, and color tokens before screen assembly",
      "Pair reusable Figma variants 1:1 with Tailwind UI primitives",
      "Validate real user flows early instead of polishing isolated mockups",
    ],
    href: "/blogs/prototyping-design-systems",
  },
  {
    id: "secure-saas-auth-roles",
    number: "03",
    topic: "architecture",
    topicLabel: "Architecture",
    readTime: "7 min read",
    title: "How to Build Secure SaaS Applications (Auth & Roles)",
    excerpt:
      "SaaS platforms manage payments, tenant documents, and customer analytics every day—making granular RBAC, tenant isolation, and session hygiene essential from day one.",
    takeaways: [
      "Enforce tenant-scoped authorization at every API & database query boundary",
      "Design explicit role-permission matrices instead of ad-hoc user flags",
      "Audit token lifecycles, rate limits, and third-party webhook signatures",
    ],
    href: "/blogs/secure-saas-auth-roles",
  },
  {
    id: "australian-startups-stack-2026",
    number: "04",
    topic: "engineering",
    topicLabel: "Engineering",
    readTime: "6 min read",
    title: "Best Tech Stack for Australian Startups in 2026",
    excerpt:
      "Choosing the right stack directly shapes hiring velocity, Core Web Vitals, and cloud cost efficiency across fintech, healthtech, and SaaS ventures.",
    takeaways: [
      "Pair Next.js TypeScript frontends with resilient Laravel or Node APIs",
      "Use Flutter or React Native when shipping iOS & Android simultaneously",
      "Automate CI/CD checks early so small engineering teams ship confidently",
    ],
    href: "/blogs/australian-startups-stack-2026",
  },
  {
    id: "software-development-bottlenecks",
    number: "05",
    topic: "engineering",
    topicLabel: "Engineering",
    readTime: "5 min read",
    title: "Common Software Development Bottlenecks and Fixes",
    excerpt:
      "Most release delays rarely stem from coding ability—they happen when fuzzy specs, fragmented API contracts, and late QA create rework across teams.",
    takeaways: [
      "Lock API contracts and acceptance criteria before sprint execution",
      "Embed QA engineers alongside developers instead of testing only pre-launch",
      "Eliminate manual deployments with automated staging environments",
    ],
    href: "/blogs/software-development-bottlenecks",
  },
  {
    id: "ecommerce-high-traffic-architecture",
    number: "06",
    topic: "architecture",
    topicLabel: "Architecture",
    readTime: "6 min read",
    title: "Ecommerce Architecture for High-Traffic Stores",
    excerpt:
      "Large catalogs, peak promotional traffic, and real-time checkout flows demand smart caching, edge delivery, and lean storefront bundles.",
    takeaways: [
      "Keep checkout critical paths decoupled from heavy third-party tracking scripts",
      "Optimize catalog queries, image responsive formats, and edge cache rules",
      "Run load validation ahead of seasonal campaigns and flash sales",
    ],
    href: "/blogs/ecommerce-high-traffic-architecture",
  },
  {
    id: "saas-multi-tenant-scale",
    number: "07",
    topic: "architecture",
    topicLabel: "Architecture",
    readTime: "8 min read",
    title: "SaaS Architecture Guide 2026: Multi-Tenant Scale",
    excerpt:
      "Modern software teams ship continuously to cloud tenants—requiring balanced database isolation, observability, and predictable horizontal scaling.",
    takeaways: [
      "Choose shared-schema vs isolated-DB tenancy based on compliance tiers",
      "Instrument tenant-level latency and background queue health cleanly",
      "Design zero-downtime schema migrations for active enterprise customers",
    ],
    href: "/blogs/saas-multi-tenant-scale",
  },
  {
    id: "third-party-api-integration",
    number: "08",
    topic: "engineering",
    topicLabel: "Engineering",
    readTime: "5 min read",
    title: "Best Options for Third-Party API Integrating Safely",
    excerpt:
      "Payments, analytics, and messaging power modern apps—making retries, idempotency keys, and graceful fallbacks vital when external APIs degrade.",
    takeaways: [
      "Wrap third-party SDKs behind clean internal adapter interfaces",
      "Use idempotency keys and webhook queues for payment and CRM sync",
      "Implement strict timeouts and circuit breakers to protect core flows",
    ],
    href: "/blogs/third-party-api-integration",
  },
  {
    id: "ux-mistakes-startup-conversions",
    number: "09",
    topic: "uiux",
    topicLabel: "UI/UX Design",
    readTime: "5 min read",
    title: "Common UX Mistakes That Kill Startup Conversions",
    excerpt:
      "Strong engineering and traffic won’t convert if visitors hit confusing hierarchy, buried value propositions, or overwhelming onboarding forms.",
    takeaways: [
      "Lead with clear user outcomes and scannable hierarchy above the fold",
      "Reduce multi-step form friction and show progressive progress cues",
      "Ensure mobile touch targets, readable contrast, and fast interaction feedback",
    ],
    href: "/blogs/ux-mistakes-startup-conversions",
  },
];
