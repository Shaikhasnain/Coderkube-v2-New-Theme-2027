import type { Metadata } from "next";
import { BlogsPageClient } from "@/components/blogs/BlogsPageClient";

export const metadata: Metadata = {
  title: "Blogs · Engineering, UX & Digital Architecture Insights",
  description:
    "Read CoderKube’s playbooks on offshore JavaScript development, SaaS security, Next.js & Laravel architecture, design systems, and e-commerce performance.",
};

export default function BlogsPage() {
  return <BlogsPageClient />;
}
