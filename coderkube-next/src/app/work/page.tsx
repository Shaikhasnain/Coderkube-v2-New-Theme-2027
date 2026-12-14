import type { Metadata } from "next";
import { WorkPageClient } from "@/components/work/WorkPageClient";

export const metadata: Metadata = {
  title: "Selected Work · 500+ Web, Mobile & E-Commerce Builds",
  description:
    "Explore CoderKube’s portfolio across React, Node.js, iOS, Android, Laravel, Shopify, and UI/UX product design since 2015.",
};

export default function WorkPage() {
  return <WorkPageClient />;
}
