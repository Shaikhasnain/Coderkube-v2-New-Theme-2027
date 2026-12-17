import type { Metadata } from "next";
import { PRIVACY_POLICY_DOC } from "@/data/legal";
import { LegalDocumentClient } from "@/components/legal/LegalDocumentClient";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for CoderKube Technologies — detailing how contact inquiries, project briefs, and candidate details are protected.",
};

export default function PrivacyPolicyPage() {
  return <LegalDocumentClient doc={PRIVACY_POLICY_DOC} />;
}
