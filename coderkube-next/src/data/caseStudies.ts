import type { AchievementMetric } from "@/types/site";
import type { ProjectMockVariant } from "@/components/sections/ProjectMockup";

export type CaseStudyCategory = "all" | "mobile" | "web" | "uiux";

export interface CaseStudyItem {
  id: string;
  number: string;
  title: string;
  domain: string;
  categories: Array<Exclude<CaseStudyCategory, "all">>;
  artClass: "art-lynk" | "art-heu" | "art-acai" | "art-peeq";
  variant: ProjectMockVariant;
  overview: string;
  challenge: string;
  solution: string;
  outcome: string;
  stack: string[];
  href: string;
}

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: "lynk",
    number: "01",
    title: "Lynk Taxi Driver",
    domain: "Mobility & Real-Time Dispatch",
    categories: ["mobile", "uiux"],
    artClass: "art-lynk",
    variant: "lynk",
    overview:
      "Lynk Taxi Driver is an all-in-one app designed to help taxi drivers unlock earning opportunities and manage their day-to-day trips.",
    challenge:
      "Drivers needed instant dispatch reliability, clear shift earnings visibility, and minimal screen distraction while navigating busy urban routes.",
    solution:
      "Engineered a high-contrast native mobile companion with live trip telemetry, single-tap ride acceptance, and instant payout summaries.",
    outcome: "4.8★ Driver Rating · Real-Time Dispatch Reliability",
    stack: ["iOS & Android", "UI/UX Design", "Live Location APIs", "Web Admin"],
    href: "https://coderkube.com/case-studies/lynk/",
  },
  {
    id: "acai-amsterdam",
    number: "02",
    title: "Acai Amsterdam",
    domain: "E-Commerce & DTC Nutrition",
    categories: ["web", "uiux"],
    artClass: "art-acai",
    variant: "acai",
    overview:
      "Acai Amsterdam is a health food store specializing in premium superfruits and supplements, focusing on authentic Açai products.",
    challenge:
      "High mobile browse traffic needed an effortless product discovery and recurring nutrition ordering flow without checkout friction.",
    solution:
      "Crafted a vibrant storefront experience with fast SKU filtering, cold-chain delivery messaging, and a streamlined mobile cart drawer.",
    outcome: "2.4× Faster Storefront Load · Elevated Repeat Orders",
    stack: ["E-Commerce", "Custom Frontend", "Performance SEO", "UX Architecture"],
    href: "https://coderkube.com/case-studies/acai-amsterdam/",
  },
  {
    id: "heu",
    number: "03",
    title: "Heu! Wallet",
    domain: "Fintech & Lifestyle Perks",
    categories: ["mobile", "uiux"],
    artClass: "art-heu",
    variant: "heu",
    overview:
      "Heu! is a smart discount and benefit management application designed to simplify how users discover and redeem credit card perks.",
    challenge:
      "Cardholders rarely knew which nearby restaurants or retailers matched their active bank rewards and cashback tiers.",
    solution:
      "Designed a personalized dark-surface wallet UX surfacing nearby offers, card-matched savings totals, and instant one-tap reward redemption.",
    outcome: "+62% Perk Discovery · Seamless Card Linking",
    stack: ["Flutter Mobile", "Card Perk Engine", "Brand UI System", "Analytics"],
    href: "https://coderkube.com/case-studies/heu/",
  },
  {
    id: "peeq",
    number: "04",
    title: "PEEQ® Hub",
    domain: "EdTech & Coaching Community",
    categories: ["web", "mobile", "uiux"],
    artClass: "art-peeq",
    variant: "peeq",
    overview:
      "PEEQ® is a Laravel-based digital platform revolutionizing how professionals strengthen emotional intelligence and achieve breakthroughs.",
    challenge:
      "Corporate cohorts required structured learning journeys, live coaching scheduling, and community accountability across web and mobile.",
    solution:
      "Built a multi-tenant Laravel platform paired with mobile companion tools for cohort tracking, daily EQ streaks, and guided workshops.",
    outcome: "88% Cohort Engagement · Global Enterprise Rollout",
    stack: ["PHP / Laravel", "Android & iOS", "UI/UX Design", "Cloud Hosting"],
    href: "https://coderkube.com/case-studies/peeq/",
  },
];

export const CASE_STUDY_METRICS: AchievementMetric[] = [
  {
    value: 500,
    suffix: "+",
    tag: "Shipped",
    title: "Production Launches",
    description:
      "Custom web applications, e-commerce stores, and mobile platforms shipped globally since 2015.",
  },
  {
    value: 98,
    suffix: "%",
    tag: "Retention",
    title: "Repeat Client Rate",
    description:
      "Founders and agencies return for phase-two scaling, mobile apps, and ongoing technical stewardship.",
  },
  {
    value: 300,
    suffix: "+",
    tag: "Partners",
    title: "Satisfied Clients",
    description:
      "Proven cross-timezone execution across North America, Europe, Australia, and the Middle East.",
  },
  {
    value: 75,
    suffix: "+",
    tag: "Team",
    title: "In-House Specialists",
    description:
      "Full-stack engineers, designers, QA testers, and sprint coordinators collaborating under one roof.",
  },
];
