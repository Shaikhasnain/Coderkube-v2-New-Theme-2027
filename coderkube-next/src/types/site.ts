export type PageRouteKey =
  | "home"
  | "company"
  | "australia"
  | "portfolio"
  | "case-studies"
  | "services"
  | "hire-developers"
  | "career"
  | "blogs"
  | "contact-us"
  | "privacy-policy"
  | "terms-and-conditions"
  | "site-map";

export type LucideIconName =
  | "arrow-right"
  | "arrow-left"
  | "arrow-down"
  | "arrow-up"
  | "arrow-up-right"
  | "chevron-down"
  | "calendar"
  | "mail"
  | "phone"
  | "cpu"
  | "linkedin"
  | "menu"
  | "x"
  | "star"
  | "plus"
  | "check"
  | "copy"
  | "award"
  | "globe"
  | "server"
  | "code-2"
  | "smartphone"
  | "layout-template"
  | "shopping-bag"
  | "pen-tool"
  | "briefcase"
  | "layers"
  | "layout-grid"
  | "compass"
  | "shield-check"
  | "rocket"
  | "users"
  | "sparkles"
  | "clock"
  | "heart"
  | "trending-up"
  | "wallet";

export interface NavSubItem {
  number: string;
  label: string;
  description: string;
  href: string;
  icon: LucideIconName;
}

export interface NavLinkItem {
  label: string;
  href: string;
  routeKey?: PageRouteKey;
  subItems?: NavSubItem[];
}

export interface RatingPlatform {
  name: string;
  href: string;
  stars: number;
}

export interface TimezoneCity {
  cityLabel: string;
  timezone: string;
  isPrimary?: boolean;
}

export interface RailSectionTarget {
  id: string;
  label: string;
}

export interface AchievementMetric {
  value: number;
  suffix: string;
  tag: string;
  title: string;
  description: string;
}

export interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface FooterColumn {
  heading: string;
  links: FooterLink[];
}

export type ClientMarkShape =
  | "cube"
  | "ring"
  | "prism"
  | "spark"
  | "hex"
  | "grid";

export interface ClientLogoItem {
  id: string;
  name: string;
  sector: string;
  shape: ClientMarkShape;
}
