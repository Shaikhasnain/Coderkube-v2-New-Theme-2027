import type { LucideIconName } from "./site";

export interface ApertureDiscipline {
  index: string;
  icon: LucideIconName;
  title: string;
  detail: string;
}

export interface StoryCommitment {
  label: string;
  value: string;
}

export type VisionMissionMode = "vision" | "mission";

export interface VisionMissionPole {
  mode: VisionMissionMode;
  kicker: string;
  icon: LucideIconName;
  quote: string;
  signals: string[];
}

export type PillarCategory = "all" | "approach" | "engineering" | "growth";

export interface CompanyPillar {
  category: Exclude<PillarCategory, "all">;
  icon: LucideIconName;
  title: string;
  description: string;
}

export interface TimelineMilestone {
  year: string;
  title: string;
  description: string;
  accent?: boolean;
}

export interface WayPrinciple {
  id: "client-first" | "agile" | "tech" | "qa" | "partnerships";
  index: string;
  shortLabel: string;
  tag: string;
  outcome: string;
  title: string;
  description: string;
}
