"use client";

import Link from "next/link";
import { CLIENT_NAMES } from "@/data/site";
import {
  COMPANY_ACHIEVEMENTS,
  COMPANY_MANIFESTO_HIGHLIGHTS,
  COMPANY_MANIFESTO_TEXT,
  STORY_COMMITMENTS,
} from "@/data/company";
import { useStudioClock } from "@/hooks/useStudioClock";
import { PageShell } from "@/components/chrome/PageShell";
import { Marquee } from "@/components/chrome/Marquee";
import { BridgeLink } from "@/components/chrome/BridgeLink";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { RatingBadges } from "@/components/ui/RatingBadges";
import { LucideIcon } from "@/components/ui/LucideIcon";
import { ManifestoSplit } from "@/components/sections/ManifestoSplit";
import { AchievementsGrid } from "@/components/sections/AchievementsGrid";
import { CompanyHero } from "./CompanyHero";
import { VisionMissionStage } from "./VisionMissionStage";
import { PillarsGrid } from "./PillarsGrid";
import { DecadeTimeline } from "./DecadeTimeline";
import { WayWeWorkTheater } from "./WayWeWorkTheater";
import { ClientsMarqueeSection } from "../home/ClientsMarqueeSection";

function CompanyStudioStrip() {
  const times = useStudioClock(["Asia/Kolkata"], " IST");

  return (
    <div className="mt-[clamp(24px,3.6vh,38px)] flex flex-wrap items-center justify-between gap-[18px]">
      <div className="inline-flex items-center gap-[10px] text-[14px] text-mute">
        <span>Adajan, Surat HQ</span>
        <span>·</span>
        <strong className="font-medium text-ink tabular-nums">
          {times["Asia/Kolkata"] ?? "--:-- IST"}
        </strong>
        <span>·</span>
        <Link
          href="/australia"
          className="inline-flex items-center gap-1 transition-colors hover:text-accent"
        >
          Australia Desk <LucideIcon name="arrow-up-right" size={13} />
        </Link>
      </div>
      <RatingBadges pillLayout />
    </div>
  );
}

export function CompanyPageClient() {
  return (
    <PageShell route="company" pageClassName="page-company">
      <CompanyHero />

      {/* <Marquee items={CLIENT_NAMES} speedDirection={1} variant="small" /> */}

      <ClientsMarqueeSection />

      <main>
        <section
          className="co-story border-t border-line px-[5vw] py-[clamp(68px,10vh,114px)]"
          id="story"
        >
          <SectionLabel index="02" title="Who we are" />
          <div className="grid grid-cols-[1.35fr_0.65fr] items-start gap-[clamp(28px,5vw,72px)] max-[920px]:grid-cols-1">
            <ManifestoSplit
              text={COMPANY_MANIFESTO_TEXT}
              highlights={COMPANY_MANIFESTO_HIGHLIGHTS}
              start="top 84%"
              end="bottom 58%"
              highlightTriggerStart="top 60%"
              staggerStep={0.08}
              highlightDelayMs={65}
              className="max-w-[24em] text-[clamp(1.85rem,3.6vw,3.45rem)] font-medium leading-[1.1] tracking-[-0.04em]"
            />

            <aside className="flex flex-col gap-5 border-l border-line pl-[clamp(20px,2.8vw,34px)] max-[920px]:border-l-0 max-[920px]:border-t max-[920px]:pt-6 max-[920px]:pl-0">
              <p className="text-[15px] leading-[1.6] text-mute">
                Our commitment to excellence, clear communication, and proactive
                maintenance ensures your websites and digital platforms remain
                fast, secure, and operating at full potential years after
                launch.
              </p>
              <div className="flex flex-col gap-[10px] border-t border-line pt-3">
                {STORY_COMMITMENTS.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-baseline justify-between gap-3 text-[14px]"
                  >
                    <span className="text-mute">{item.label}</span>
                    <strong className="font-medium text-ink">
                      {item.value}
                    </strong>
                  </div>
                ))}
              </div>
              <a
                className="pill-link group inline-flex w-fit items-center gap-2 rounded-full border border-line bg-paper px-[18px] py-[10px] text-[14.5px] font-medium transition-all duration-250 hover:border-ink hover:text-accent"
                href="https://coderkube.com/about-us/"
                target="_blank"
                rel="noopener noreferrer"
              >
                View agency brochure <LucideIcon name="arrow-up-right" size={14} />
              </a>
            </aside>
          </div>
        </section>

        <VisionMissionStage />

        <PillarsGrid />

        <BridgeLink
          href="#way"
          prompt="Great software is built when discipline meets creativity."
          emphasis="Next: The Way We Work"
        />

        <DecadeTimeline />

        <WayWeWorkTheater />

        <AchievementsGrid
          id="numbers"
          labelIndex="07"
          labelTitle="Track Record"
          heading="Numbers built on real partnerships"
          asideText="Reputed web and mobile application development studio headquartered in Adajan, Surat, India."
          metrics={COMPANY_ACHIEVEMENTS}
          formatThousands
          bottomSlot={<CompanyStudioStrip />}
        />
      </main>
    </PageShell>
  );
}
