import type { LucideIconName } from "./site";

export type CareerRoleCategory =
  | "all"
  | "engineering"
  | "management"
  | "business-marketing";

export interface CareerRole {
  id: string;
  number: string;
  title: string;
  category: Exclude<CareerRoleCategory, "all">;
  department: string;
  experience: string;
  employmentType: string;
  levels: string[];
  location: string;
  summary: string;
  responsibilities: string[];
  skills: string[];
  applyHref: string;
}

export interface CareerPerk {
  number: string;
  icon: LucideIconName;
  title: string;
  description: string;
  tag: string;
}

export interface HiringStage {
  number: string;
  icon: LucideIconName;
  title: string;
  duration: string;
  description: string;
}
