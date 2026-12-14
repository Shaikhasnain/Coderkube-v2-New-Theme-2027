import type {
  BentoBadgeCard,
  ClientReview,
  FaqItem,
  HeroExpertiseItem,
  HeroHeadlineSlide,
  HomeWorkProject,
  ProcessStep,
  ServiceItem,
  StackCategory,
  StackCategoryKey,
} from "@/types/home";
import type { AchievementMetric } from "@/types/site";

export const HERO_SLIDES: HeroHeadlineSlide[] = [
  {
    word: "CRAFT/",
    subtitle:
      "Professional web development solutions designed to elevate your online presence and drive results.",
  },
  {
    word: "MOBILE/",
    subtitle:
      "Custom mobile app development for iOS and Android to engage users and grow your business.",
  },
  {
    word: "DESIGN/",
    subtitle:
      "User-focused UI/UX designs that enhance usability and leave a lasting impression.",
  },
  {
    word: "GROWTH/",
    subtitle:
      "Strategic digital marketing services to boost visibility, engagement, and conversions.",
  },
];

export const HERO_EXPERTISE: HeroExpertiseItem[] = [
  {
    id: "web",
    number: "01",
    label: "Web & WordPress",
    title: "WordPress & web systems",
    description:
      "Custom WordPress, PHP/Laravel, and React web platforms engineered for speed, clarity, and scale.",
    checks: [
      "Theme development",
      "Template websites",
      "E-commerce websites",
      "Plugin development",
      "Custom solutions",
      "Multisite setup",
    ],
  },
  {
    id: "mobile",
    number: "02",
    label: "Mobile Apps",
    title: "Mobile app development",
    description:
      "Native iOS & Android apps and cross-platform Flutter & React Native builds designed for retention.",
    checks: [
      "Native iOS (Swift)",
      "Native Android (Kotlin)",
      "Flutter apps",
      "React Native builds",
      "Hybrid solutions",
      "App Store launch",
    ],
  },
  {
    id: "commerce",
    number: "03",
    label: "Commerce & Webflow",
    title: "Shopify & Webflow stores",
    description:
      "High-converting direct-to-consumer stores, custom Shopify apps, and editorial Webflow builds.",
    checks: [
      "Shopify Plus themes",
      "Custom Shopify apps",
      "Webflow websites",
      "Store migrations",
      "Speed optimization",
      "Conversion SEO",
    ],
  },
  {
    id: "design",
    number: "04",
    label: "UI/UX & Cloud Ops",
    title: "Product design & delivery",
    description:
      "User-first UI/UX design systems paired with Agile engineering management and CI/CD cloud ops.",
    checks: [
      "Figma design systems",
      "Wireframes & prototypes",
      "Laravel & Node APIs",
      "Agile & Scrum sprints",
      "Docker & Kubernetes",
      "AWS, Azure & GCP",
    ],
  },
];

export const HOME_MANIFESTO_TEXT =
  "At CoderKube, we’re more than just a service provider, we’re your dedicated partner in bringing your digital visions to life. Specializing in web development, app development, and web design, we create state-of-the-art solutions that align with your goals.";

export const HOME_MANIFESTO_HIGHLIGHTS = new Set([
  "web",
  "development",
  "app",
  "design",
  "state-of-the-art",
  "solutions",
]);

export const BENTO_CARDS: BentoBadgeCard[] = [
  {
    id: "experience",
    className: "bt b1",
    tags: ["Experience", "Est. 2015"],
    metric: "10+",
    description:
      "years of excellence in design, development & digital innovation",
    hasOrbitGraphic: true,
  },
  {
    id: "track-record",
    className: "bt b2",
    tags: ["Track record"],
    metric: "2015",
    description: "Trusted IT experts & consultants since",
    hasRuler: true,
  },
  {
    id: "award",
    className: "bt b3",
    tags: ["Verified"],
    icon: "award",
    title: "Top Developer Award",
    description: "Clutch, 2019",
  },
  {
    id: "client-score",
    className: "bt b4",
    tags: ["Client score", "5.0 / 5"],
    stars: 5,
    description:
      "5 star rated on Clutch, Upwork, PeoplePerHour and SelectedFirms",
  },
  {
    id: "studio",
    className: "bt b5",
    tags: ["Full-stack studio"],
    title: "Web, mobile and design under one roof",
    description: "WordPress, PHP, JavaScript, iOS, Android, UI/UX and more",
    pills: ["WordPress", "PHP", "JS", "iOS", "Android", "UI/UX"],
  },
  {
    id: "global-delivery",
    className: "bt b6",
    tags: ["Global delivery"],
    icon: "globe",
    title: "Surat, India",
    description: "Working globally across US, UK, Europe & Australia",
  },
];

