import type { Metadata } from "next";
import { HtmlSitemapClient } from "@/components/legal/HtmlSitemapClient";

export const metadata: Metadata = {
  title: "Sitemap · Directory of Pages, Services & Case Studies",
  description:
    "Complete directory of CoderKube Technologies pages including Services, Hire Developers, Portfolio, Case Studies, Insights, and Australia Advisory.",
};

export default function SiteMapPage() {
  return <HtmlSitemapClient />;
}
