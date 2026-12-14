import type { LucideIconName } from "./site";

export type WorkFilterKey = "all" | "mobile" | "web" | "uiux";

export interface WorkGalleryProject {
  id: string;
  domId: string;
  artClass: "art-lynk" | "art-heu" | "art-acai" | "art-peeq";
  variant: "lynk" | "heu" | "acai" | "peeq";
  number: string;
  kind: string;
  categories: Exclude<WorkFilterKey, "all">[];
  href: string;
  ariaLabel: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
}

export interface BuildCraftStep {
  number: string;
  icon: LucideIconName;
  title: string;
  description: string;
}
