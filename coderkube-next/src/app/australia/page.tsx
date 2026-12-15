import type { Metadata } from "next";
import { AustraliaPageClient } from "@/components/australia/AustraliaPageClient";

export const metadata: Metadata = {
  title: "Software Development Advisor Australia · Sean Martin",
  description:
    "Building a software product in Australia? Connect with CoderKube’s executive advisor Sean Martin across SaaS strategy, custom software, AI automation, and discovery calls.",
};

export default function AustraliaPage() {
  return <AustraliaPageClient />;
}
