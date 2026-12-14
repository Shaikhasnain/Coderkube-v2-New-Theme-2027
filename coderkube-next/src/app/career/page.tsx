import type { Metadata } from "next";
import { CareerPageClient } from "@/components/career/CareerPageClient";

export const metadata: Metadata = {
  title: "Career · Join Our Engineering, Design & Growth Team",
  description:
    "Explore open roles at CoderKube Technologies in Adajan, Surat — Laravel, WordPress, Shopify, Xamarin, Project Management, Business Development & SEO with 5-day workweeks.",
};

export default function CareerPage() {
  return <CareerPageClient />;
}
