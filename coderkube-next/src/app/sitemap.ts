import type { MetadataRoute } from "next";
import { BLOG_ARTICLES } from "@/data/blogs";
import { CASE_STUDIES } from "@/data/caseStudies";
import { SERVICE_OFFERINGS } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://coderkube.com";
  return [
    { url: `${baseUrl}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/company`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/australia`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/portfolio`, changeFrequency: "monthly", priority: 0.9 },
    {
      url: `${baseUrl}/case-studies`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...CASE_STUDIES.map((study) => ({
      url: `${baseUrl}/case-studies/${study.id}`,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    { url: `${baseUrl}/services`, changeFrequency: "monthly", priority: 0.9 },
    ...SERVICE_OFFERINGS.map((service) => ({
      url: `${baseUrl}/services/${service.id}`,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    { url: `${baseUrl}/hire-developers`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${baseUrl}/career`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/blogs`, changeFrequency: "weekly", priority: 0.85 },
    ...BLOG_ARTICLES.map((article) => ({
      url: `${baseUrl}/blogs/${article.id}`,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    { url: `${baseUrl}/contact-us`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${baseUrl}/site-map`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/privacy-policy`, changeFrequency: "yearly", priority: 0.4 },
    {
      url: `${baseUrl}/terms-and-conditions`,
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];
}
