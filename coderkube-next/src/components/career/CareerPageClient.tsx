"use client";

import { useState } from "react";
import { HOME_TOP_MARQUEE } from "@/data/site";
import { CAREER_ACHIEVEMENTS } from "@/data/career";
import type { CareerRoleCategory } from "@/types/career";
import { PageShell } from "@/components/chrome/PageShell";
import { Marquee } from "@/components/chrome/Marquee";
import { BridgeLink } from "@/components/chrome/BridgeLink";
import { AchievementsGrid } from "@/components/sections/AchievementsGrid";
import { CareerHero } from "./CareerHero";
import { CareerOpeningsStage } from "./CareerOpeningsStage";
import { CareerPerksSection } from "./CareerPerksSection";
import { HiringProcessSection } from "./HiringProcessSection";

export function CareerPageClient() {
  const [roleCategory, setRoleCategory] = useState<CareerRoleCategory>("all");

  return (
    <PageShell route="career" pageClassName="page-career">
      <CareerHero onSelectTrack={setRoleCategory} />

      <Marquee items={HOME_TOP_MARQUEE} speedDirection={-1} />

      <main>
        <CareerOpeningsStage
          category={roleCategory}
          onCategoryChange={setRoleCategory}
        />

        <CareerPerksSection />

        <BridgeLink
          href="#hiring"
          prompt="Curious what happens once you submit your portfolio or resume?"
          emphasis="Next: Hiring Flow"
        />

        <HiringProcessSection />

        <AchievementsGrid
          id="numbers"
          labelIndex="05"
          labelTitle="Studio Scale"
          heading="A decade of growing makers together"
          asideText="Headquartered at Green Atria, Adajan, Surat—offering 5-day workweeks, international exposure, and long-term career progression since 2015."
          metrics={CAREER_ACHIEVEMENTS}
        />

        <BridgeLink
          href="/company"
          prompt="Want to learn more about our ten-year journey and leadership values?"
          emphasis="Next: About CoderKube"
        />
      </main>
    </PageShell>
  );
}