export const HOME_PROJECTS: HomeWorkProject[] = [
  {
    id: "lynk",
    cardClass: "c1",
    number: "(01)",
    categoryLabel: "Mobility",
    categories: ["mobile", "web"],
    href: "https://coderkube.com/case-studies/lynk/",
    title: "Lynk",
    subtitle: "Mobile Platform · React & Node.js",
    description:
      "Lynk Taxi Driver is an all-in-one app designed to help taxi drivers unlock earning opportunities and manage their day-to-day tasks efficiently with secure transactions and navigation.",
    tags: ["Android/IOS", "Node JS", "React JS", "WordPress"],
    mockVariant: "lynk",
  },
  {
    id: "heu",
    cardClass: "c2",
    number: "(02)",
    categoryLabel: "Lifestyle",
    categories: ["mobile", "uiux"],
    href: "https://coderkube.com/case-studies/heu/",
    title: "Heu",
    subtitle: "Geolocation Wallet · iOS / Android & PHP",
    description:
      "Heu! is a smart discount and benefit management application leveraging real-time geolocation and a unified digital wallet so users never miss out on card and lifestyle deals.",
    tags: ["Android/IOS", "PHP", "UI/UX Design"],
    mockVariant: "heu",
  },
  {
    id: "acai",
    cardClass: "c3",
    number: "(03)",
    categoryLabel: "Commerce",
    categories: ["web"],
    href: "https://coderkube.com/case-studies/acai-amsterdam/",
    title: "Acai Amsterdam",
    subtitle: "Shopify Storefront · Netherlands",
    description:
      "Acai Amsterdam is a health food store specializing in premium superfruits and supplements across the Netherlands, featuring seamless direct storefront ordering and delivery.",
    tags: ["Shopify", "E-Commerce"],
    mockVariant: "acai",
  },
  {
    id: "peeq",
    cardClass: "c4",
    number: "(04)",
    categoryLabel: "Coaching",
    categories: ["mobile", "web", "uiux"],
    href: "https://coderkube.com/case-studies/peeq/",
    title: "PEEQ",
    subtitle: "Laravel Platform · Mobile & UI/UX",
    description:
      "PEEQ® is a Laravel-based digital platform combining communication tools, tailored learning experiences, and an interactive coaching community for personal and professional growth.",
    tags: ["Android/IOS", "PHP / Laravel", "UI/UX Design"],
    mockVariant: "peeq",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    name: "WordPress Development",
    tag: "CMS & Platforms",
    tint: "#f4f5ff",
    briefCategory: "Digital Product",
    icon: "globe",
    description: "Custom WordPress solutions to power your online presence",
    deliverables: [
      "WordPress Theme Development",
      "WordPress Template Websites",
      "Ecommerce Website",
      "Plugin Development",
      "Custom WordPress Solutions",
      "Multisite Setup and Management",
      "Gutenberg Block Development",
      "WordPress Security & Maintenance",
      "WordPress Migration Services",
      "WordPress Website Development",
      "Website Development with Page Builders",
      "Site Speed Optimization",
    ],
  },
  {
    name: "PHP Development",
    tag: "Backend Engineering",
    tint: "#fff5f0",
    briefCategory: "Digital Product",
    icon: "server",
    description: "Custom PHP development that scales with your business",
    deliverables: [
      "Custom PHP Application Development",
      "CodeIgniter Development",
      "Laravel Development",
      "RESTful API Development",
      "Symfony Development",
      "CakePHP Development",
      "CRM/ERP Development",
      "Third-Party API Integration",
    ],
  },
  {
    name: "JS Development",
    tag: "Modern Web Apps",
    tint: "#f2f7f0",
    briefCategory: "Digital Product",
    icon: "code-2",
    description:
      "JavaScript development that drives dynamic, user-friendly web experiences",
    deliverables: [
      "React.js Development",
      "Angular Development",
      "Vue.js Development",
      "Node.js Development",
      "Express.js Development",
      "Next.js Development",
      "D3.js & Chart.js Development",
      "Frontend: HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "Nuxt.js",
      "Tailwind CSS",
      "Bootstrap",
      "Material-UI",
      "Webpack",
      "Vite",
      "Gulp",
    ],
  },
  {
    name: "Mobile App Development",
    tag: "iOS & Android",
    tint: "#f6f1ff",
    briefCategory: "Digital Product",
    icon: "smartphone",
    description: "Empowering your business with custom mobile solutions.",
    deliverables: [
      "Native iOS App Development",
      "Native Android App Development",
      "Flutter App Development",
      "React Native Development",
      "Hybrid App Development",
      "App Store Optimization (ASO)",
      "FlutterFlow App Development",
      "Swift (iOS)",
      "Kotlin (Android)",
      "Java (Android)",
      "Xcode",
      "Android Studio",
      "Firebase",
    ],
  },
  {
    name: "WebFlow Development",
    tag: "Visual Web",
    tint: "#fff9ec",
    briefCategory: "UI/UX Design",
    icon: "layout-template",
    description:
      "Webflow development that makes your website stand out and succeed",
    deliverables: [
      "Custom Webflow Website Design",
      "CMS Integration",
      "Webflow Ecommerce Development",
      "Responsive Design Optimization",
      "Webflow Maintenance & Support",
      "Webflow CMS Development",
    ],
  },
  {
    name: "Shopify Development",
    tag: "E-Commerce",
    tint: "#eff8fb",
    briefCategory: "E-commerce Development",
    icon: "shopping-bag",
    description: "From setup to success—your partner in Shopify development",
    deliverables: [
      "Shopify Theme Development",
      "Shopify Plus Development",
      "Custom App Development",
      "Shopify Store Setup & Migration",
      "Shopify Performance Optimization",
      "Shopify SEO Optimization",
      "Shopify Apps Integration and Development",
    ],
  },
  {
    name: "UI/UX",
    tag: "Product Design",
    tint: "#fff1f5",
    briefCategory: "UI/UX Design",
    icon: "pen-tool",
    description:
      "Turning your ideas into impactful designs and efficient developments.",
    deliverables: [
      "UI/UX Design",
      "Responsive (Mobile-Friendly) Design",
      "Wireframing & Prototyping",
      "Landing Page Design",
      "Website Redesign",
      "Branding & Visual Design",
      "Dashboard & Admin Panel Design",
      "Figma",
      "Canva",
      "Adobe XD",
      "Sketch",
      "Framer",
      "Adobe Illustrator",
      "Adobe Photoshop",
      "Adobe Indesign",
      "InVision",
      "Axure RP",
      "After Effects",
      "Lottie",
    ],
  },
  {
    name: "Business Development",
    tag: "Strategy & Growth",
    tint: "#f5f4f1",
    briefCategory: "SEO",
    icon: "briefcase",
    description:
      "Partnering for progress—driving your business development forward",
    deliverables: [
      "IT Consulting",
      "Business Analysis",
      "Requirement Gathering & Documentation",
      "Product Roadmap Development",
      "Market Research",
      "Proposal Writing & RFP Response",
      "Business Process Optimization",
      "Client Relationship Management",
      "Vendor & Partner Management",
    ],
  },
  {
    name: "Project Management",
    tag: "Delivery & Cloud",
    tint: "#f2f4ff",
    briefCategory: "Digital Product",
    icon: "layers",
    description: "Guiding projects to success with precision and expertise",
    deliverables: [
      "Agile and Scrum Implementation",
      "Waterfall Project Management",
      "Kanban Workflow Optimization",
      "Work Breakdown Structure (WBS) Creation",
      "Risk Management and Mitigation",
      "Resource Allocation and Scheduling",
      "Stakeholder Communication and Reporting",
      "Sprint Planning & Retrospective",
      "Change Management",
      "AWS",
      "Azure",
      "Google Cloud Platform (GCP)",
      "Jenkins",
      "GitHub Actions",
      "GitLab CI",
      "CircleCI",
      "Docker",
      "Kubernetes",
      "Prometheus",
      "Grafana",
      "New Relic",
    ],
  },
];

