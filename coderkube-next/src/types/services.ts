import type { LucideIconName } from "./site";

export type ServiceDomainCategory =
  | "all"
  | "engineering"
  | "design-mobile"
  | "growth-ops";

export interface ServiceOfferingDetail {
  id: string;
  number: string;
  title: string;
  eyebrow: string;
  category: Exclude<ServiceDomainCategory, "all">;
  icon: LucideIconName;
  briefCategory: string;
  tagline: string;
  summary: string;
  capabilities: string[];
  technologies: string[];
  outcomeStat: string;
  outcomeLabel: string;
}

export interface ServiceHeroDiscipline {
  index: string;
  targetId: string;
  icon: LucideIconName;
  title: string;
  detail: string;
}

export interface DeliveryAssurancePillar {
  number: string;
  icon: LucideIconName;
  title: string;
  description: string;
  checklist: string[];
}

export interface ServiceDetailSupplement {
  idealFor: string[];
  process: Array<{ title: string; detail: string }>;
  faqs: Array<{ question: string; answer: string }>;
}
