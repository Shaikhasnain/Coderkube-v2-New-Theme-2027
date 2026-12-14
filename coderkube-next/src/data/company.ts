import type {
  ApertureDiscipline,
  CompanyPillar,
  StoryCommitment,
  TimelineMilestone,
  VisionMissionPole,
  WayPrinciple,
} from "@/types/company";
import type { AchievementMetric } from "@/types/site";

export const POSTER_CITIES = ["London", "New York", "Sydney", "Dubai", "Europe"];

export const APERTURE_DISCIPLINES: ApertureDiscipline[] = [
  {
    index: "01",
    icon: "globe",
    title: "Custom Web & Commerce",
    detail:
      "Tailored web design, WordPress systems, React/Laravel engineering & Shopify stores.",
  },
  {
    index: "02",
    icon: "smartphone",
    title: "iOS & Android Mobile",
    detail:
      "Native iPhone/Android apps and cross-platform Flutter & React Native builds.",
  },
  {
    index: "03",
    icon: "shield-check",
    title: "Cloud Ops & 24/7 Care",
    detail:
      "Resilient cloud deployment, thorough QA audits & proactive ongoing maintenance.",
  },
  {
    index: "04",
    icon: "trending-up",
    title: "SEO & Growth Strategy",
    detail:
      "Data-driven search optimization, PPC & conversion funnels engineered for ROI.",
  },
];

export const COMPANY_MANIFESTO_TEXT =
  "We collaborate closely with every client to gain deep clarity on their requirements, crafting custom web design, web development, Android & iPhone apps, cloud services, SEO, QA, and ongoing support that consistently exceed expectations.";

export const COMPANY_MANIFESTO_HIGHLIGHTS = new Set([
  "design,",
  "development,",
  "apps,",
  "cloud",
  "services,",
  "seo,",
  "ongoing",
  "support",
  "custom",
]);

export const STORY_COMMITMENTS: StoryCommitment[] = [
  { label: "Headquarters", value: "Adajan, Surat · India" },
  { label: "Global Reach", value: "US · UK · Europe · Australia" },
  { label: "Core Standard", value: "Custom Engineering, Zero Templates" },
];

export const VISION_MISSION_POLES: VisionMissionPole[] = [
  {
    mode: "vision",
    kicker: "01 · Where we are going · Vision",
    icon: "compass",
    quote:
      "“To be a globally recognized leader in IT services, renowned for delivering innovative and high-quality solutions that drive business success in a rapidly evolving digital world.”",
    signals: [
      "Global Leadership",
      "Future-Ready Innovation",
      "Measurable Business Growth",
    ],
  },
  {
    mode: "mission",
    kicker: "02 · How we get there · Mission",
    icon: "sparkles",
    quote:
      "“To provide best-in-class IT services by utilizing advanced technologies, working closely with clients to develop tailored solutions, and offering exceptional support for continuous performance.”",
    signals: [
      "Advanced Stacks",
      "Close Co-Creation",
      "Continuous Asset Optimization",
    ],
  },
];

export const COMPANY_PILLARS: CompanyPillar[] = [
  {
    category: "approach",
    icon: "users",
    title: "Client-Centric Approach",
    description:
      "Your vision is our priority. We take time to understand your business, goals, and audience — maintaining transparent communication throughout every sprint.",
  },
  {
    category: "engineering",
    icon: "layers",
    title: "Comprehensive In-House Expertise",
    description:
      "A true end-to-end team handling concept, UI/UX design, web and mobile engineering, cloud deployment, and digital marketing under one roof.",
  },
  {
    category: "engineering",
    icon: "sparkles",
    title: "Commitment to Quality & Innovation",
    description:
      "Robust, scalable, and secure software engineered with current frameworks, architectural best practices, and future-ready technologies.",
  },
  {
    category: "approach",
    icon: "clock",
    title: "Reliability & Timely Delivery",
    description:
      "Structured project management methodologies designed for efficiency — consistently delivering milestones on time and within budget.",
  },
  {
    category: "approach",
    icon: "heart",
    title: "Passionate & Skilled Team",
    description:
      "Over 75 creative thinkers, engineers, designers, and strategists genuinely invested in seeing your business succeed.",
  },
  {
    category: "growth",
    icon: "trending-up",
    title: "Results-Driven Digital Marketing",
    description:
      "Data-driven SEO, PPC, content, and social campaigns crafted to increase qualified traffic, visibility, and conversions.",
  },
  {
    category: "engineering",
    icon: "award",
    title: "Proven Track Record & Experience",
    description:
      "Over 4,000+ completed projects and 10+ years of experience across diverse sectors backed by Clutch Top Developer recognition.",
  },
  {
    category: "growth",
    icon: "wallet",
    title: "Affordable & Cost-Effective Solutions",
    description:
      "Top-tier engineering and thoughtful product design priced for measurable return on your digital investment.",
  },
  {
    category: "growth",
    icon: "shield-check",
    title: "Dedicated Support & Maintenance",
    description:
      "Long-term proactive updates, performance tuning, and security monitoring so your digital assets keep performing at peak.",
  },
];