export const TECH_STACK: Record<StackCategoryKey, StackCategory> = {
  Frontend: {
    description:
      "Interfaces, component architectures & motion-first web experiences",
    items: [
      { name: "HTML5", abbr: "H5", role: "Semantic Markup" },
      { name: "CSS3", abbr: "C3", role: "Layout & Motion" },
      { name: "JavaScript (ES6+)", abbr: "JS", role: "Core Language" },
      { name: "React.js", abbr: "Re", role: "UI Library" },
      { name: "Angular", abbr: "Ng", role: "Enterprise SPA" },
      { name: "Vue.js", abbr: "Vu", role: "Progressive UI" },
      { name: "Next.js", abbr: "Nx", role: "SSR & Full-Stack" },
      { name: "Nuxt.js", abbr: "Nu", role: "Vue Meta-Framework" },
      { name: "Tailwind CSS", abbr: "Tw", role: "Utility Styling" },
      { name: "Bootstrap", abbr: "Bs", role: "UI Grid System" },
      { name: "Material-UI", abbr: "Mu", role: "Component Kit" },
      { name: "Webpack", abbr: "Wp", role: "Module Bundler" },
      { name: "Vite", abbr: "Vt", role: "Fast Build Tool" },
      { name: "Gulp", abbr: "Gp", role: "Task Runner" },
    ],
  },
  Backend: {
    description:
      "Scalable server architectures, APIs & commerce/CMS platforms",
    items: [
      { name: "PHP", abbr: "Ph", role: "Server Language" },
      { name: "Laravel", abbr: "Lv", role: "PHP Framework" },
      { name: "CodeIgniter", abbr: "CI", role: "Lightweight PHP" },
      { name: "Symfony", abbr: "Sy", role: "Enterprise PHP" },
      { name: "CakePHP", abbr: "Ck", role: "Rapid MVC" },
      { name: "Node.js", abbr: "Nd", role: "JS Runtime" },
      { name: "Express.js", abbr: "Ex", role: "API Server" },
      { name: "WordPress", abbr: "Wp", role: "CMS & Plugins" },
      { name: "Shopify", abbr: "Sh", role: "E-Commerce" },
      { name: "Webflow", abbr: "Wf", role: "Visual CMS" },
    ],
  },
  Mobile: {
    description: "Native iOS/Android & high-velocity cross-platform mobile apps",
    items: [
      { name: "Swift (iOS)", abbr: "Sw", role: "Native iOS" },
      { name: "Kotlin (Android)", abbr: "Kt", role: "Native Android" },
      { name: "Java (Android)", abbr: "Jv", role: "Android SDK" },
      { name: "Flutter", abbr: "Fl", role: "Cross-Platform" },
      { name: "React Native", abbr: "RN", role: "JS Mobile Apps" },
      { name: "FlutterFlow", abbr: "FF", role: "Visual Mobile" },
      { name: "Xcode", abbr: "Xc", role: "Apple IDE" },
      { name: "Android Studio", abbr: "AS", role: "Google IDE" },
      { name: "Firebase", abbr: "Fb", role: "Realtime & Auth" },
    ],
  },
  Design: {
    description: "Wireframes, design systems, brand identity & interactive motion",
    items: [
      { name: "Figma", abbr: "Fg", role: "UI & Systems" },
      { name: "Canva", abbr: "Cv", role: "Brand Assets" },
      { name: "Adobe XD", abbr: "Xd", role: "Prototyping" },
      { name: "Sketch", abbr: "Sk", role: "Interface Design" },
      { name: "Framer", abbr: "Fr", role: "Interactive Web" },
      { name: "Adobe Illustrator", abbr: "Ai", role: "Vector & Brand" },
      { name: "Adobe Photoshop", abbr: "Ps", role: "Visual Editing" },
      { name: "Adobe Indesign", abbr: "Id", role: "Editorial Layout" },
      { name: "InVision", abbr: "Iv", role: "Design Handoff" },
      { name: "Axure RP", abbr: "Ax", role: "UX Wireframes" },
      { name: "After Effects", abbr: "Ae", role: "Motion Graphics" },
      { name: "Lottie", abbr: "Lt", role: "Web Animations" },
    ],
  },
  "DevOps & Cloud": {
    description:
      "Cloud infrastructure, CI/CD pipelines, containers & observability",
    items: [
      { name: "AWS", abbr: "AW", role: "Cloud Platform" },
      { name: "Azure", abbr: "Az", role: "Microsoft Cloud" },
      { name: "Google Cloud Platform (GCP)", abbr: "GC", role: "Google Cloud" },
      { name: "Jenkins", abbr: "Jk", role: "Automation CI" },
      { name: "GitHub Actions", abbr: "GA", role: "Workflow CI/CD" },
      { name: "GitLab CI", abbr: "GL", role: "Pipeline Runner" },
      { name: "CircleCI", abbr: "CC", role: "Continuous Build" },
      { name: "Docker", abbr: "Dk", role: "Containers" },
      { name: "Kubernetes", abbr: "K8", role: "Orchestration" },
      { name: "Prometheus", abbr: "Pr", role: "Metrics Engine" },
      { name: "Grafana", abbr: "Gf", role: "Dashboards" },
      { name: "New Relic", abbr: "NR", role: "APM Monitoring" },
    ],
  },
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    description:
      "We begin with IT consulting, business analysis and market research, then document every requirement.",
    icon: "compass",
    deliverables: [
      "Business Analysis",
      "Requirement Gathering",
      "Market Research",
      "Product Roadmap",
    ],
  },
  {
    number: "02",
    title: "Design",
    description:
      "Wireframes and prototypes turn the plan into interfaces people understand at a glance.",
    icon: "pen-tool",
    deliverables: [
      "UI/UX Design",
      "Wireframing & Prototyping",
      "Branding & Visual Design",
    ],
  },
  {
    number: "03",
    title: "Build",
    description:
      "Agile sprints deliver WordPress, PHP, JS, Shopify, Webflow and mobile builds in steady steps.",
    icon: "code-2",
    deliverables: ["Agile and Scrum", "Sprint Planning", "Risk Management"],
  },
  {
    number: "04",
    title: "Test",
    description:
      "Our quality assurance team checks every release before it reaches your users.",
    icon: "shield-check",
    deliverables: [
      "Quality Assurance",
      "Site Speed Optimization",
      "Security",
    ],
  },
  {
    number: "05",
    title: "Launch & grow",
    description:
      "We go live, then keep supporting, maintaining and promoting your product.",
    icon: "rocket",
    deliverables: [
      "Support & Maintenance",
      "Digital Marketing",
      "SEO",
    ],
  },
];

