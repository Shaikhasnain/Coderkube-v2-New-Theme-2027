import type { AchievementMetric } from "@/types/site";
import type { ProjectMockVariant } from "@/components/sections/ProjectMockup";

export type CaseStudyCategory = "all" | "mobile" | "web" | "uiux";

export interface CaseStudyFeature {
  title: string;
  description: string;
}

export interface CaseStudyStat {
  value: string;
  label: string;
}

export interface CaseStudyItem {
  id: string;
  number: string;
  title: string;
  headline: string;
  domain: string;
  client: string;
  location: string;
  modules: string[];
  expertise: string[];
  categories: Array<Exclude<CaseStudyCategory, "all">>;
  artClass: "art-lynk" | "art-heu" | "art-acai" | "art-peeq";
  variant: ProjectMockVariant;
  overview: string;
  challenge: string;
  solution: string;
  outcome: string;
  features: CaseStudyFeature[];
  impactStats: CaseStudyStat[];
  stack: string[];
  href: string;
}

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: "lynk",
    number: "01",
    title: "Lynk Taxi Driver",
    headline:
      "Driver-centered ridesharing platform for flexible earnings & live dispatch.",
    domain: "Mobility & Real-Time Dispatch",
    client: "Lynk Taxi Driver",
    location: "Ireland",
    modules: [
      "Enhanced Driver Earnings",
      "Real-Time Navigation",
      "Cashless Payment Processing",
    ],
    expertise: [
      "Navigation & GPS Integration",
      "Transaction Security",
      "Driver-Friendly Design",
      "24/7 Support Workflows",
    ],
    categories: ["mobile", "uiux"],
    artClass: "art-lynk",
    variant: "lynk",
    overview:
      "Lynk Taxi Driver is an all-in-one app designed to help taxi drivers unlock earning opportunities and manage their day-to-day trips with crystal-clear route guidance and instant payout visibility.",
    challenge:
      "Drivers needed instant dispatch reliability, clear shift earnings visibility, and minimal screen distraction while navigating busy urban routes.",
    solution:
      "Engineered a high-contrast native mobile companion with live trip telemetry, single-tap ride acceptance, cashless checkout security, and instant payout summaries.",
    outcome: "4.8★ Driver Rating · Real-Time Dispatch Reliability",
    features: [
      {
        title: "Flexible Earnings Opportunities",
        description:
          "Drivers control their availability schedule and track per-shift and weekly payout totals without delays.",
      },
      {
        title: "Real-Time Navigation",
        description:
          "Live GPS integration surfaces optimal pick-up and drop-off routes to cut idle miles and journey times.",
      },
      {
        title: "Secure Payment Processing",
        description:
          "PCI-aligned cashless transactions and automated settlement records remove manual reconciliation.",
      },
      {
        title: "Comprehensive Driver Insights",
        description:
          "Consolidated trip history, passenger feedback ratings, and weekly performance analytics.",
      },
    ],
    impactStats: [
      { value: "4.8★", label: "Driver app rating across urban fleets" },
      { value: "<1.2s", label: "Live ride dispatch acknowledgement" },
      { value: "24/7", label: "In-app driver assistance availability" },
    ],
    stack: ["Android", "iOS", "Node.js", "UI/UX Design", "GPS Telemetry"],
    href: "/case-studies/lynk",
  },
  {
    id: "acai-amsterdam",
    number: "02",
    title: "Acai Amsterdam",
    headline:
      "Direct-to-consumer Shopify storefront delivering organic superfruits across the Netherlands.",
    domain: "E-Commerce & DTC Nutrition",
    client: "Acai Amsterdam",
    location: "Netherlands & UK",
    modules: [
      "Custom Shopify Storefront",
      "Bowl Mixes & Bundles",
      "Tiered Delivery Promotions",
    ],
    expertise: [
      "Online Shopping Conversion",
      "Cold-Chain Storefront UX",
      "Technical Storefront SEO",
      "Mobile Cart Speed",
    ],
    categories: ["web", "uiux"],
    artClass: "art-acai",
    variant: "acai",
    overview:
      "Acai Amsterdam is a health food store specializing in premium frozen superfruits, clean bowl mixes, and daily nutrition supplements delivered fresh throughout the Netherlands.",
    challenge:
      "High mobile browse traffic needed an effortless product discovery and recurring nutrition ordering flow without checkout friction.",
    solution:
      "Crafted a vibrant storefront experience with fast SKU filtering, cold-chain delivery threshold messaging (€160+ free shipping rules), and a streamlined mobile cart drawer.",
    outcome: "2.4× Faster Storefront Load · Elevated Repeat Orders",
    features: [
      {
        title: "Premium Superfruit Catalog",
        description:
          "Structured collections highlighting frozen Açai puree, Pitaya, Blue Spirulina, and clean blend specs.",
      },
      {
        title: "Healthy Bowl Mixes & Granolas",
        description:
          "Smart bundle pairings encouraging multi-item nutrition baskets alongside core supplements.",
      },
      {
        title: "Threshold Delivery Automation",
        description:
          "Dynamic cart progress indicators celebrating free shipping outside Amsterdam above €160.",
      },
      {
        title: "Mobile-First Checkout Flow",
        description:
          "Lean liquid & JS storefront bundle keeping product pages responsive on mobile networks.",
      },
    ],
    impactStats: [
      { value: "2.4×", label: "Faster mobile storefront render speed" },
      { value: "€160+", label: "Automated free-delivery tier uplift" },
      { value: "100%", label: "Responsive collection & cart architecture" },
    ],
    stack: ["Shopify", "E-Commerce", "Performance SEO", "UX Architecture"],
    href: "/case-studies/acai-amsterdam",
  },
  {
    id: "heu",
    number: "03",
    title: "Heu! Wallet",
    headline:
      "Geolocation benefits app turning everyday cards into instant local lifestyle savings.",
    domain: "Fintech & Lifestyle Perks",
    client: "Heu! App",
    location: "Global",
    modules: [
      "All-in-One Card Manager",
      "Geolocation Deal Finder",
      "Smart Offer Reminders",
    ],
    expertise: [
      "Fintech Mobile Security",
      "Location-Triggered Notifications",
      "Personalized Savings UI",
      "Card Perk Indexing",
    ],
    categories: ["mobile", "uiux"],
    artClass: "art-heu",
    variant: "heu",
    overview:
      "Heu! is a smart discount and benefit management application designed to simplify how users discover and redeem credit card perks across dining, shopping, and lifestyle outlets.",
    challenge:
      "Cardholders rarely knew which nearby restaurants or retailers matched their active bank rewards and cashback tiers—leaving valuable savings unused.",
    solution:
      "Designed a personalized wallet UX surfacing nearby offers by geolocation, card-matched savings totals, expiration reminders, and encrypted card storage.",
    outcome: "+62% Perk Discovery · Seamless Card Linking",
    features: [
      {
        title: "All-in-One Card Manager",
        description:
          "Organize bank credit cards, loyalty memberships, and reward tiers securely in one hub.",
      },
      {
        title: "Real-Time Discount Alerts",
        description:
          "Proximity notifications alert members when stepping near participating outlets and venues.",
      },
      {
        title: "Smart Expiry Reminders",
        description:
          "Proactive nudges surface expiring cashback perks before monthly windows close.",
      },
      {
        title: "Personalized Savings Dashboard",
        description:
          "Clear tracking of total savings unlocked, active cards, and outlet availability.",
      },
    ],
    impactStats: [
      { value: "+62%", label: "Increase in active perk discovery" },
      { value: "AES", label: "Industry-standard security & privacy" },
      { value: "2 OS", label: "Unified iOS & Android delivery" },
    ],
    stack: ["PHP", "iOS & Android", "Geolocation APIs", "Brand UI System"],
    href: "/case-studies/heu",
  },
  {
    id: "peeq",
    number: "04",
    title: "PEEQ® Hub",
    headline:
      "Emotional intelligence & coaching platform uniting cohorts, messaging & structured courses.",
    domain: "EdTech & Coaching Community",
    client: "PEEQ®",
    location: "Australia",
    modules: [
      "Community Engagement Module",
      "1-on-1 & Group Messaging",
      "Coach Onboarding & LMS",
    ],
    expertise: [
      "Laravel Web Development",
      "UX/UI Dashboard Optimization",
      "Learning Management Systems",
      "OTP Verified Onboarding",
    ],
    categories: ["web", "mobile", "uiux"],
    artClass: "art-peeq",
    variant: "peeq",
    overview:
      "PEEQ® is a Laravel-based digital platform revolutionizing how professionals strengthen emotional intelligence and collaborate with expert coaches across structured learning journeys.",
    challenge:
      "Corporate cohorts required structured learning journeys, OTP-verified coach onboarding, live messaging, and multi-role dashboards across web and mobile.",
    solution:
      "Built a scalable Laravel web platform and mobile companion featuring interactive community discussions, real-time 1-on-1/group chat, course scheduling, and role-specific dashboards.",
    outcome: "88% Cohort Engagement · Global Enterprise Rollout",
    features: [
      {
        title: "Interactive Community Feed",
        description:
          "Cohort posts, threaded comments, and peer reflections encouraging daily emotional intelligence growth.",
      },
      {
        title: "1-on-1 & Cohort Chat",
        description:
          "Integrated messaging keeping coaches and learners connected between scheduled workshops.",
      },
      {
        title: "OTP-Verified Coach Onboarding",
        description:
          "Streamlined registration with OTP Service API validation and rich credential profiles.",
      },
      {
        title: "Role-Specific LMS Dashboards",
        description:
          "Tailored control panels for coaches, learners, and enterprise administrators.",
      },
    ],
    impactStats: [
      { value: "88%", label: "Cohort participation across active tracks" },
      { value: "3 Roles", label: "Learner, coach & admin workspaces" },
      { value: "AU+", label: "Launched in Australia for global teams" },
    ],
    stack: ["PHP / Laravel", "OTP Service API", "iOS & Android", "UI/UX Design"],
    href: "/case-studies/peeq",
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudyItem | undefined {
  return CASE_STUDIES.find((item) => item.id === slug);
}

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
