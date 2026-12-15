import type { ServiceOfferingDetail, ServiceDetailSupplement } from "@/types/services";
import { SERVICE_OFFERINGS } from "@/data/services";

export const SERVICE_SUPPLEMENTS: Record<string, ServiceDetailSupplement> = {
  "web-development": {
    idealFor: [
      "Growing startups building custom SaaS portals and multi-role customer platforms",
      "E-commerce brands scaling Shopify or WooCommerce conversion and load speed",
      "Enterprises modernizing slow legacy websites into modular Next.js, Laravel, or Node.js architectures",
    ],
    process: [
      {
        title: "Architecture & Data Model",
        detail:
          "Define CMS structure, REST/GraphQL contracts, authentication flows, and Core Web Vitals performance budgets.",
      },
      {
        title: "Modular Full-Stack Sprints",
        detail:
          "Ship component libraries, WordPress/Shopify themes, or React/Laravel backends in transparent 1–2 week sprints.",
      },
      {
        title: "Cross-Browser & Load QA",
        detail:
          "Validate API throughput, checkout edge cases, WCAG contrast, and Lighthouse mobile metrics before cutover.",
      },
      {
        title: "Production Launch & Care",
        detail:
          "Zero-downtime DNS/cloud deployment paired with security patching, backups, and iterative roadmap support.",
      },
    ],
    faqs: [
      {
        question: "Do you build custom WordPress & Shopify themes from scratch?",
        answer:
          "Yes — we engineer clean, lightweight custom themes and headless storefronts rather than bloating sites with heavy third-party builders.",
      },
      {
        question: "Can CoderKube integrate payment gateways, ERPs, or CRMs?",
        answer:
          "Yes. We regularly wire Stripe, HubSpot, Salesforce, Xero, inventory webhooks, and custom internal APIs cleanly.",
      },
      {
        question: "Will our team receive full source code ownership?",
        answer:
          "100%. Every repository, CI workflow, design token, and deployment script transfers directly under your GitHub/cloud organization.",
      },
    ],
  },
  "web-designing": {
    idealFor: [
      "Product teams needing high-converting SaaS dashboards, onboarding flows, and marketing sites",
      "Founders turning rough concepts into clickable Figma prototypes ready for investor demos",
      "Established brands auditing outdated UIs that hurt engagement and mobile conversions",
    ],
    process: [
      {
        title: "UX Audit & Wireflows",
        detail:
          "Map user journeys, flatten onboarding friction, and lock clear information hierarchy across key viewports.",
      },
      {
        title: "Design System Foundations",
        detail:
          "Establish tokenized color, type scale, spacing, and reusable Figma component variants.",
      },
      {
        title: "High-Fidelity Screens & States",
        detail:
          "Design responsive desktop/mobile views, empty states, error states, and micro-interaction specs.",
      },
      {
        title: "Developer Handoff & Review",
        detail:
          "Clean annotation, SVG assets, and side-by-side implementation QA alongside front-end engineers.",
      },
    ],
    faqs: [
      {
        question: "Do you hand over organized Figma files with auto-layout?",
        answer:
          "Yes — every deliverable uses clean naming, shared typography/color styles, auto-layout frames, and responsive variants.",
      },
      {
        question: "Can you redesign an existing product without halting releases?",
        answer:
          "Absolutely. We prioritize high-impact user flows first so visual upgrades roll out incrementally without blocking live operations.",
      },
      {
        question: "Do your designers collaborate directly with engineers?",
        answer:
          "Yes, UI/UX leads sit in the same sprint pods as our frontend and mobile developers to eliminate handoff gaps.",
      },
    ],
  },
  "mobile-apps": {
    idealFor: [
      "Startups launching cross-platform iOS & Android apps rapidly using Flutter or React Native",
      "Mobility, fintech, and healthcare products needing GPS telemetry, wallets, or offline sync",
      "Web platforms adding dedicated native mobile companions for daily user retention",
    ],
    process: [
      {
        title: "Mobile Journey Architecture",
        detail:
          "Scope native device APIs, push notification flows, offline caching rules, and App Store compliance early.",
      },
      {
        title: "Iterative Build & TestFlight",
        detail:
          "Deliver installable TestFlight & Firebase App Distribution builds every sprint for hands-on device feedback.",
      },
      {
        title: "Device Lab Performance QA",
        detail:
          "Verify cold-start speed, gesture responsiveness, low-network resilience, and crash-free stability across real phones.",
      },
      {
        title: "App Store Release & Care",
        detail:
          "Manage Play Store & Apple review submissions, store metadata assets, and OS version upgrades long-term.",
      },
    ],
    faqs: [
      {
        question: "Should we choose Flutter, React Native, or native Swift/Kotlin?",
        answer:
          "We recommend cross-platform Flutter or React Native for shared product speed, and pure native when heavy low-level hardware features dictate.",
      },
      {
        question: "Do you build the backend APIs alongside the mobile app?",
        answer:
          "Yes — our Node.js and Laravel teams design secure JWT/OAuth endpoints, real-time sockets, and admin dashboards in lockstep.",
      },
      {
        question: "Do you handle Apple App Store and Google Play submissions?",
        answer:
          "Yes, including provisioning profiles, review checklist verification, and post-launch crash telemetry monitoring.",
      },
    ],
  },
  "digital-marketing": {
    idealFor: [
      "SaaS and B2B service brands seeking sustainable organic search rankings over rising ad costs",
      "D2C Shopify and WooCommerce stores scaling ROAS through landing page & feed optimization",
      "Newly launched platforms needing clean GA4 analytics, Schema markup, and Core Web Vitals tuning",
    ],
    process: [
      {
        title: "Technical & Funnel Audit",
        detail:
          "Analyze crawl health, search intent gaps, competitor backlinks, and conversion drop-off points.",
      },
      {
        title: "On-Page & Speed Fixes",
        detail:
          "Fix schema markup, semantic headings, LCP bottlenecks, and mobile UX alongside our dev team.",
      },
      {
        title: "Campaign & Content Execution",
        detail:
          "Deploy targeted search campaigns, high-intent landing pages, and authority link outreach.",
      },
      {
        title: "Monthly ROI Reporting",
        detail:
          "Transparent GA4 & Search Console dashboards tying organic and paid channels directly to pipeline leads.",
      },
    ],
    faqs: [
      {
        question: "What makes technical SEO with an engineering agency different?",
        answer:
          "Our marketers work directly with developers to ship real code fixes — structured data, canonicals, and Core Web Vitals — rather than static spreadsheets.",
      },
      {
        question: "When do organic SEO improvements typically compound?",
        answer:
          "Technical crawl fixes and PPC traffic lift results within weeks, while non-branded organic authority typically compounds over 3–6 months.",
      },
      {
        question: "Do we keep full ownership of ad accounts and GA4 data?",
        answer:
          "Always. All Google Ads, Search Console, Tag Manager, and GA4 properties stay registered under your company account.",
      },
    ],
  },
  "business-department": {
    idealFor: [
      "Founders validating technical feasibility and MVP scope prior to writing production code",
      "Digital agencies needing sharp pre-sales estimation, wireflows, and RFP technical breakdowns",
      "Teams replacing scattered tools with a coherent digital transformation roadmap",
    ],
    process: [
      {
        title: "Stakeholder Discovery",
        detail:
          "Capture commercial KPIs, operational bottlenecks, user personas, and budget/launch guardrails.",
      },
      {
        title: "Competitor & Funnel Analysis",
        detail:
          "Benchmark market positioning and identify high-leverage conversion and automation wins.",
      },
      {
        title: "PRD & Wireflow Blueprint",
        detail:
          "Document functional specs, role matrices, third-party integrations, and phased delivery milestones.",
      },
      {
        title: "Fixed or Dedicated Scoping",
        detail:
          "Translate approved blueprints directly into transparent milestone estimates or dedicated sprint pods.",
      },
    ],
    faqs: [
      {
        question: "Can we engage CoderKube just for a discovery & architecture phase?",
        answer:
          "Yes — many clients start with a 1–2 week Product Strategy sprint resulting in a portable specification and milestone plan.",
      },
      {
        question: "How fast can you prepare a technical estimate from an initial brief?",
        answer:
          "Most structured briefs receive a scoped architecture breakdown and timeline range within 24–48 business hours.",
      },
      {
        question: "Do you sign mutual NDAs before reviewing internal concepts?",
        answer:
          "Yes, mutual confidentiality and IP protection agreements are standard before deeper discovery sessions.",
      },
    ],
  },
  "project-management": {
    idealFor: [
      "International startups across US, UK, EU, and Australia needing predictable async/overlap execution",
      "Multi-stream builds coordinating web, mobile, design, and backend teams simultaneously",
      "Product owners who want milestone clarity without micromanaging daily engineering tickets",
    ],
    process: [
      {
        title: "Roadmap & Sprint Calibration",
        detail:
          "Break product milestones into prioritized backlog epics with explicit acceptance criteria.",
      },
      {
        title: "Bi-Weekly Demos & Checkpoints",
        detail:
          "Review real working builds on staging every 1–2 weeks instead of waiting months for surprises.",
      },
      {
        title: "Dependency & Risk Tracking",
        detail:
          "Spot third-party API delays, scope creep, and resource constraints before they hit launch dates.",
      },
      {
        title: "Release Coordination & Handover",
        detail:
          "Orchestrate QA sign-off, production rollouts, documentation, and smooth stakeholder onboarding.",
      },
    ],
    faqs: [
      {
        question: "What tools do your project managers work inside?",
        answer:
          "Linear, Jira, ClickUp, Notion, Slack, and GitHub — adapting seamlessly to your existing team stack.",
      },
      {
        question: "Will we have a single point of contact?",
        answer:
          "Yes — every build is led by a dedicated Project Lead aligned with your preferred timezone overlap window.",
      },
      {
        question: "How do you handle evolving scope mid-project?",
        answer:
          "New requests are sized transparently against active sprint capacity so trade-offs on timeline or backlog priority stay clear.",
      },
    ],
  },
  "quality-assurance": {
    idealFor: [
      "Growing platforms eliminating recurring regression bugs after every weekly deployment",
      "Fintech, e-commerce, and SaaS launches needing pre-release security, load & mobile checks",
      "Engineering teams offloading cross-browser/device manual and automated test coverage",
    ],
    process: [
      {
        title: "Test Plan & Edge Matrix",
        detail:
          "Map critical revenue journeys, role permissions, payment flows, and target OS/browser matrix.",
      },
      {
        title: "Manual + Exploratory Passes",
        detail:
          "Stress-test real UI interactions, accessibility contrast, responsive layout, and API payloads.",
      },
      {
        title: "Regression & Performance Gate",
        detail:
          "Run automated smoke flows, Lighthouse/CWV profiling, and OWASP security hygiene verification.",
      },
      {
        title: "Defect Triage & Sign-Off",
        detail:
          "Deliver reproducible video logs, step-by-step tickets, and verified pre-release readiness reports.",
      },
    ],
    faqs: [
      {
        question: "Do you test on physical iOS and Android hardware?",
        answer:
          "Yes — critical gestures, camera/GPS flows, and notch/safe-area layouts are verified across physical devices.",
      },
      {
        question: "Can we hire dedicated QA engineers for an existing app built elsewhere?",
        answer:
          "Yes. Our QA specialists frequently audit third-party codebases and establish repeatable regression suites.",
      },
      {
        question: "Are Core Web Vitals and accessibility checked before ship?",
        answer:
          "Every release gate checks LCP, CLS, INP, keyboard navigation, semantics, and contrast ratios.",
      },
    ],
  },
  "support-maintenance": {
    idealFor: [
      "Businesses with mission-critical WordPress, Shopify, or Laravel sites needing proactive care",
      "Post-launch products requiring reliable SLA response, security patching & uptime alerts",
      "Teams without full-time DevOps wanting automated encrypted backups and speed monitoring",
    ],
    process: [
      {
        title: "Codebase & Server Baseline",
        detail:
          "Audit dependency versions, SSL/DNS hygiene, server logs, error tracking, and backup restore paths.",
      },
      {
        title: "Scheduled Updates on Staging",
        detail:
          "Test CMS core, plugin, framework, and library upgrades on staging before touching production.",
      },
      {
        title: "Continuous Uptime & Alerts",
        detail:
          "24/7 health pings, error spikes monitoring, and rapid hotfix escalation if anomalies surface.",
      },
      {
        title: "Monthly Health & Velocity Hours",
        detail:
          "Pair maintenance hygiene with flexible monthly engineering hours for feature enhancements.",
      },
    ],
    faqs: [
      {
        question: "Do you maintain sites and apps built by other agencies?",
        answer:
          "Yes — after a rapid onboarding audit, we take over maintenance, patching, and incremental improvements cleanly.",
      },
      {
        question: "How do you prevent updates from breaking live checkouts?",
        answer:
          "All dependency and plugin updates run on an isolated staging mirror first with visual & checkout verification.",
      },
      {
        question: "Can unused monthly retainer hours flex toward small UI/feature updates?",
        answer:
          "Yes — many retainer clients blend security upkeep with ongoing conversion tweaks and new landing pages.",
      },
    ],
  },
};

export function getServiceBySlug(slug: string):
  | {
      service: ServiceOfferingDetail;
      supplement: ServiceDetailSupplement;
      nextService: ServiceOfferingDetail;
    }
  | undefined {
  const index = SERVICE_OFFERINGS.findIndex((item) => item.id === slug);
  if (index === -1) return undefined;
  const service = SERVICE_OFFERINGS[index];
  const supplement = SERVICE_SUPPLEMENTS[service.id];
  const nextService = SERVICE_OFFERINGS[(index + 1) % SERVICE_OFFERINGS.length];
  if (!supplement) return undefined;
  return { service, supplement, nextService };
}
