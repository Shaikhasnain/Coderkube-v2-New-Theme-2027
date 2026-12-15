import type { LucideIconName } from "./site";

export interface AdvisorChannel {
  label: string;
  value: string;
  href: string;
  icon: LucideIconName;
  external?: boolean;
}

export interface AustraliaWorkflowStep {
  number: string;
  title: string;
  phase: string;
  icon: LucideIconName;
  description: string;
  outcome: string;
}

export interface AustraliaCapability {
  number: string;
  title: string;
  tag: string;
  icon: LucideIconName;
  description: string;
  targetHref: string;
}