export const HOME_ACHIEVEMENTS: AchievementMetric[] = [
  {
    value: 500,
    suffix: "+",
    tag: "2015 — 2026",
    title: "Projects Done",
    description:
      "Web platforms, mobile apps, e-commerce storefronts & custom systems shipped globally since 2015.",
  },
  {
    value: 100,
    suffix: "K+",
    tag: "10+ Years",
    title: "Cups of Coffee",
    description:
      "Over a decade of design critiques, sprint reviews, performance tuning & on-time product launches.",
  },
  {
    value: 300,
    suffix: "+",
    tag: "5★ Rated Globally",
    title: "Satisfied Clients",
    description:
      "Long-term engineering partnerships across the US, UK, Europe, Australia & Asia.",
  },
  {
    value: 50,
    suffix: "+",
    tag: "Surat HQ",
    title: "Working Strength",
    description:
      "Senior developers, UI/UX designers, QA engineers & project managers collaborating under one roof.",
  },
];

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    quote:
      "I started working with them a few months ago and can say that they are truly fantastic at their job. They are polite, friendly, very helpful and super professional. They are always able to please my IT needs and I can recommend them without hesitation. Thank you again for your great work and looking forward to future projects with you. Best regards",
    author: "Manuel Roessler",
    platform: "Upwork",
  },
  {
    quote:
      "Rock solid and simply the best developers on PHP and beyond!! CoderKube and their team always deliver first class work and in unbelievable quick time. Looking forward to next project with them!! Can highly recommend these guys, you won’t be disappointed! A Superb service.",
    author: "Justin S.",
    platform: "Upwork",
  },
  {
    quote:
      "I had a great experience working with a freelancer from the Upwork community. They were incredibly professional, attentive, and delivered exceptional results. From the start, they demonstrated excellent communication skills, understanding my project requirements and objectives with ease. I highly recommend this freelancer to anyone looking for top-notch services on Upwork.",
    author: "Rubia Moes",
    platform: "Google",
  },
  {
    quote:
      "Great company to work with. They have supported a number of projects now and I can highly recommend them. Their attention to detail, excellent communication, and flexibility makes them a stand out a developer.",
    author: "Tim’s Digital",
    platform: "Google",
  },
  {
    quote:
      "Great team. They know exactly what they are doing. Support is also great. I am very satisfied about the result. Thank you, Moin. We will work again for the next job.",
    author: "Huseyin Talebe",
    platform: "Google",
  },
  {
    quote:
      "They are at their best when you feel you are lost! I came to them with a website needing work and a limited budget. They understood my anxiety and got right to work. They completed a lengthy list of areas needed to be fixed on the site and provided me with a VERY easy payment system.",
    author: "Gregory Solowsky",
    platform: "Google",
  },
  {
    quote:
      "I have worked with CoderKube on a number of projects over the past 18 months and had an excellent client experience. They are always precise in defining the brief and working quickly and efficiently to produce the desired result. I can thoroughly recommend them for both building a new site and also maintaining and upgrading existing pages.",
    author: "Jonathan Barber",
    platform: "Google",
  },
  {
    quote:
      "Adnan and the team at CoderKube have always been very professional and delivered a great service, with prompt responses and excellent communication. I have used them for several years now and they are my first call when I have any web or technology development needs. 5 Star service - highly recommended.",
    author: "Miles Timothy",
    platform: "Google",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What services does CoderKube offer?",
    answer:
      "Web development (WordPress, PHP, JavaScript, Webflow and Shopify), mobile app development for iOS and Android, UI/UX design, digital marketing, business development, project management, quality assurance, and support & maintenance.",
    defaultOpen: true,
  },
  {
    question: "Which technologies do you work with?",
    answer:
      "React.js, Angular, Vue.js, Next.js, Node.js, Laravel, Symfony, Flutter, React Native, Swift and Kotlin, among others. The full list is in the tools section above.",
  },
  {
    question: "Can you build both iOS and Android apps?",
    answer:
      "Yes. We build native iOS and Android apps, and also work with Flutter, React Native, FlutterFlow and hybrid approaches.",
  },
  {
    question: "Do you support projects after launch?",
    answer:
      "Yes. Support & maintenance is one of our services, including WordPress security and maintenance and site speed optimization.",
  },
  {
    question: "How long have you been in business?",
    answer:
      "We have been trusted IT experts and consultants since 2015, with 10+ years of experience. In 2019 we received the Top Developer Award from Clutch.",
  },
  {
    question: "How do I start a project?",
    answer:
      "Build your brief below, use the contact form, or message us on WhatsApp. Our office is in Adajan, Surat, and we work with clients globally.",
  },
];

export const BRIEF_SERVICE_OPTIONS = [
  "UI/UX Design",
  "E-commerce Development",
  "Digital Product",
  "SEO",
];

export const BRIEF_TIMELINE_OPTIONS = [
  "As soon as possible",
  "In 1–3 months",
  "Just exploring",
];
