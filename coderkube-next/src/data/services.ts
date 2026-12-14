import type { AchievementMetric } from "@/types/site";
import type {
  DeliveryAssurancePillar,
  ServiceHeroDiscipline,
  ServiceOfferingDetail,
} from "@/types/services";

export const SERVICES_HERO_DISCIPLINES: ServiceHeroDiscipline[] = [
  {
    index: "01",
    targetId: "web-development",
    icon: "code-2",
    title: "Web & E-Commerce",
    detail:
      "Full-stack websites, WordPress, Shopify, Webflow, Laravel, Node.js, React & Angular systems.",
  },
  {
    index: "02",
    targetId: "web-designing",
    icon: "pen-tool",
    title: "UI/UX & Brand Design",
    detail:
      "Conversion-focused responsive interfaces, Figma design systems, wireframes & custom dashboards.",
  },
  {
    index: "03",
    targetId: "mobile-apps",
    icon: "smartphone",
    title: "iOS, Android & Flutter",
    detail:
      "Native mobile products, cross-platform Flutter & React Native builds, PWAs & ongoing app care.",
  },
  {
    index: "04",
    targetId: "digital-marketing",
    icon: "trending-up",
    title: "SEO, QA & Strategy",
    detail:
      "Technical SEO, PPC growth, business analysis, automated QA testing & 24/7 managed support.",
  },
];

export const SERVICE_OFFERINGS: ServiceOfferingDetail[] = [
  {
    id: "web-development",
    number: "01",
    title: "Web Development Services",
    eyebrow: "Full-Stack & CMS Engineering",
    category: "engineering",
    icon: "globe",
    briefCategory: "Digital Product",
    tagline:
      "At CoderKube, we understand that having a strong online presence is essential for any business in today’s digital age.",
    summary:
      "We engineer fast, secure websites, custom web platforms, API integrations, and scalable e-commerce storefronts tailored around real business workflows.",
    capabilities: [
      "Custom Website Development",
      "E-commerce Development",
      "CMS Development",
      "API Development & Integration",
      "Front-end Development",
      "Backend Development",
      "Full-Stack Development",
    ],
    technologies: [
      "WordPress",
      "Shopify",
      "Webflow",
      "PHP",
      "Laravel",
      "CodeIgniter",
      "Node.js",
      "React.js",
      "Angular",
    ],
    outcomeStat: "500+",
    outcomeLabel: "Web & store launches",
  },
  {
    id: "web-designing",
    number: "02",
    title: "Web Designing & UI/UX",
    eyebrow: "Product & Visual Design",
    category: "design-mobile",
    icon: "pen-tool",
    briefCategory: "UI/UX Design",
    tagline:
      "CoderKube is a web design studio delivering intuitive user interfaces built for clarity, usability, and conversion.",
    summary:
      "From early wireframes and interactive prototypes to production design systems, dashboards, and brand illustrations—crafted pixel by pixel.",
    capabilities: [
      "UI/UX Design",
      "Responsive (Mobile-Friendly) Design",
      "Wireframing & Prototyping",
      "Landing Page Design",
      "Website Redesign",
      "Branding & Visual Design",
      "Dashboard & Admin Panel Design",
      "Email Templates Design",
      "Iconography & Custom Illustrations",
    ],
    technologies: [
      "HTML5",
      "CSS3",
      "Figma",
      "Adobe XD",
      "InVision",
      "Illustrator",
      "Canva",
    ],
    outcomeStat: "10+",
    outcomeLabel: "Years of design craft",
  },
  {
    id: "mobile-apps",
    number: "03",
    title: "Mobile App Development",
    eyebrow: "iOS, Android & Cross-Platform",
    category: "design-mobile",
    icon: "smartphone",
    briefCategory: "Digital Product",
    tagline:
      "We craft high-performance mobile apps that help businesses connect, engage, and grow in a mobile-first world.",
    summary:
      "End-to-end native iOS & Android engineering, cross-platform Flutter & React Native builds, progressive web apps, and App Store lifecycle support.",
    capabilities: [
      "iOS App Development",
      "Android App Development",
      "Cross-Platform Development",
      "Progressive Web Applications (PWA)",
      "App UI/UX Design",
      "App Maintenance & Support",
    ],
    technologies: [
      "Flutter",
      "React Native",
      "Android",
      "iOS",
      "Swift",
      "Kotlin",
      "Firebase",
    ],
    outcomeStat: "99.5%",
    outcomeLabel: "Crash-free sessions",
  },
  {
    id: "digital-marketing",
    number: "04",
    title: "Digital Marketing & SEO",
    eyebrow: "Visibility, Traffic & Growth",
    category: "growth-ops",
    icon: "trending-up",
    briefCategory: "SEO",
    tagline:
      "We help brands thrive online through smart, creative, and results-oriented digital marketing campaigns.",
    summary:
      "Technical search optimization, targeted PPC advertising, social media growth, and conversion analytics engineered for compounding ROI.",
    capabilities: [
      "Search Engine Optimization (SEO)",
      "Search Engine Marketing (SEM)",
      "Social Media Marketing (SMM)",
      "Social Media Optimization (SMO)",
      "Pay-Per-Click (PPC) Campaigns",
      "Email Marketing",
      "Analytics & Reporting",
    ],
    technologies: [
      "Technical SEO",
      "Google Ads",
      "GA4 Analytics",
      "Search Console",
      "Core Web Vitals",
    ],
    outcomeStat: "300+",
    outcomeLabel: "Growth partnerships",
  },
  {
    id: "business-department",
    number: "05",
    title: "Business Strategy & Analysis",
    eyebrow: "Discovery & Commercial Fit",
    category: "growth-ops",
    icon: "briefcase",
    briefCategory: "SEO",
    tagline:
      "From market trends to competitor benchmarking, we decode the data that fuels your business direction.",
    summary:
      "Structured requirement discovery, competitive research, funnel mapping, and technical scoping before a single line of code is written.",
    capabilities: [
      "Market Research & Analysis",
      "Business Strategy & Consulting",
      "Lead Generation",
      "Sales Funnel Development",
      "Partnership & Networking Support",
    ],
    technologies: [
      "IT Consulting",
      "PRDs & Wireflows",
      "RFP Scoping",
      "KPI Modeling",
    ],
    outcomeStat: "24h",
    outcomeLabel: "Scoped brief turnaround",
  },
  {
    id: "project-management",
    number: "06",
    title: "Project Management",
    eyebrow: "Predictable Agile Execution",
    category: "engineering",
    icon: "layers",
    briefCategory: "Digital Product",
    tagline:
      "Seamless coordination, clear communication, and timely delivery—our project management keeps everything moving forward.",
    summary:
      "Dedicated sprint leads, transparent milestone tracking, risk mitigation, and predictable delivery cadences across time zones.",
    capabilities: [
      "Project Planning & Roadmaps",
      "Agile & Scrum Management",
      "Resource Allocation",
      "Risk Management",
      "Progress Tracking & Reporting",
    ],
    technologies: [
      "Agile / Scrum",
      "Kanban",
      "Weekly Sprint Demos",
      "GitHub Actions",
      "AWS / GCP",
    ],
    outcomeStat: "1–2w",
    outcomeLabel: "Predictable ship cycles",
  },
  {
    id: "quality-assurance",
    number: "07",
    title: "Quality Assurance",
    eyebrow: "Performance, Security & Load",
    category: "engineering",
    icon: "shield-check",
    briefCategory: "Digital Product",
    tagline:
      "We ensure every product meets the highest standards of performance, usability, and reliability.",
    summary:
      "Comprehensive manual and automated test suites, cross-browser/device verification, security checks, and load validation before launch.",
    capabilities: [
      "Manual Testing",
      "Automated Testing",
      "Performance & Load Testing",
      "Security Testing",
      "Usability Testing",
      "Bug Tracking & Reporting",
    ],
    technologies: [
      "Regression Suites",
      "Lighthouse / CWV",
      "Device Lab QA",
      "OWASP Checks",
    ],
    outcomeStat: "100%",
    outcomeLabel: "Pre-launch QA gate",
  },
  {
    id: "support-maintenance",
    number: "08",
    title: "Support & Maintenance",
    eyebrow: "Long-Term Care & Uptime",
    category: "growth-ops",
    icon: "server",
    briefCategory: "Digital Product",
    tagline:
      "Managing digital platforms shouldn’t slow your team down—we keep your websites and apps fast, patched, and reliable.",
    summary:
      "Proactive security patches, Core & plugin upgrades, speed optimization, automated backups, and priority technical troubleshooting.",
    capabilities: [
      "Website Maintenance",
      "App Maintenance",
      "Security Updates & Patches",
      "Performance Optimization",
      "Backup & Recovery",
      "Technical Support & Troubleshooting",
    ],
    technologies: [
      "24/7 Uptime Watch",
      "Cloud Backups",
      "CDN & Caching",
      "SLA Support",
    ],
    outcomeStat: "24/7",
    outcomeLabel: "Monitoring & recovery",
  },
];

