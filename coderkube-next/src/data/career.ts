import type { AchievementMetric } from "@/types/site";
import type {
  CareerPerk,
  CareerRole,
  HiringStage,
} from "@/types/career";

export const CAREER_OPENINGS: CareerRole[] = [
  {
    id: "laravel-developer",
    number: "01",
    title: "Laravel Developer",
    category: "engineering",
    department: "Backend & Web Systems",
    experience: "1 to 5+ Years Experience",
    employmentType: "Full Time",
    levels: ["Junior Level", "Middle Level", "Senior Level"],
    location: "Adajan, Surat · On-site",
    summary:
      "Architect clean, well-documented Laravel backends, custom REST APIs, and scalable web platforms alongside product and frontend engineers.",
    responsibilities: [
      "Write clean, maintainable, well-designed PHP & Laravel code",
      "Produce technical specifications, database schemas & API contracts",
      "Troubleshoot, test, optimize, and maintain core production applications",
    ],
    skills: ["PHP 8+", "Laravel", "MySQL", "REST APIs", "Git", "Performance Tuning"],
    applyHref: "https://coderkube.com/career/",
  },
  {
    id: "wordpress-backend-developer",
    number: "02",
    title: "WordPress Backend Developer",
    category: "engineering",
    department: "CMS & Custom Plugins",
    experience: "1 to 3 Years Experience",
    employmentType: "Full Time",
    levels: ["Junior Level", "Middle Level"],
    location: "Adajan, Surat · On-site",
    summary:
      "Build custom WordPress themes, bespoke plugins, WooCommerce architectures, and high-speed Gutenberg solutions for global clients.",
    responsibilities: [
      "Engineer custom plugins, hooks, filters, and headless/hybrid WordPress sites",
      "Optimize Core Web Vitals, database queries, and caching reliability",
      "Collaborate with UI/UX designers to translate Figma specs with precision",
    ],
    skills: ["WordPress", "PHP", "MySQL", "HTML5", "CSS3", "JavaScript / jQuery"],
    applyHref: "https://coderkube.com/career/",
  },
  {
    id: "shopify-app-developer",
    number: "03",
    title: "Shopify App Developer",
    category: "engineering",
    department: "E-Commerce Engineering",
    experience: "1 to 3 Years Experience",
    employmentType: "Full Time",
    levels: ["Junior Level", "Middle Level"],
    location: "Adajan, Surat · On-site",
    summary:
      "Create custom public & private Shopify apps, checkout extensions, and high-converting storefront integrations for growing DTC brands.",
    responsibilities: [
      "Develop embedded Shopify apps using GraphQL/REST Admin APIs",
      "Customize Shopify Plus storefronts, webhooks, and third-party ERPs",
      "Ensure secure app permissions, clean UI polish, and store performance",
    ],
    skills: ["Shopify APIs", "Node.js / React", "Liquid", "GraphQL", "Storefront UX"],
    applyHref: "https://coderkube.com/career/",
  },
  {
    id: "xamarin-developer",
    number: "04",
    title: "Xamarin Developer",
    category: "engineering",
    department: "Mobile Engineering",
    experience: "3+ Years Experience",
    employmentType: "Full Time",
    levels: ["Middle Level", "Senior Level"],
    location: "Adajan, Surat · On-site",
    summary:
      "Lead cross-platform mobile architecture, native device integrations, and smooth release pipelines for iOS and Android applications.",
    responsibilities: [
      "Deliver stable cross-platform mobile applications with C# / .NET",
      "Integrate native iOS & Android SDKs, offline sync, and push notifications",
      "Mentor junior engineers on code quality and mobile performance benchmarks",
    ],
    skills: ["Xamarin / .NET MAUI", "C#", "iOS", "Android", "REST / GraphQL", "CI/CD"],
    applyHref: "https://coderkube.com/career/",
  },
  {
    id: "project-coordinator-manager",
    number: "05",
    title: "Project Coordinator / Manager",
    category: "management",
    department: "Delivery & Operations",
    experience: "1+ Year Experience (IT Field)",
    employmentType: "Full Time",
    levels: ["Junior Level", "Middle Level"],
    location: "Adajan, Surat · On-site",
    summary:
      "Keep engineering, design, QA, and international clients aligned with clear communication, sprint roadmaps, and timely delivery.",
    responsibilities: [
      "Assist in project planning, sprint breakdowns, and milestone scheduling",
      "Coordinate across design, development, and QA for predictable releases",
      "Maintain proactive client updates, risk tracking, and delivery reports",
    ],
    skills: ["Agile / Scrum", "Sprint Planning", "Client Comms", "Jira / Linear", "QA Coordination"],
    applyHref: "https://coderkube.com/career/",
  },
  {
    id: "business-development-manager",
    number: "06",
    title: "Business Development Manager",
    category: "business-marketing",
    department: "Growth & Partnerships",
    experience: "3+ Years Experience (IT Field)",
    employmentType: "Full Time",
    levels: ["Senior Mid Level", "Senior Level"],
    location: "Adajan, Surat · On-site",
    summary:
      "Drive international IT partnerships across Upwork, Freelancer, inbound leads, and consultative technical scoping with global founders.",
    responsibilities: [
      "Identify, qualify, and convert high-fit web, mobile, and design briefs",
      "Craft winning technical proposals on Upwork, Guru & direct RFP channels",
      "Bridge client business goals with CoderKube’s engineering leadership",
    ],
    skills: ["Upwork & Bidding", "IT Sales", "Proposal Strategy", "Client Discovery", "CRM"],
    applyHref: "https://coderkube.com/career/",
  },
  {
    id: "sr-seo-executive",
    number: "07",
    title: "Sr. SEO Executive",
    category: "business-marketing",
    department: "Digital Marketing",
    experience: "2 to 3+ Years Experience",
    employmentType: "Full Time",
    levels: ["Middle Level", "Senior Level"],
    location: "Adajan, Surat · On-site",
    summary:
      "Own technical SEO audits, keyword architectures, Core Web Vitals optimization, and compounding organic traffic growth across client accounts.",
    responsibilities: [
      "Perform deep keyword research, competitor analysis, and SEO audits",
      "Optimize site structure, schema markup, content hubs, and rankings",
      "Track organic conversions and report clear ROI metrics via GA4 & GSC",
    ],
    skills: ["Technical SEO", "On-Page / Off-Page", "GA4", "Search Console", "Content Strategy"],
    applyHref: "https://coderkube.com/career/",
  },
];

