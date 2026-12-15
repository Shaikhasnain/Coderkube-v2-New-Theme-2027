"use client";

import { HOME_TOP_MARQUEE } from "@/data/site";
import { AUSTRALIA_ACHIEVEMENTS } from "@/data/australia";
import { PageShell } from "@/components/chrome/PageShell";
import { Marquee } from "@/components/chrome/Marquee";
import { BridgeLink } from "@/components/chrome/BridgeLink";
import { AchievementsGrid } from "@/components/sections/AchievementsGrid";
import { AustraliaHero } from "./AustraliaHero";
import { AustraliaAdvisorSection } from "./AustraliaAdvisorSection";
import { AustraliaWorkflowSection } from "./AustraliaWorkflowSection";
import { AustraliaCapabilitiesSection } from "./AustraliaCapabilitiesSection";
import { AustraliaBookingSection } from "./AustraliaBookingSection";

export function AustraliaPageClient() {
  return (
    <PageShell route="australia" pageClassName="page-australia">
      <AustraliaHero />

      <Marquee items={HOME_TOP_MARQUEE} speedDirection={-1} />

      <main>
        <AustraliaAdvisorSection />

        <AustraliaWorkflowSection />

        <AustraliaCapabilitiesSection />

        <BridgeLink
          href="#numbers"
          prompt="Backed by 10+ years of full-stack studio capacity and proven partner outcomes."
          emphasis="Next: Excellence Metrics"
        />

        <AchievementsGrid
          id="numbers"
          labelIndex="05"
          labelTitle="Performance & Partnership Excellence"
          heading="Built for Australian startups, agencies & enterprise teams"
          asideText="Local executive advisory paired with 75+ full-time engineers across web, SaaS, mobile apps, UI/UX design, and AI automation."
          metrics={AUSTRALIA_ACHIEVEMENTS}
        />

        <AustraliaBookingSection />

        <BridgeLink
          href="/contact-us"
          prompt="Prefer to send a written RFP or message our India HQ directly?"
          emphasis="Next: Contact Us"
        />
      </main>
    </PageShell>
  );
}
