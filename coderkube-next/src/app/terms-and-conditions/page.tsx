import type { Metadata } from "next";
import { TERMS_CONDITIONS_DOC } from "@/data/legal";
import { LegalDocumentClient } from "@/components/legal/LegalDocumentClient";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions governing website usage, project scoping briefs, and engineering engagements with CoderKube Technologies.",
};

export default function TermsAndConditionsPage() {
  return <LegalDocumentClient doc={TERMS_CONDITIONS_DOC} />;
}
