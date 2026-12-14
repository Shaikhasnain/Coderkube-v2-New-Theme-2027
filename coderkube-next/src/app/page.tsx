import type { Metadata } from "next";
import { HomePageClient } from "@/components/home/HomePageClient";

export const metadata: Metadata = {
  title: "CoderKube — Custom Web, Mobile & Digital Product Studio",
  description:
    "The digital agency where code meets growth. Custom WordPress, Laravel, React, Next.js, Shopify, and iOS/Android mobile development since 2015.",
};

export default function HomePage() {
  return <HomePageClient />;
}
