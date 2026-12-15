import type { AchievementMetric } from "@/types/site";
import type {
  AdvisorChannel,
  AustraliaCapability,
  AustraliaWorkflowStep,
} from "@/types/australia";

export const SEAN_ADVISOR_PROFILE = {
  name: "Sean Martin",
  role: "Global Executive Advisor",
  focus: "Software Projects & Digital Innovation",
  ventures: ["Owner · MASEDigital", "Co-Founder · CleverEdge (AI Consultancy)"],
  calendlyUrl:
    "https://calendly.com/hello-cleveredge/project-discovery-strategy-call-coderkube",
  bioParagraphs: [
    "Sean Martin is a technology advisor and product strategist with extensive experience leading high-value software projects in partnership with CoderKube Technologies.",
    "He is the Owner of MASEDigital, a development agency behind multiple successful digital products—including start-ups that have grown to multi-million ARR within 24 months.",
    "Sean is also the Co-Founder of CleverEdge, a disruptive AI Consultancy based in Australia with a global client network, securing partnerships with leading AI and software solution providers so founders gain access to advanced automation and cutting-edge engineering.",
    "In his advisory role with CoderKube, Sean helps Australian founders and teams make smarter technical decisions, structure scalable architectures, and strengthen delivery outcomes.",
  ],
};

export const ADVISOR_CHANNELS: AdvisorChannel[] = [
  {
    label: "Direct Email",
    value: "sean@coderkube.com",
    href: "mailto:sean@coderkube.com",
    icon: "mail",
  },
  {
    label: "Australia Phone",
    value: "+61 432 244 763",
    href: "tel:+61432244763",
    icon: "phone",
  },
  {
    label: "LinkedIn Profile",
    value: "Connect with Sean Martin",
    href: "https://www.linkedin.com/in/sean-martin-967449339/",
    icon: "linkedin",
    external: true,
  },
];

export const AUSTRALIA_WORKFLOW_STEPS: AustraliaWorkflowStep[] = [
  {
    number: "01",
    title: "Discovery Strategy Call",
    phase: "Alignment",
    icon: "compass",
    description:
      "Align directly with Sean Martin and senior CoderKube architects on product goals, commercial milestones, and scope priorities.",
    outcome: "Clear commercial & technical fit",
  },
  {
    number: "02",
    title: "Solution Blueprint",
    phase: "Architecture",
    icon: "layers",
    description:
      "Translate your product vision into modular system architecture, UX flows, sprint plans, and transparent investment estimates.",
    outcome: "De-risked technical roadmap",
  },
  {
    number: "03",
    title: "Launch and Growth",
    phase: "Execution",
    icon: "rocket",
    description:
      "Ship production web, SaaS, mobile, and AI-enabled systems engineered for speed, conversion, security, and scalability.",
    outcome: "Production-grade launch readiness",
  },
  {
    number: "04",
    title: "Agile Delivery & Communication",
    phase: "Partnership",
    icon: "users",
    description:
      "Weekly Australian-timezone demos, clean code ownership, QA verification, and continuous post-launch engineering care.",
    outcome: "Reliable velocity across time zones",
  },
];

export const AUSTRALIA_CAPABILITIES: AustraliaCapability[] = [
  {
    number: "01",
    title: "Product Strategy & Discovery",
    tag: "Advisory",
    icon: "compass",
    description:
      "Commercial validation, technical architecture reviews, AI opportunity mapping, and sprint scoping before committing full build budget.",
    targetHref: "/services/business-department",
  },
  {
    number: "02",
    title: "Custom Software Development",
    tag: "Full-Stack",
    icon: "code-2",
    description:
      "Tailored internal tools, client portals, API integrations, and cloud backends built with React, Next.js, Node.js, Laravel, and PHP.",
    targetHref: "/services/web-development",
  },
  {
    number: "03",
    title: "SaaS Platforms & MVP Builds",
    tag: "Scale-Up",
    icon: "layers",
    description:
      "Rapid-to-market SaaS foundations engineered for multi-tenant reliability, subscription billing, analytics, and investor-ready scale.",
    targetHref: "/services/web-development",
  },
  {
    number: "04",
    title: "Platform Modernisation & Rebuilds",
    tag: "UX & Refactor",
    icon: "layout-template",
    description:
      "Transform aging legacy web apps and slow codebases into modern, responsive, high-Core-Web-Vitals digital experiences.",
    targetHref: "/services/web-designing",
  },
  {
    number: "05",
    title: "Web & Mobile App Design",
    tag: "iOS & Android",
    icon: "smartphone",
    description:
      "Human-centered UI/UX design systems paired with native iOS, Android, Flutter, and React Native application engineering.",
    targetHref: "/services/mobile-apps",
  },
  {
    number: "06",
    title: "AI & Automation Integration",
    tag: "CleverEdge × CK",
    icon: "cpu",
    description:
      "Practical workflow automation, LLM integrations, intelligent document pipelines, and custom agents embedded into real products.",
    targetHref: "/services/project-management",
  },
  {
    number: "07",
    title: "eCommerce Platforms",
    tag: "Conversion",
    icon: "shopping-bag",
    description:
      "High-converting Shopify Plus, WooCommerce, and custom headless storefronts engineered for Australian retail & D2C growth.",
    targetHref: "/services/web-development",
  },
];

export const AUSTRALIA_ACHIEVEMENTS: AchievementMetric[] = [
  {
    value: 2500,
    suffix: "+",
    tag: "Execution",
    title: "Projects Delivered",
    description:
      "Combined software, SaaS, web, mobile, and digital product launches shipped across global partner engagements.",
  },
  {
    value: 250,
    suffix: "+",
    tag: "Global Trust",
    title: "Global Clients",
    description:
      "Startup founders, growth-stage SaaS teams, digital agencies, and enterprise operators across ANZ, UK, US & EU.",
  },
  {
    value: 8,
    suffix: "+",
    tag: "Long-Term",
    title: "Years in Partnership",
    description:
      "Sustained advisory + engineering delivery model combining local Australian strategy with dedicated production squads.",
  },
  {
    value: 75,
    suffix: "+",
    tag: "Studio Strength",
    title: "Full-Time Engineers",
    description:
      "In-house architects, full-stack engineers, mobile developers, UI/UX designers, and QA specialists under one roof.",
  },
];

export const STRATEGY_CALL_AGENDA: string[] = [
  "30-minute technical & commercial discovery session with Sean Martin",
  "Architecture, MVP scope, and build-vs-buy validation for your roadmap",
  "AI automation and CleverEdge / CoderKube delivery squad alignment",
  "Clear estimate ranges and sprint cadence in Australian business hours",
];
