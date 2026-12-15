import { Suspense } from "react";
import type { Metadata } from "next";
import { ServicesPageClient } from "@/components/services/ServicesPageClient";

export const metadata: Metadata = {
  title: "Our Services · Web, Mobile, UI/UX, Marketing & QA",
  description:
    "Explore CoderKube’s tailored digital services across custom web development, UI/UX design, iOS & Android mobile apps, SEO/digital marketing, project management, QA, and ongoing support.",
};

export default function ServicesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-paper" />}>
      <ServicesPageClient />
    </Suspense>
  );
}
