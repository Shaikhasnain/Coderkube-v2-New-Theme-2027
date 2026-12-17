import type {
  ClientLogoItem,
  FooterColumn,
  NavLinkItem,
  PageRouteKey,
  RailSectionTarget,
  RatingPlatform,
  TimezoneCity,
} from "@/types/site";
import { SERVICE_OFFERINGS } from "@/data/services";

export const SERVICES_NAV_SUBITEMS = SERVICE_OFFERINGS.map((service) => ({
  number: service.number,
  label: service.title,
  description: service.eyebrow,
  href: `/services/${service.id}`,
  icon: service.icon,
}));

export const HEADER_NAV_LINKS: NavLinkItem[] = [
  { label: "Home", href: "/", routeKey: "home" },
  { label: "Company", href: "/company", routeKey: "company" },
  { label: "Portfolio", href: "/portfolio", routeKey: "portfolio" },
  { label: "Case Studies", href: "/case-studies", routeKey: "case-studies" },
  {
    label: "Services",
    href: "/services",
    routeKey: "services",
    subItems: SERVICES_NAV_SUBITEMS,
  },
  { label: "Career", href: "/career", routeKey: "career" },
  { label: "Blogs", href: "/blogs", routeKey: "blogs" },
  { label: "Contact Us", href: "/contact-us", routeKey: "contact-us" },
];

export function getNavLinks(): NavLinkItem[] {
  return HEADER_NAV_LINKS;
}

export function getMobileLinks(route: PageRouteKey): NavLinkItem[] {
  const quoteHref = route === "home" ? "#quote" : "/#quote";
  return [...HEADER_NAV_LINKS, { label: "Get a quote", href: quoteHref }];
}

export const RATING_PLATFORMS: RatingPlatform[] = [
  {
    name: "Clutch",
    href: "https://clutch.co/profile/coderkube-technologies#reviews",
    stars: 5,
  },
  {
    name: "Upwork",
    href: "https://www.upwork.com/agencies/coderkube/",
    stars: 5,
  },
  {
    name: "PeoplePerHour",
    href: "https://www.peopleperhour.com/freelancer/technology-programming/coderkube_technologies-technologies-uk-s-no-1-wordpress-magento-php-zxqynn",
    stars: 5,
  },
  {
    name: "SelectedFirms",
    href: "https://selectedfirms.co/agency/coderkube-technologies",
    stars: 5,
  },
];

export const STUDIO_TIMEZONES: TimezoneCity[] = [
  { cityLabel: "Surat HQ · IST", timezone: "Asia/Kolkata", isPrimary: true },
  { cityLabel: "London · GMT", timezone: "Europe/London" },
  { cityLabel: "New York · EST", timezone: "America/New_York" },
  { cityLabel: "Sydney · AEDT", timezone: "Australia/Sydney" },
];

export const CLIENT_NAMES: string[] = [
  "Shahbandr",
  "Alder",
  "Alto",
  "Autohelp",
  "Connectfully",
  "Diamond Emporium",
  "Doran Estates",
  "Fortress",
  "Girl Environment",
  "Lindelli",
  "Memo",
  "Peeq",
];

export const CLIENT_LOGOS: ClientLogoItem[] = [
  { id: "shahbandr", name: "Shahbandr", sector: "E-Commerce", shape: "cube" },
  { id: "alder", name: "Alder", sector: "PropTech", shape: "prism" },
  { id: "alto", name: "Alto", sector: "SaaS Suite", shape: "ring" },
  { id: "autohelp", name: "Autohelp", sector: "Mobility", shape: "hex" },
  { id: "connectfully", name: "Connectfully", sector: "Cloud Voice", shape: "grid" },
  { id: "diamond-emporium", name: "Diamond Emporium", sector: "Luxury Retail", shape: "spark" },
  { id: "doran-estates", name: "Doran Estates", sector: "Real Estate", shape: "prism" },
  { id: "fortress", name: "Fortress", sector: "FinTech", shape: "hex" },
  { id: "girl-environment", name: "Girl Environment", sector: "CleanTech", shape: "ring" },
  { id: "lindelli", name: "Lindelli", sector: "Architecture", shape: "grid" },
  { id: "memo", name: "Memo", sector: "Workspace", shape: "cube" },
  { id: "peeq", name: "Peeq", sector: "EdTech", shape: "spark" },
  { id: "lynk", name: "Lynk", sector: "Social Mobile", shape: "ring" },
  { id: "heu", name: "Heu", sector: "Geo Wallet", shape: "cube" },
  { id: "acai-amsterdam", name: "Acai Amsterdam", sector: "Hospitality", shape: "spark" },
  { id: "cleveredge", name: "CleverEdge", sector: "Digital Agency", shape: "prism" },
  { id: "masedigital", name: "MASEDigital", sector: "Growth Tech", shape: "grid" },
  { id: "workroom", name: "Workroom", sector: "Enterprise", shape: "hex" },
];

export const HOME_TOP_MARQUEE = [
  { text: "Design", filled: true },
  { text: "Development", filled: false },
  { text: "Digital innovation", filled: true },
  { text: "10+ years of excellence", filled: false },
];

export const CLOSING_DARK_MARQUEE = [
  { text: "Success. Transforming Ideas into Digital Success.", filled: true },
  { text: "Collaborate with us.", filled: false },
  { text: "Reliable Partners in Your Digital Journey.", filled: true },
  { text: "Collaborate with us.", filled: false },
];

