import type { BuildCraftStep, WorkFilterKey, WorkGalleryProject } from "@/types/work";

export const WORK_FILTERS: Array<{ key: WorkFilterKey; label: string }> = [
  { key: "all", label: "All (4)" },
  { key: "mobile", label: "Mobile apps" },
  { key: "web", label: "Web & commerce" },
  { key: "uiux", label: "UI/UX design" },
];

export const WORK_PROJECTS: WorkGalleryProject[] = [
  {
    id: "lynk",
    domId: "card-lynk",
    artClass: "art-lynk",
    variant: "lynk",
    number: "(01)",
    kind: "Mobility platform",
    categories: ["mobile", "web"],
    href: "https://coderkube.com/case-studies/lynk/",
    ariaLabel: "Explore the Lynk case study",
    title: "Lynk",
    subtitle: "Mobile platform · React & Node.js",
    description:
      "A driver-first mobility app that brings earnings, navigation, and everyday operations into one clear experience.",
    tags: ["Android / iOS", "React", "Node.js"],
  },
  {
    id: "heu",
    domId: "card-heu",
    artClass: "art-heu",
    variant: "heu",
    number: "(02)",
    kind: "Lifestyle",
    categories: ["mobile", "uiux"],
    href: "https://coderkube.com/case-studies/heu/",
    ariaLabel: "Explore the Heu case study",
    title: "Heu",
    subtitle: "Geolocation wallet · iOS / Android",
    description:
      "A smart benefits app connecting card perks and local lifestyle deals through real-time location and a unified wallet.",
    tags: ["Android / iOS", "PHP", "UI/UX design"],
  },
  {
    id: "acai",
    domId: "card-acai",
    artClass: "art-acai",
    variant: "acai",
    number: "(03)",
    kind: "Commerce",
    categories: ["web"],
    href: "https://coderkube.com/case-studies/acai-amsterdam/",
    ariaLabel: "Explore the Acai Amsterdam case study",
    title: "Acai Amsterdam",
    subtitle: "Shopify storefront · Netherlands",
    description:
      "A fresh direct-to-consumer storefront for premium superfruits, with a simple path from discovery to delivery.",
    tags: ["Shopify", "E-commerce", "Storefront"],
  },
  {
    id: "peeq",
    domId: "card-peeq",
    artClass: "art-peeq",
    variant: "peeq",
    number: "(04)",
    kind: "Coaching",
    categories: ["mobile", "web", "uiux"],
    href: "https://coderkube.com/case-studies/peeq/",
    ariaLabel: "Explore the PEEQ case study",
    title: "PEEQ",
    subtitle: "Learning platform · Mobile & UI/UX",
    description:
      "A coaching and learning community bringing tailored development, communication, and shared progress together.",
    tags: ["Laravel", "Mobile", "UI/UX design"],
  },
];

export const BUILD_CRAFT_STEPS: BuildCraftStep[] = [
  {
    number: "01",
    icon: "compass",
    title: "UX & Discovery",
    description:
      "User flows, interactive wireframes, and conversion architecture aligned with measurable business goals.",
  },
  {
    number: "02",
    icon: "code-2",
    title: "Full-Stack Systems",
    description:
      "Clean WordPress, Laravel, PHP, React, and Node.js architectures tuned for speed and maintainability.",
  },
  {
    number: "03",
    icon: "smartphone",
    title: "Mobile & Commerce",
    description:
      "iOS, Android, Flutter, Shopify, and Webflow storefronts crafted for zero-friction customer journeys.",
  },
  {
    number: "04",
    icon: "shield-check",
    title: "QA & Ongoing Care",
    description:
      "Multi-device testing, cloud security checks, performance budgets, and continuous post-launch support.",
  },
];
