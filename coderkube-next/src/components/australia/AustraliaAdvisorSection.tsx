"use client";

import Image from "next/image";
import { ADVISOR_CHANNELS, SEAN_ADVISOR_PROFILE } from "@/data/australia";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { LucideIcon } from "@/components/ui/LucideIcon";
import { RatingBadges } from "@/components/ui/RatingBadges";
import { ManifestoSplit } from "@/components/sections/ManifestoSplit";

const ADVISOR_MANIFESTO =
  "Sean Martin is a technology advisor and product strategist guiding Australian startups from zero to multi-million ARR through MASEDigital, CleverEdge AI automation, and CoderKube engineering.";

const ADVISOR_HIGHLIGHTS = new Set([
  "Sean",
  "Martin",
  "MASEDigital,",
  "multi-million",
  "CleverEdge",
  "CoderKube",
]);

export function AustraliaAdvisorSection() {
  return (
    <section
      id="advisor"
      className="border-t border-line px-[5vw] py-[clamp(74px,10.5vh,120px)]"
    >
      <SectionLabel index="02" title="Executive Advisor · Sean Martin" />

      <div className="grid grid-cols-[1.35fr_0.65fr] items-start gap-[clamp(28px,5vw,72px)] max-[920px]:grid-cols-1">
        <div className="flex flex-col gap-7">
          <ManifestoSplit
            text={ADVISOR_MANIFESTO}
            highlights={ADVISOR_HIGHLIGHTS}
            start="top 84%"
            end="bottom 58%"
            highlightTriggerStart="top 60%"
            staggerStep={0.08}
            highlightDelayMs={65}
            className="max-w-[23em] text-[clamp(1.85rem,3.6vw,3.45rem)] font-medium leading-[1.1] tracking-[-0.04em]"
          />

          <div className="grid grid-cols-2 gap-6 border-t border-line pt-6 max-[680px]:grid-cols-1">
            {SEAN_ADVISOR_PROFILE.bioParagraphs.slice(1).map((paragraph, idx) => (
              <p
                key={idx}
                className="text-[15px] leading-[1.62] text-[#4e4e4a]"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <aside className="flex flex-col gap-5 border-l border-line pl-[clamp(20px,2.8vw,34px)] max-[920px]:border-l-0 max-[920px]:border-t max-[920px]:pt-6 max-[920px]:pl-0">
          <div className="relative overflow-hidden rounded-[22px] border border-line bg-tint-blue px-4 pt-5">
            <span
              className="pointer-events-none absolute -top-10 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-accent/14 blur-2xl"
              aria-hidden="true"
            />
            <Image
              src="/images/sean-martin.png"
              alt="Sean Martin — Global Executive Advisor at CoderKube Technologies"
              width={785}
              height={614}
              className="relative z-1 mx-auto block h-auto w-full max-w-[300px] object-contain object-bottom"
            />
          </div>

          <div>
            <span className="text-[12px] font-medium uppercase tracking-[0.06em] text-accent">
              {SEAN_ADVISOR_PROFILE.role}
            </span>
            <h2 className="mt-1 font-display text-[1.75rem] font-medium tracking-[-0.035em] text-ink">
              {SEAN_ADVISOR_PROFILE.name}
            </h2>
            <p className="mt-1 text-[14.5px] text-mute">
              {SEAN_ADVISOR_PROFILE.focus}
            </p>
          </div>

          <div className="flex flex-col gap-[12px] border-t border-line pt-4">
            {ADVISOR_CHANNELS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className="group flex items-baseline justify-between gap-3 rounded-lg px-1.5 py-1 -mx-1.5 text-[14.5px] transition-colors duration-200 hover:bg-tint-blue-soft/60"
              >
                <span className="text-mute">{item.label}</span>
                <strong className="link-sweep inline-flex items-center gap-1.5 font-medium text-ink transition-colors group-hover:text-accent">
                  <span>{item.value}</span>
                  <LucideIcon
                    name="arrow-up-right"
                    size={13}
                    className="transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </strong>
              </a>
            ))}
          </div>

          <a
            href={SEAN_ADVISOR_PROFILE.calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pill-link pill-interactive group inline-flex w-fit items-center gap-2 rounded-full border border-line bg-paper px-[18px] py-[10px] text-[14.5px] font-medium hover:border-ink hover:text-accent hover:shadow-[0_8px_20px_rgba(20,20,20,0.06)]"
          >
            <span>Schedule 30-Min Strategy Call</span>
            <LucideIcon
              name="arrow-up-right"
              size={14}
              className="transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>

          <div className="border-t border-line pt-4">
            <span className="mb-3 block text-[12px] font-medium uppercase tracking-[0.06em] text-mute">
              As Seen On
            </span>
            <RatingBadges pillLayout />
          </div>
        </aside>
      </div>
    </section>
  );
}
