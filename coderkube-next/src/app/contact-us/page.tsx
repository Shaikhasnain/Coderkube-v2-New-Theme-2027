import { Suspense } from "react";
import type { Metadata } from "next";
import { ContactPageClient } from "@/components/contact/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact Us · Start Your Next Web or Mobile Project",
  description:
    "Get in touch with CoderKube Technologies in Adajan, Surat (+91 89516 45105) or through our Australia desk for custom web, mobile, UI/UX, and SEO projects.",
};

export default function ContactUsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-paper" />}>
      <ContactPageClient />
    </Suspense>
  );
}
