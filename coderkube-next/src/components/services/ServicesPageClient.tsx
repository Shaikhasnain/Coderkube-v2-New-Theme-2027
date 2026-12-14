"use client";

import { useState } from "react";
import { HOME_TOP_MARQUEE } from "@/data/site";
import { SERVICES_ACHIEVEMENTS } from "@/data/services";
import { PageShell } from "@/components/chrome/PageShell";
import { Marquee } from "@/components/chrome/Marquee";
import { BridgeLink } from "@/components/chrome/BridgeLink";
import { AchievementsGrid } from "@/components/sections/AchievementsGrid";
import { ServicesHero } from "./ServicesHero";
import { ServicesShowcaseStage } from "./ServicesShowcaseStage";
import { ServicesAssuranceSection } from "./ServicesAssuranceSection";

export function ServicesPageClient() {
  const [selectedServiceId, setSelectedServiceId] = useState("web-development");

  return (
    <PageShell route="services" pageClassName="page-services">
      <ServicesHero onSelectDiscipline={setSelectedServiceId} />

      <Marquee items={HOME_TOP_MARQUEE} speedDirection={-1} />

      <main>
        <ServicesShowcaseStage
          selectedId={selectedServiceId}
          onSelectId={setSelectedServiceId}
        />

        <ServicesAssuranceSection />

        <BridgeLink
          href="#numbers"
          prompt="Every discipline is backed by proven delivery metrics and client retention."
          emphasis="Next: Track Record"
        />

        <AchievementsGrid
          id="numbers"
          labelIndex="04"
          labelTitle="By The Numbers"
          heading="Built for scale, reliability & long-term growth"
          asideText="Trusted by startups, agencies, and enterprise teams worldwide for web engineering, design, mobile apps, and digital marketing since 2015."
          metrics={SERVICES_ACHIEVEMENTS}
        />

        <BridgeLink
          href="/portfolio"
          prompt="Want to see how our engineering and design craft ship in production?"
          emphasis="Next: Portfolio"
        />
      </main>
    </PageShell>
  );
}
