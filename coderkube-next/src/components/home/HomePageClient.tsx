"use client";

import { useCallback, useState } from "react";
import { HOME_TOP_MARQUEE } from "@/data/site";
import {
  HOME_ACHIEVEMENTS,
  HOME_MANIFESTO_HIGHLIGHTS,
  HOME_MANIFESTO_TEXT,
} from "@/data/home";
import { PageShell } from "@/components/chrome/PageShell";
import { Marquee } from "@/components/chrome/Marquee";
import { BridgeLink } from "@/components/chrome/BridgeLink";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CtaButton } from "@/components/ui/CtaButton";
import { ManifestoSplit } from "@/components/sections/ManifestoSplit";
import { AchievementsGrid } from "@/components/sections/AchievementsGrid";
import { HomePreloader } from "./HomePreloader";
import { HomeHeroSection } from "./HomeHeroSection";
import { ClientsMarqueeSection } from "./ClientsMarqueeSection";
import { WhyBentoSection } from "./WhyBentoSection";
import { HomeWorkPiste } from "./HomeWorkPiste";
import { ServicesSection } from "./ServicesSection";
import { TechStackSection } from "./TechStackSection";
import { ProcessSection } from "./ProcessSection";
import { ReviewsStage } from "./ReviewsStage";
import { FaqSection } from "./FaqSection";
import { BriefBuilderSection } from "./BriefBuilderSection";

export function HomePageClient() {
  const [heroReadyToken, setHeroReadyToken] = useState(0);
  const [selectedServices, setSelectedServices] = useState<string[]>([
    "UI/UX Design",
  ]);

  const handleRevealReady = useCallback(() => {
    setHeroReadyToken((token) => token + 1);
  }, []);

  const handleSelectBriefCategory = useCallback((category: string) => {
    setSelectedServices((prev) =>
      prev.includes(category) ? prev : [...prev, category]
    );
  }, []);

  const handleToggleService = useCallback((service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service]
    );
  }, []);

  return (
    <PageShell route="home" pageClassName="page-home">
      <HomePreloader onRevealReady={handleRevealReady} />

      <HomeHeroSection readyToken={heroReadyToken} />

      <main>
        <Marquee items={HOME_TOP_MARQUEE} speedDirection={-1} />

        <section
          className="about px-[5vw] pt-[clamp(80px,13vh,140px)] pb-[clamp(60px,9vh,100px)]"
          id="about"
        >
          <SectionLabel index="01" title="Who we are" />
          <ManifestoSplit
            text={HOME_MANIFESTO_TEXT}
            highlights={HOME_MANIFESTO_HIGHLIGHTS}
            stripPunctuation
            className="mb-[10px] max-w-[24em] text-[clamp(1.8rem,4vw,3.8rem)] font-medium leading-[1.08] tracking-[-0.04em]"
          />
          <CtaButton
            href="/company"
            label="About CoderKube"
            className="mt-6"
          />
        </section>

        <ClientsMarqueeSection />

        <WhyBentoSection />

        <HomeWorkPiste />

        <ServicesSection onSelectBriefCategory={handleSelectBriefCategory} />

        <BridgeLink
          href="#stack"
          prompt="Powered by modern frameworks and battle-tested tools."
          emphasis="Next: Tech Stack"
        />

        <TechStackSection />

        <BridgeLink
          href="#process"
          prompt="Great tools need a clear way of working."
          emphasis="Next: How we work"
        />

        <ProcessSection />

        <AchievementsGrid
          id="stats"
          labelTitle="Our achievements"
          heading="Numbers built on real partnerships"
          asideText="Featured on top B2B IT development portals and trusted by ambitious brands worldwide since 2015."
          metrics={HOME_ACHIEVEMENTS}
        />

        <BridgeLink
          href="#reviews"
          prompt="Don’t just take our word for it."
          emphasis="Next: Reviews"
        />

        <ReviewsStage />

        <FaqSection />

        <BriefBuilderSection
          selectedServices={selectedServices}
          onToggleService={handleToggleService}
        />
      </main>
    </PageShell>
  );
}
