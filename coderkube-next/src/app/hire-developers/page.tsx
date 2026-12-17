import type { Metadata } from "next";
import { HireDevelopersClient } from "@/components/hire/HireDevelopersClient";

export const metadata: Metadata = {
  title: "Hire Dedicated Developers · WordPress, Laravel, React, Shopify & Mobile",
  description:
    "Hire full-time or sprint-based dedicated developers from CoderKube Technologies across WordPress, PHP/Laravel, React/Next.js, Node.js, Shopify, Webflow, Flutter, and QA.",
};

export default function HireDevelopersPage() {
  return <HireDevelopersClient />;
}
