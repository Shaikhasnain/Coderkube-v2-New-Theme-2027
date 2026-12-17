"use client";

import { useMemo, useState } from "react";
import {
  ENGAGEMENT_MODELS,
  HIRE_FILTERS,
  HIRE_TRACKS,
  type HireCategoryKey,
} from "@/data/hireDevelopers";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { setPointerVars } from "@/utils/pointer";
import { cn } from "@/utils/cn";
import { PageShell } from "@/components/chrome/PageShell";
import { BridgeLink } from "@/components/chrome/BridgeLink";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { BrandCube } from "@/components/ui/BrandCube";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { FilterBar } from "@/components/ui/FilterBar";
import { CtaButton } from "@/components/ui/CtaButton";
import { LucideIcon } from "@/components/ui/LucideIcon";
import { BreadcrumbPill, StatusMeta } from "@/components/ui/StatusMeta";

export function HireDevelopersClient() {
  const { canHover } = useSmoothScroll();
  const [category, setCategory] = useState<HireCategoryKey>("all");

  const visibleTracks = useMemo(
    () =>
      HIRE_TRACKS.filter(
        (item) => category === "all" || item.category === category
      ),
    [category]
  );

  return (
    <PageShell route="hire-developers" pageClassName="page-hire-developers">
      <header
        id="top"
        onMouseMove={canHover ? (e) => setPointerVars(e, "m") : undefined}
        className="co-hero relative flex flex-col gap-[clamp(24px,3.8vh,40px)] overflow-hidden px-[5vw] pt-[calc(74px+clamp(38px,5.8vh,66px))] pb-[clamp(48px,7vh,80px)]"
      >
        <div className="relative z-2 flex flex-wrap items-center justify-between gap-[14px]">
          <StatusMeta>
            Staff Augmentation · Pre-Vetted Full-Time &amp; Sprint Developers
          </StatusMeta>
          <BreadcrumbPill
            parent={{ label: "Services", href: "/services" }}
            currentLabel="Hire Developers"
          />
        </div>

        <div className="relative z-2 flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <div>
            <SectionLabel
              index="01"
              title="Dedicated Engineering"
              className="mb-3"
            />
            <h1 className="big max-w-[14ch] text-[clamp(2.8rem,6.4vw,6.2rem)] font-medium leading-[1] tracking-[-0.048em]">
              Hire dedicated developers
              <BrandCube variant="headline" />
            </h1>
          </div>
          <div className="flex max-w-[40ch] flex-col items-start gap-4">
            <p className="text-[16px] leading-[1.55] text-mute">
              Scale your engineering capacity in 5 business days with our
              in-house WordPress, Laravel, React, Next.js, Shopify, Mobile, and
              QA specialists working in your tools and time zone.
            </p>
            <CtaButton
              href="/contact-us?service=Web%20Development&brief=Looking%20to%20hire%20dedicated%20developers.#inquiry"
              label="Request developer profiles"
            />
          </div>
        </div>
      </header>

      <main>
        <section
          id="tracks"
          data-nav-theme="dark"
          className="sheet-dark px-[5vw] pt-[clamp(74px,11vh,120px)] pb-[calc(clamp(82px,11vh,126px)+var(--sheet-r))]"
        >
          <div className="mb-[clamp(28px,4.5vh,48px)] flex flex-wrap items-end justify-between gap-6 border-b border-white/12 pb-[clamp(26px,4vh,40px)]">
            <div>
              <SectionLabel
                index="02"
                title="Engineering Specialties"
                theme="dark"
              />
              <SplitHeading
                text="Specialists ready for your roadmap"
                className="max-w-[14ch] text-[clamp(2.3rem,6.2vw,5.8rem)] text-white"
              />
            </div>

            <FilterBar
              options={HIRE_FILTERS}
              activeKey={category}
              onSelect={setCategory}
              ariaLabel="Filter developer specialties"
              variant="pills-dark"
            />
          </div>

          <div className="grid grid-cols-2 gap-[clamp(18px,2.4vw,28px)] max-[920px]:grid-cols-1">
            {visibleTracks.map((track) => (
              <article
                key={track.id}
                className="card-interactive flex flex-col justify-between gap-6 rounded-[24px] border border-white/14 bg-white/[0.035] p-[clamp(24px,3vw,36px)] hover:border-white/28 hover:bg-white/[0.05]"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.06em] text-accent-soft tabular-nums">
                      <span>{track.number}</span>
                      <span>·</span>
                      <span>{track.experience}</span>
                    </span>
                    <span
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-[12px] border border-white/15 bg-white/[0.06] text-white"
                      aria-hidden="true"
                    >
                      <LucideIcon name={track.icon} size={17} />
                    </span>
                  </div>

                  <h2 className="font-display text-[clamp(1.4rem,2.3vw,2rem)] font-medium leading-[1.14] tracking-[-0.035em] text-white">
                    {track.role}
                  </h2>
                  <p className="mt-3 text-[15px] leading-[1.6] text-white/74">
                    {track.summary}
                  </p>

                  <ul className="mt-5 grid gap-2 border-t border-white/12 pt-4">
                    {track.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[14px] leading-[1.5] text-white/84"
                      >
                        <LucideIcon
                          name="check"
                          size={14}
                          className="mt-0.5 shrink-0 text-accent-soft"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {track.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-white/16 bg-white/[0.04] px-2.5 py-1 text-[11.5px] text-white/80"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  <CtaButton
                    href={`/contact-us?service=${encodeURIComponent(
                      track.contactService
                    )}&brief=${encodeURIComponent(
                      `Interested in hiring: ${track.role}.`
                    )}#inquiry`}
                    label="Hire this track"
                    variant="light"
                    compact
                  />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="models"
          className="sheet-light px-[5vw] py-[clamp(74px,11vh,118px)]"
        >
          <div className="mb-[clamp(30px,5vh,52px)] flex flex-wrap items-end justify-between gap-6">
            <div>
              <SectionLabel index="03" title="Flexible Hiring Models" />
              <SplitHeading
                text="Structured around your team’s velocity"
                className="max-w-[15ch] text-[clamp(2.2rem,5.6vw,5.2rem)]"
              />
            </div>
            <p className="max-w-[38ch] text-[15.5px] leading-[1.6] text-mute">
              All developers are full-time CoderKube team members operating from
              our Surat studio with full overlap options across AU, UK, and US.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6 max-[920px]:grid-cols-1">
            {ENGAGEMENT_MODELS.map((model, idx) => (
              <article
                key={model.number}
                className={cn(
                  "card-interactive flex flex-col justify-between gap-6 rounded-[24px] border border-line p-[clamp(24px,3vw,36px)]",
                  idx === 0
                    ? "bg-tint-blue-soft"
                    : idx === 1
                      ? "bg-paper"
                      : "bg-surface-soft"
                )}
              >
                <div>
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <span className="text-[12.5px] font-semibold tabular-nums text-accent">
                      {model.number}
                    </span>
                    <span className="rounded-full border border-ink/12 bg-paper px-3 py-1 text-[11.5px] font-medium text-ink">
                      {model.cadence}
                    </span>
                  </div>
                  <h3 className="font-display text-[clamp(1.45rem,2.4vw,2rem)] font-medium tracking-[-0.035em] text-ink">
                    {model.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.58] text-mute">
                    {model.summary}
                  </p>
                </div>

                <ul className="grid gap-2.5 border-t border-line pt-4">
                  {model.highlights.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 text-[14px] leading-[1.5] text-ink"
                    >
                      <LucideIcon
                        name="check"
                        size={14}
                        className="mt-0.5 shrink-0 text-accent"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <BridgeLink
          href="/services"
          prompt="Prefer a turnkey fixed-scope delivery squad instead?"
          emphasis="Next: Full-Cycle Services"
        />
      </main>
    </PageShell>
  );
}
