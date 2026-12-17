export interface LegalSection {
  id: string;
  number: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LegalDocumentData {
  slug: "privacy-policy" | "terms-and-conditions";
  routeKey: "privacy-policy" | "terms-and-conditions";
  eyebrow: string;
  title: string;
  subtitle: string;
  effectiveDate: string;
  sections: LegalSection[];
}

export const PRIVACY_POLICY_DOC: LegalDocumentData = {
  slug: "privacy-policy",
  routeKey: "privacy-policy",
  eyebrow: "Data Protection & Privacy",
  title: "Privacy Policy",
  subtitle:
    "How CoderKube Technologies collects, processes, protects, and respects the personal and project information you share with us.",
  effectiveDate: "Updated January 2026",
  sections: [
    {
      id: "information-collected",
      number: "01",
      heading: "Information We Collect",
      paragraphs: [
        "When you submit an inquiry brief, schedule an advisory consultation, or apply for an open role at CoderKube Technologies, we collect only the details necessary to respond effectively and deliver requested services.",
      ],
      bullets: [
        "Contact details such as your full name, work email address, company name, and phone number.",
        "Project scope inputs including service selections, estimated budgets, timelines, and technical briefs.",
        "Basic technical diagnostics such as browser viewport dimensions and anonymised page navigation telemetry.",
      ],
    },
    {
      id: "how-we-use-info",
      number: "02",
      heading: "How We Use Your Information",
      paragraphs: [
        "Information shared with our Surat headquarters or Australia advisory desk is used strictly for legitimate business communication, project scoping, recruitment review, and improving our digital platform.",
      ],
      bullets: [
        "Preparing tailored engineering proposals, technical estimates, and NDA-protected architecture scoping.",
        "Coordinating scheduled meetings across IST, AEDT, GMT, and EST time zones.",
        "Evaluating candidate portfolios and applications submitted through our Career portal.",
      ],
    },
    {
      id: "confidentiality-ndas",
      number: "03",
      heading: "Confidentiality & Non-Disclosure",
      paragraphs: [
        "We treat client product roadmaps, credentials, source code repositories, and commercial briefs as strictly confidential. Mutual Non-Disclosure Agreements (NDAs) are available prior to detailed technical discovery upon request.",
        "CoderKube Technologies never sells, rents, or distributes client contact data or proprietary specifications to third-party brokers.",
      ],
    },
    {
      id: "security-retention",
      number: "04",
      heading: "Data Security & Retention",
      paragraphs: [
        "We enforce role-based internal access controls, encrypted transport protocols (HTTPS/TLS), and periodic security reviews across our engineering infrastructure. Inquiry records are retained only as long as required for active communication, contractual delivery, or statutory obligations.",
      ],
    },
    {
      id: "your-rights",
      number: "05",
      heading: "Your Rights & Contact",
      paragraphs: [
        "You may request access to, correction of, or deletion of personal information held by CoderKube Technologies at any time by contacting our team in Adajan, Surat (+91 89516 45105) or via our Contact Us page.",
      ],
    },
  ],
};

export const TERMS_CONDITIONS_DOC: LegalDocumentData = {
  slug: "terms-and-conditions",
  routeKey: "terms-and-conditions",
  eyebrow: "Website & Engagement Terms",
  title: "Terms & Conditions",
  subtitle:
    "The terms governing access to the CoderKube Technologies website, project scoping estimates, intellectual property, and consulting engagements.",
  effectiveDate: "Updated January 2026",
  sections: [
    {
      id: "acceptance-of-terms",
      number: "01",
      heading: "Acceptance of Website Terms",
      paragraphs: [
        "By accessing or using this website operated by CoderKube Technologies (Adajan, Surat, Gujarat, India), you agree to comply with these Terms and Conditions and applicable laws.",
      ],
    },
    {
      id: "scoping-proposals",
      number: "02",
      heading: "Scoping Briefs, Estimates & Agreements",
      paragraphs: [
        "Interactive brief builders, service benchmarks, and case study outcomes shown on this site are provided for informational scoping purposes. Final project timelines, deliverables, fee schedules, and SLAs are governed solely by a mutually signed Statement of Work (SOW) or Master Services Agreement (MSA).",
      ],
    },
    {
      id: "intellectual-property",
      number: "03",
      heading: "Intellectual Property & Brand Assets",
      paragraphs: [
        "Unless explicitly stated otherwise in a client agreement, all website copy, visual design systems, custom SVG artwork, code examples, and trademarks displayed on this site belong to CoderKube Technologies or respective client showcases presented with attribution.",
        "For client software engagements, full custom source-code ownership transfers upon completion of agreed contractual milestones as specified in your MSA.",
      ],
    },
    {
      id: "third-party-links",
      number: "04",
      heading: "Third-Party Links & External Platforms",
      paragraphs: [
        "Our portfolio, reviews, and products reference external services such as Clutch, Upwork, PeoplePerHour, SelectedFirms, Calendly, Behance, Dribbble, and ThemeForest. CoderKube Technologies is not responsible for the availability, content, or privacy practices of external platforms.",
      ],
    },
    {
      id: "governing-law",
      number: "05",
      heading: "Limitation of Liability & Jurisdiction",
      paragraphs: [
        "While we maintain strict quality assurance and technical accuracy across this site, materials are provided on an 'as-is' informational basis. Any disputes arising from general website usage shall be governed under applicable laws in Gujarat, India, unless superseded by an executed international client agreement.",
      ],
    },
  ],
};
