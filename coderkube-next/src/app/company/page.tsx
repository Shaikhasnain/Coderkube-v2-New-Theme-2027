import type { Metadata } from "next";
import { CompanyPageClient } from "@/components/company/CompanyPageClient";

export const metadata: Metadata = {
  title: "About Us · 75+ Engineers & Designers Since 2015",
  description:
    "Inside CoderKube Technologies — founded in Adajan, Surat in 2015 with 75+ engineers, UI/UX designers, QA specialists, and strategists serving clients worldwide.",
};

export default function CompanyPage() {
  return <CompanyPageClient />;
}
