import type { LucideIconName } from "@/types/site";

export interface ContactChannel {
  number: string;
  icon: LucideIconName;
  label: string;
  value: string;
  hint: string;
  href: string;
  external?: boolean;
}

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    number: "01",
    icon: "smartphone",
    label: "Give Us A Call",
    value: "+91 89516 45105",
    hint: "Direct studio & WhatsApp business line · IST business hours",
    href: "tel:+918951645105",
  },
  {
    number: "02",
    icon: "globe",
    label: "WhatsApp / Quick Chat",
    value: "Message CoderKube",
    hint: "Fast scoping chat for new web, mobile, and design briefs",
    href: "https://wa.me/918951645105",
    external: true,
  },
  {
    number: "03",
    icon: "compass",
    label: "Visit Surat HQ",
    value: "404, Green Atria, Adajan",
    hint: "Above United Green Hospital, Anand Mahal Rd, Surat, GJ 395009",
    href: "https://maps.app.goo.gl/8RHWN5LhinXGBLXw9",
    external: true,
  },
  {
    number: "04",
    icon: "rocket",
    label: "Australia Desk",
    value: "CoderKube Australia",
    hint: "Dedicated collaboration window for ANZ startups & agencies",
    href: "https://coderkube.com/australia/",
    external: true,
  },
];

export const INQUIRY_SERVICES = [
  "Web Development",
  "UI/UX Design",
  "Mobile Apps",
  "Shopify / E-Commerce",
  "Laravel / PHP / React",
  "SEO & Digital Marketing",
];

export const INQUIRY_BUDGETS = [
  "Under $5k",
  "$5k – $15k",
  "$15k – $40k",
  "Ongoing Retainer",
];
