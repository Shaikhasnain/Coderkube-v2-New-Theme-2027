import type { LucideIconName } from "@/types/site";

export type HireCategoryKey = "all" | "web" | "mobile" | "commerce" | "growth";

export interface HireTrackItem {
  id: string;
  number: string;
  category: Exclude<HireCategoryKey, "all">;
  icon: LucideIconName;
  role: string;
  experience: string;
  contactService: string;
  summary: string;
  skills: string[];
  deliverables: string[];
}

export interface EngagementModel {
  number: string;
  title: string;
  cadence: string;
  summary: string;
  highlights: string[];
}

export const HIRE_FILTERS: Array<{ key: HireCategoryKey; label: string }> = [
  { key: "all", label: "All Roles (7)" },
  { key: "web", label: "Web & Backend" },
  { key: "commerce", label: "CMS & E-Commerce" },
  { key: "mobile", label: "Mobile & UI/UX" },
  { key: "growth", label: "QA & SEO" },
];

export const HIRE_TRACKS: HireTrackItem[] = [
  {
    id: "wordpress-developers",
    number: "01",
    category: "commerce",
    icon: "globe",
    role: "Dedicated WordPress & WooCommerce Engineers",
    experience: "3–8+ yrs · Adajan HQ / Remote",
    contactService: "Web Development",
    summary:
      "Senior WordPress specialists for bespoke Gutenberg/ACF themes, high-speed WooCommerce stores, multisite architectures, and plugin development.",
    skills: ["Custom Themes", "WooCommerce", "ACF Pro", "REST API", "Core Web Vitals"],
    deliverables: [
      "Clean, bloat-free custom themes built without heavy page-builder lock-in",
      "Security hardening, caching tuning, and zero-downtime migrations",
    ],
  },
  {
    id: "laravel-php-developers",
    number: "02",
    category: "web",
    icon: "code-2",
    role: "Dedicated Laravel, PHP & API Engineers",
    experience: "4–9+ yrs · Adajan HQ / Remote",
    contactService: "Laravel / PHP / React",
    summary:
      "Full-stack backend engineers building multi-tenant SaaS backends, CRM/ERP portals, role-based permissions, and third-party payment or webhook APIs.",
    skills: ["Laravel", "PHP 8", "MySQL", "REST / GraphQL", "Queue Workers"],
    deliverables: [
      "Modular database schemas, automated tests, and clean API documentation",
      "Legacy PHP / CodeIgniter modernization and database optimization",
    ],
  },
  {
    id: "react-next-node-developers",
    number: "03",
    category: "web",
    icon: "layers",
    role: "Dedicated React, Next.js & Node.js Developers",
    experience: "3–8+ yrs · Adajan HQ / Remote",
    contactService: "Laravel / PHP / React",
    summary:
      "Modern JavaScript & TypeScript engineers crafting interactive SSR web apps, dashboards, headless frontends, and resilient Node.js microservices.",
    skills: ["React.js", "Next.js", "TypeScript", "Node.js", "Tailwind CSS"],
    deliverables: [
      "Component libraries synced cleanly with Figma design tokens",
      "High Lighthouse performance with strict TypeScript architecture",
    ],
  },
  {
    id: "shopify-webflow-developers",
    number: "04",
    category: "commerce",
    icon: "shopping-bag",
    role: "Dedicated Shopify & Webflow Specialists",
    experience: "3–7+ yrs · Adajan HQ / Remote",
    contactService: "Shopify / E-Commerce",
    summary:
      "Conversion-focused storefront engineers experienced in Shopify Plus Liquid customizations, custom apps, headless storefronts, and Webflow GSAP builds.",
    skills: ["Shopify Plus", "Liquid", "Storefront API", "Webflow", "Checkout UX"],
    deliverables: [
      "Subscription flows, custom bundles, and ERP inventory sync",
      "Pixel-accurate marketing sites with clean CMS collections",
    ],
  },
  {
    id: "mobile-flutter-developers",
    number: "05",
    category: "mobile",
    icon: "smartphone",
    role: "Dedicated Mobile & UI/UX Product Makers",
    experience: "3–8+ yrs · Adajan HQ / Remote",
    contactService: "Mobile Apps",
    summary:
      "Cross-platform Flutter, React Native, native iOS/Android developers paired with Figma UI/UX specialists for end-to-end mobile delivery.",
    skills: ["Flutter", "React Native", "Swift / Kotlin", "Figma Systems", "Store Releases"],
    deliverables: [
      "Offline-first syncing, push notifications, and biometric auth",
      "App Store & Google Play release management with crash analytics",
    ],
  },
  {
    id: "qa-automation-engineers",
    number: "06",
    category: "growth",
    icon: "shield-check",
    role: "Dedicated QA & Test Automation Engineers",
    experience: "2–7+ yrs · Adajan HQ / Remote",
    contactService: "Web Development",
    summary:
      "Detail-driven QA specialists running cross-browser regression suites, mobile device matrix testing, API checks, and pre-release security audits.",
    skills: ["Manual QA", "Playwright / Cypress", "API Testing", "Cross-Browser", "CWV Audits"],
    deliverables: [
      "Structured test plans before every sprint demo and production deploy",
      "Reproducible bug reports with HAR traces, screenshots, and fixes verified",
    ],
  },
  {
    id: "seo-growth-specialists",
    number: "07",
    category: "growth",
    icon: "trending-up",
    role: "Dedicated Technical SEO & Growth Strategists",
    experience: "3–8+ yrs · Adajan HQ / Remote",
    contactService: "SEO & Digital Marketing",
    summary:
      "Growth practitioners focused on schema architecture, crawl health, Google Ads PPC funnels, and transparent monthly conversion reporting.",
    skills: ["Technical SEO", "PPC / Google Ads", "Analytics", "CRO Audits", "Content Strategy"],
    deliverables: [
      "Site speed & crawlability audits tied directly to engineering backlogs",
      "Transparent lead attribution and ROI reporting dashboards",
    ],
  },
];

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    number: "01",
    title: "Full-Time Dedicated",
    cadence: "160 hrs / month · Overlap hours",
    summary:
      "One or more senior engineers embedded straight into your Slack, Linear, Jira, and GitHub workflows.",
    highlights: [
      "Direct daily standups & overlap across AU, UK, US & EU time zones",
      "Full source-code ownership & zero long-term lock-in contracts",
      "Fast 5-day onboarding with pre-vetted in-house talent",
    ],
  },
  {
    number: "02",
    title: "Part-Time Sprint",
    cadence: "80 hrs / month · Ongoing roadmap",
    summary:
      "Consistent engineering capacity for growing products, feature backlogs, store optimization, and retainers.",
    highlights: [
      "Predictable weekly sprint velocity & staging releases",
      "Backed by senior code reviews & QA verification",
      "Scale up to full-time anytime when roadmap accelerates",
    ],
  },
  {
    number: "03",
    title: "Cross-Functional Pod",
    cadence: "PM + UI/UX + Full-Stack + QA",
    summary:
      "A complete self-managed delivery squad led by an experienced Project Coordinator for turnkey launches.",
    highlights: [
      "Single point of accountability from Figma prototype to deployment",
      "Integrated design, engineering, QA, and post-launch SLA care",
      "Proven model across 500+ shipped international builds",
    ],
  },
];