export const SERVICES_ASSURANCE_PILLARS: DeliveryAssurancePillar[] = [
  {
    number: "01",
    icon: "compass",
    title: "Dedicated Discovery & Architecture",
    description:
      "Every engagement begins with clear scope alignment, technical stack validation, and measurable milestones.",
    checklist: [
      "Market & competitor benchmarking",
      "Modular architecture & API contracts",
      "Transparent milestone & budget map",
    ],
  },
  {
    number: "02",
    icon: "shield-check",
    title: "Zero-Compromise QA & Security",
    description:
      "Dedicated QA engineers test usability, load resilience, security hygiene, and Core Web Vitals on real hardware.",
    checklist: [
      "Manual + automated regression flows",
      "Performance & security audits",
      "Cross-browser & iOS/Android checks",
    ],
  },
  {
    number: "03",
    icon: "rocket",
    title: "Continuous Post-Launch Ownership",
    description:
      "Software keeps evolving after launch. We stay on hand for updates, backups, SEO growth, and feature iterations.",
    checklist: [
      "Security updates & core patches",
      "Automated cloud backups & recovery",
      "Ongoing CRO & speed tuning",
    ],
  },
];

export const SERVICES_ACHIEVEMENTS: AchievementMetric[] = [
  {
    value: 500,
    suffix: "+",
    tag: "Delivered",
    title: "Projects Launched",
    description:
      "Web platforms, mobile apps, e-commerce builds, and growth campaigns delivered globally since 2015.",
  },
  {
    value: 300,
    suffix: "+",
    tag: "Partnerships",
    title: "Satisfied Clients",
    description:
      "Long-term relationships across startups, digital agencies, and enterprise teams worldwide.",
  },
  {
    value: 8,
    suffix: "",
    tag: "Full-Cycle",
    title: "Core Service Pillars",
    description:
      "Design, full-stack web, mobile apps, marketing, business strategy, PM, QA, and ongoing support.",
  },
  {
    value: 75,
    suffix: "+",
    tag: "Specialists",
    title: "In-House Studio Team",
    description:
      "Senior engineers, UI/UX designers, QA specialists, and project managers collaborating under one roof.",
  },
];