export const RAIL_SECTIONS: Record<PageRouteKey, RailSectionTarget[]> = {
  home: [
    { id: "top", label: "Intro" },
    { id: "about", label: "About" },
    { id: "why", label: "Why us" },
    { id: "work", label: "Work" },
    { id: "services", label: "Services" },
    { id: "stack", label: "Tools" },
    { id: "process", label: "Process" },
    { id: "stats", label: "Numbers" },
    { id: "reviews", label: "Reviews" },
    { id: "faq", label: "FAQ" },
    { id: "quote", label: "Brief" },
    { id: "contact", label: "Contact" },
  ],
  company: [
    { id: "top", label: "Company" },
    { id: "story", label: "Story" },
    { id: "vision", label: "Vision" },
    { id: "pillars", label: "Why Us" },
    { id: "studio", label: "Studio" },
    { id: "way", label: "Work Way" },
    { id: "numbers", label: "Numbers" },
    { id: "contact", label: "Contact" },
  ],
  australia: [
    { id: "top", label: "Australia" },
    { id: "advisor", label: "Advisor" },
    { id: "workflow", label: "Process" },
    { id: "capabilities", label: "Capabilities" },
    { id: "numbers", label: "Numbers" },
    { id: "discovery-call", label: "Schedule" },
    { id: "contact", label: "Contact" },
  ],
  portfolio: [
    { id: "top", label: "Portfolio" },
    { id: "work", label: "Projects" },
    { id: "craft", label: "Craft" },
    { id: "contact", label: "Contact" },
  ],
  "case-studies": [
    { id: "top", label: "Studies" },
    { id: "cases", label: "Stories" },
    { id: "impact", label: "Outcomes" },
    { id: "contact", label: "Contact" },
  ],
  services: [
    { id: "top", label: "Services" },
    { id: "capabilities", label: "Core Scope" },
    { id: "assurance", label: "Delivery" },
    { id: "numbers", label: "Numbers" },
    { id: "contact", label: "Contact" },
  ],
  career: [
    { id: "top", label: "Career" },
    { id: "openings", label: "Openings" },
    { id: "culture", label: "Culture" },
    { id: "hiring", label: "Hiring" },
    { id: "numbers", label: "Scale" },
    { id: "contact", label: "Contact" },
  ],
  blogs: [
    { id: "top", label: "Blogs" },
    { id: "articles", label: "Articles" },
    { id: "topics", label: "Focus" },
    { id: "contact", label: "Contact" },
  ],
  "contact-us": [
    { id: "top", label: "Contact" },
    { id: "inquiry", label: "Brief" },
    { id: "studios", label: "Studios" },
    { id: "contact", label: "CTA" },
  ],
  "hire-developers": [
    { id: "top", label: "Hire Team" },
    { id: "tracks", label: "Developers" },
    { id: "models", label: "Engagement" },
    { id: "contact", label: "Contact" },
  ],
  "privacy-policy": [
    { id: "top", label: "Privacy" },
    { id: "document", label: "Policy" },
    { id: "contact", label: "Contact" },
  ],
  "terms-and-conditions": [
    { id: "top", label: "Terms" },
    { id: "document", label: "Agreement" },
    { id: "contact", label: "Contact" },
  ],
  "site-map": [
    { id: "top", label: "Directory" },
    { id: "routes", label: "All Pages" },
    { id: "contact", label: "Contact" },
  ],
};

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: "Quick links",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/company" },
      { label: "Australia Partner", href: "/australia" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Services", href: "/services" },
      { label: "Hire Developers", href: "/hire-developers" },
      { label: "Career", href: "/career" },
      { label: "Blogs", href: "/blogs" },
      { label: "Contact Us", href: "/contact-us" },
    ],
  },
  {
    heading: "Our Products",
    links: [
      {
        label: "WordPress",
        href: "https://themeforest.net/user/thunderthemes/portfolio",
        external: true,
      },
      {
        label: "Behance",
        href: "https://www.behance.net/info5930cbe5",
        external: true,
      },
      {
        label: "Dribbble",
        href: "https://dribbble.com/CoderKube_Technologies",
        external: true,
      },
    ],
  },
  {
    heading: "Social links",
    links: [
      {
        label: "Facebook",
        href: "https://www.facebook.com/CoderKube",
        external: true,
      },
      {
        label: "Instagram",
        href: "https://www.instagram.com/coderkubetechnologies/",
        external: true,
      },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/company/coderkube-technologies/",
        external: true,
      },
      {
        label: "X",
        href: "https://twitter.com/coderkube",
        external: true,
      },
      {
        label: "WhatsApp",
        href: "https://wa.me/918951645105",
        external: true,
      },
    ],
  },
];

export const OFFICE_ADDRESS = {
  company: "CoderKube Technologies",
  street:
    "404, Green Atria, Above United Green Hospital, Anand Mahal Road, Adajan, Surat, Gujarat 395009",
  directionsHref: "https://maps.app.goo.gl/8RHWN5LhinXGBLXw9",
  australiaHref: "/australia",
};

export const LEGAL_LINKS = [
  {
    label: "Sitemap",
    href: "/site-map",
  },
  {
    label: "Terms and Conditions",
    href: "/terms-and-conditions",
  },
  {
    label: "Privacy Policy",
    href: "/privacy-policy",
  },
];
