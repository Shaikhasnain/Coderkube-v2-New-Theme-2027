import type { Metadata } from "next";
import { CaseStudiesClient } from "@/components/case-studies/CaseStudiesClient";

export const metadata: Metadata = {
  title: "Case Studies · Real Product Architecture & Outcomes",
  description:
    "Explore CoderKube’s flagship case studies across Lynk, Acai Amsterdam, Heu! Wallet, and PEEQ® Hub—from technical architecture to measurable growth.",
};

export default function CaseStudiesPage() {
  return <CaseStudiesClient />;
}