export const DECADE_MILESTONES: TimelineMilestone[] = [
  {
    year: "2015",
    title: "Founded in Adajan, Surat",
    description:
      "Started as trusted IT experts and web consultants focused on custom craftsmanship and client clarity.",
  },
  {
    year: "2017",
    title: "Custom Web & WordPress Scale",
    description:
      "Expanded into bespoke WordPress architectures, PHP/Laravel systems, and early ThemeForest products.",
  },
  {
    year: "2019",
    title: "Clutch Top Developer Award",
    description:
      "Awarded Top Developer by Clutch while scaling full-stack commerce and responsive digital builds.",
  },
  {
    year: "2020",
    title: "Mobile Engineering Guild Launched",
    description:
      "Established dedicated iOS Swift, Android Kotlin, Flutter, and React Native application teams.",
  },
  {
    year: "2022",
    title: "2,500+ Global Clients Reached",
    description:
      "Expanded cross-border delivery across the US, UK, Europe, and Australia with timezone-aligned sprints.",
  },
  {
    year: "2024",
    title: "Cloud Ops, QA & Support Division",
    description:
      "Formalized AWS/cloud deployments, multi-round QA assurance, and 24/7 digital asset stewardship.",
  },
  {
    year: "2025",
    title: "75+ Integrated Specialists",
    description:
      "Bringing together UI/UX designers, full-stack engineers, Scrum/PMP leads, and SEO growth strategists.",
  },
  {
    year: "2026",
    title: "4,000+ Projects — What comes next, we engineer with you.",
    description:
      "Continuing over a decade of dependable partnerships, clean software, and measurable client growth.",
    accent: true,
  },
];

export const STUDIO_GUILD_BADGES = [
  "Web Systems & E-Commerce (36%)",
  "Mobile Engineering (22%)",
  "UI/UX Product Design (16%)",
  "Cloud & QA Assurance (14%)",
  "SEO & Growth (12%)",
  "Scrum & PMP Certified",
];

export const WAY_PRINCIPLES: WayPrinciple[] = [
  {
    id: "client-first",
    index: "01",
    shortLabel: "Client-First",
    tag: "Discovery to Launch",
    outcome: "Tailored roadmap & dedicated decision-making",
    title: "Client-First Approach",
    description:
      "From the first interaction to final delivery, our clients sit at the center of every decision — whether you are an emerging startup or an established enterprise.",
  },
  {
    id: "agile",
    index: "02",
    shortLabel: "Agile Process",
    tag: "Weekly Demos",
    outcome: "Predictable sprints with zero blind spots",
    title: "Agile & Collaborative Process",
    description:
      "Iterative development paired with continuous feedback keeps timelines predictable and ensures you are informed and involved at every milestone.",
  },
  {
    id: "tech",
    index: "03",
    shortLabel: "Smart Tech",
    tag: "Modern Stack",
    outcome: "Fast, secure & scalable architecture",
    title: "Tech-Driven Innovation",
    description:
      "We solve complex problems with fast, secure, and scalable web, mobile, cloud, and UI/UX stacks built to evolve alongside your business.",
  },
  {
    id: "qa",
    index: "04",
    shortLabel: "Strict QA",
    tag: "Multi-Stage Audits",
    outcome: "Clean code reviews & stress-tested releases",
    title: "Quality Without Compromise",
    description:
      "Every build undergoes rigorous quality assurance, usability checks, and structured code reviews — excellence is our baseline, never an optional extra.",
  },
  {
    id: "partnerships",
    index: "05",
    shortLabel: "Partnerships",
    tag: "Post-Launch Growth",
    outcome: "Continuous optimization & proactive uptime",
    title: "Long-Term Partnerships",
    description:
      "Our collaboration continues well beyond launch day through proactive maintenance, ongoing feature releases, and dedicated technical guidance.",
  },
];

export const COMPANY_ACHIEVEMENTS: AchievementMetric[] = [
  {
    value: 4000,
    suffix: "+",
    tag: "Since 2015",
    title: "Completed Projects",
    description:
      "Websites, custom applications, e-commerce stores & cloud deployments delivered worldwide.",
  },
  {
    value: 2500,
    suffix: "+",
    tag: "Global Clientele",
    title: "Satisfied Clients",
    description:
      "Trusted digital partners across the US, UK, Europe, Australia, Middle East & India.",
  },
  {
    value: 75,
    suffix: "+",
    tag: "Surat Studio",
    title: "Skilled Professionals",
    description:
      "Developers, UI/UX designers, QA specialists, project managers & digital marketers.",
  },
  {
    value: 10,
    suffix: "+ Yrs",
    tag: "Clutch Awarded",
    title: "Proven Expertise",
    description:
      "Over a decade of consistent delivery, technical consulting & ongoing support.",
  },
];
