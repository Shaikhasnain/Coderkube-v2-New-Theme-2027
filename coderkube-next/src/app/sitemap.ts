import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://coderkube.com";
  return [
    { url: `${baseUrl}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/company`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/portfolio`, changeFrequency: "monthly", priority: 0.9 },
    {
      url: `${baseUrl}/case-studies`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    { url: `${baseUrl}/services`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/career`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/blogs`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/contact-us`, changeFrequency: "monthly", priority: 0.85 },
  ];
}