export const CAREER_PERKS: CareerPerk[] = [
  {
    number: "01",
    icon: "clock",
    title: "5-Days Working",
    tag: "Work-Life Balance",
    description:
      "Monday-to-Friday focus with full weekends off to recharge, pursue hobbies, and spend quality time with family.",
  },
  {
    number: "02",
    icon: "award",
    title: "Performance Awards",
    tag: "Merit Recognition",
    description:
      "Transparent milestone appraisals and standout recognition programs rewarding ownership, craft, and initiative.",
  },
  {
    number: "03",
    icon: "users",
    title: "Great Co-Workers",
    tag: "Collaborative Culture",
    description:
      "Work alongside 75+ supportive engineers, designers, and strategists who share knowledge freely and build without ego.",
  },
  {
    number: "04",
    icon: "compass",
    title: "Team Outings",
    tag: "Beyond The Desk",
    description:
      "Annual studio retreats, group lunches, and celebrations that bring every department closer together.",
  },
  {
    number: "05",
    icon: "sparkles",
    title: "Recreational Activities",
    tag: "Studio Energy",
    description:
      "Regular studio games, festival events, and creative breaks designed to keep curiosity and camaraderie high.",
  },
  {
    number: "06",
    icon: "heart",
    title: "Referral Bonus Scheme",
    tag: "Grow Together",
    description:
      "Bring sharp makers and problem-solvers you trust into the studio and earn structured team referral rewards.",
  },
  {
    number: "07",
    icon: "rocket",
    title: "Learning Opportunities",
    tag: "Career Velocity",
    description:
      "Real exposure to international SaaS, commerce, and mobile builds with mentorship from senior architects.",
  },
  {
    number: "08",
    icon: "globe",
    title: "Adajan Studio · Global Scope",
    tag: "Surat HQ",
    description:
      "Modern workspace in Green Atria, Adajan shipping flagship digital products for clients across the UK, US, Australia, and EU.",
  },
];

export const HIRING_STAGES: HiringStage[] = [
  {
    number: "01",
    icon: "briefcase",
    title: "Send Your Profile",
    duration: "Within 48 hrs",
    description:
      "Share your resume, GitHub, Behance, or live project links—no 10-page questionnaires required.",
  },
  {
    number: "02",
    icon: "users",
    title: "Introductory Chat",
    duration: "20–30 mins",
    description:
      "A relaxed conversation with our talent & team leads about your craft, goals, and projects you are proud of.",
  },
  {
    number: "03",
    icon: "code-2",
    title: "Practical Discussion",
    duration: "45 mins",
    description:
      "A focused technical or portfolio walkthrough solving real studio scenarios—not abstract textbook riddles.",
  },
  {
    number: "04",
    icon: "award",
    title: "Offer & Onboarding",
    duration: "Fast Wrap-up",
    description:
      "Clear compensation offer, structured onboarding buddy, and direct project momentum from week one.",
  },
];

export const CAREER_ACHIEVEMENTS: AchievementMetric[] = [
  {
    value: 75,
    suffix: "+",
    tag: "In-House Makers",
    title: "Studio Headcount",
    description:
      "Engineers, UI/UX designers, QA specialists, marketers, and project leads growing together under one roof.",
  },
  {
    value: 5,
    suffix: "-Day",
    tag: "Workweek",
    title: "Focused Weekdays",
    description:
      "Mon–Fri deep craft schedules with weekends free to rest, explore, and recharge.",
  },
  {
    value: 10,
    suffix: "+",
    tag: "Est. 2015",
    title: "Years of Growth",
    description:
      "Over a decade of stability, international projects, and internal leadership growth from Adajan, Surat.",
  },
  {
    value: 500,
    suffix: "+",
    tag: "Portfolio",
    title: "Global Launches",
    description:
      "Real-world exposure shipping custom platforms, apps, and campaigns for ambitious international clients.",
  },
];
