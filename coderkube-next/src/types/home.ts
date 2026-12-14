import type { LucideIconName } from "./site";

export interface HeroHeadlineSlide {
  word: string;
  subtitle: string;
}

export interface HeroExpertiseItem {
  id: "web" | "mobile" | "commerce" | "design";
  number: string;
  label: string;
  title: string;
  description: string;
  checks: string[];
}

export interface BentoBadgeCard {
  id: string;
  className: string;
  tags: string[];
  metric?: string;
  title?: string;
  subtitle?: string;
  description: string;
  icon?: LucideIconName;
  stars?: number;
  pills?: string[];
  hasOrbitGraphic?: boolean;
  hasRuler?: boolean;
}

export type HomeProjectCategory = "all" | "mobile" | "web" | "uiux";

export interface HomeWorkProject {
  id: string;
  cardClass: "c1" | "c2" | "c3" | "c4";
  number: string;
  categoryLabel: string;
  categories: Exclude<HomeProjectCategory, "all">[];
  href: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  mockVariant: "lynk" | "heu" | "acai" | "peeq";
}

export interface ServiceItem {
  name: string;
  tag: string;
  tint: string;
  briefCategory: string;
  description: string;
  icon: LucideIconName;
  deliverables: string[];
}

export type StackCategoryKey =
  | "Frontend"
  | "Backend"
  | "Mobile"
  | "Design"
  | "DevOps & Cloud";

export interface StackTechnology {
  name: string;
  abbr: string;
  role: string;
}

export interface StackCategory {
  description: string;
  items: StackTechnology[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: LucideIconName;
  deliverables: string[];
}

export type ReviewPlatform = "Upwork" | "Google";

export interface ClientReview {
  quote: string;
  author: string;
  platform: ReviewPlatform;
}

export interface FaqItem {
  question: string;
  answer: string;
  defaultOpen?: boolean;
}
