"use client";

import Link from "next/link";
import { CASE_STUDIES, type CaseStudyItem } from "@/data/caseStudies";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { setPointerVars } from "@/utils/pointer";
import { cn } from "@/utils/cn";
import { PageShell } from "@/components/chrome/PageShell";
import { BridgeLink } from "@/components/chrome/BridgeLink";
import { WorkPageProjectArt } from "@/components/sections/ProjectMockup";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { BrandCube } from "@/components/ui/BrandCube";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { CtaButton } from "@/components/ui/CtaButton";
import { RollText } from "@/components/ui/RollText";
import { LucideIcon } from "@/components/ui/LucideIcon";
import { BreadcrumbPill, StatusMeta } from "@/components/ui/StatusMeta";

const ART_TINTS = {
  "art-lynk": "bg-tint-blue",
  "art-heu": "bg-tint-peach",
  "art-acai": "bg-tint-sage",
  "art-peeq": "bg-surface-warm",
};

export function CaseStudyDetailClient({ study }: { study: CaseStudyItem }) {
  const { canHover } = useSmoothScroll();

  const currentIdx = CASE_STUDIES.findIndex((item) => item.id === study.id);
  const nextStudy = CASE_STUDIES[(currentIdx + 1) % CASE_STUDIES.length];

  return (
    <PageShell route="case-studies" pageClassName="page-case-studies">
      <header
        id="top"
        onMouseMove={canHover ? (e) => setPointerVars(e, "m") : undefined}
        className="co-hero relative flex flex-col gap-[clamp(24px,3.8vh,40px)] overflow-hidden px-[5vw] pt-[calc(74px+clamp(36px,5.5vh,64px))] pb-[clamp(48px,7vh,84px)]"
      >
        <div className="relative z-2 flex flex-wrap items-center justify-between gap-[14px]">
          <StatusMeta>
            Case Study {study.number} · {study.domain} · {study.location}
          </StatusMeta>
          <BreadcrumbPill
            parent={{ label: "Case Studies", href: "/case-studies" }}
            currentLabel={study.title}
          />
        </div>

        <div className="relative z-2 grid grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] items-end gap-[clamp(28px,5vw,60px)] max-[920px]:grid-cols-1 max-[920px]:items-start">
          <div>
            <SectionLabel
              index={study.number}
              title={study.domain}
              className="mb-3"
            />
            <h1 className="big max-w-[14ch] text-[clamp(2.5rem,6vw,5.6rem)] font-medium leading-[1] tracking-[-0.045em]">
              {study.title}
              <BrandCube variant="headline" />
            </h1>
            <p className="mt-4 max-w-[44ch] text-[18px] leading-[1.52] text-ink">
              {study.headline}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <CtaButton
                href={`/contact-us?service=${encodeURIComponent(
                  study.categories.includes("mobile")
                    ? "Mobile Apps"
                    : study.categories.includes("uiux")
                      ? "UI/UX Design"
                      : "Web Development"
                )}&brief=${encodeURIComponent(
                  `Interested in a build similar to ${study.title} (${study.domain}).`
                )}#inquiry`}
                label="Start a similar build"
              />
              <Link
                href="/case-studies"
                className="pill-interactive group inline-flex h-[46px] items-center gap-2 rounded-full border border-line bg-paper px-5 text-[14.5px] font-medium text-ink hover:border-ink hover:text-accent"
              >
                <LucideIcon
                  name="arrow-left"
                  size={14}
                  className="transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-x-0.5"
                />
                <RollText label="All case studies" />
              </Link>
            </div>
          </div>

          <div
            onPointerMove={canHover ? (e) => setPointerVars(e) : undefined}
            className={cn(
              "project-art has-sheen relative grid h-[clamp(280px,32vw,420px)] place-items-center overflow-hidden rounded-[26px] border border-line p-6 text-ink [--sheen-r:320px] [--sheen-c:rgba(255,255,255,0.55)]",
              study.artClass,
              ART_TINTS[study.artClass]
            )}
          >
            <div aria-hidden="true" className="contents">
              <WorkPageProjectArt variant={study.variant} />
            </div>
          </div>
        </div>

        <div className="relative z-2 grid grid-cols-4 gap-4 border-t border-line pt-6 max-[860px]:grid-cols-2 max-[520px]:grid-cols-1">
          <div>
            <span className="block text-[11.5px] font-medium uppercase tracking-[0.06em] text-mute">
              Client
            </span>
            <strong className="mt-1 block text-[15px] font-medium text-ink">
              {study.client}
            </strong>
          </div>
          <div>
            <span className="block text-[11.5px] font-medium uppercase tracking-[0.06em] text-mute">
              Region
            </span>
            <strong className="mt-1 block text-[15px] font-medium text-ink">
              {study.location}
            </strong>
          </div>
          <div>
            <span className="block text-[11.5px] font-medium uppercase tracking-[0.06em] text-mute">
              Outcome Highlight
            </span>
            <strong className="mt-1 block text-[15px] font-medium text-accent">
              {study.outcome}
            </strong>
          </div>
          <div>
            <span className="block text-[11.5px] font-medium uppercase tracking-[0.06em] text-mute">
              Primary Modules
            </span>
            <strong className="mt-1 block text-[15px] font-medium text-ink">
              {study.modules[0]}
            </strong>
          </div>
        </div>
      </header>

      <main>
        <section
          id="cases"
          data-nav-theme="dark"
          className="sheet-dark px-[5vw] pt-[clamp(74px,11vh,120px)] pb-[calc(clamp(82px,11vh,126px)+var(--sheet-r))]"
        >
          <div className="mb-[clamp(32px,5vh,54px)] grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-[clamp(28px,4.5vw,56px)] border-b border-white/12 pb-[clamp(32px,5vh,52px)] max-[880px]:grid-cols-1">
            <div>
              <SectionLabel
                index="02"
                title="Challenge & Overview"
                theme="dark"
              />
              <SplitHeading
                text="Translating product bottlenecks into clear architecture"
                className="max-w-[16ch] text-[clamp(2rem,4.5vw,3.8rem)] text-white"
              />
            </div>

            <div className="grid gap-6">
              <div>
                <strong className="mb-1.5 block text-[12px] font-medium uppercase tracking-[0.06em] text-accent-soft">
                  Project Overview
                </strong>
                <p className="text-[15.5px] leading-[1.6] text-white/78">
                  {study.overview}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-5 border-t border-white/12 pt-5 max-[580px]:grid-cols-1">
                <div>
                  <strong className="mb-1.5 block text-[12px] font-medium uppercase tracking-[0.06em] text-accent-soft">
                    Challenge
                  </strong>
                  <p className="text-[14.5px] leading-[1.58] text-white/70">
                    {study.challenge}
                  </p>
                </div>
                <div>
                  <strong className="mb-1.5 block text-[12px] font-medium uppercase tracking-[0.06em] text-accent-soft">
                    Engineering Solution
                  </strong>
                  <p className="text-[14.5px] leading-[1.58] text-white/70">
                    {study.solution}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-12">
            <span className="mb-5 block text-[12.5px] font-medium uppercase tracking-[0.06em] text-white/58">
              Key Platform Capabilities &amp; Modules
            </span>
            <div className="steps grid grid-cols-2 gap-px border border-white/12 bg-white/12 max-[760px]:grid-cols-1">
              {study.features.map((feat, idx) => (
                <article
                  key={feat.title}
                  className="flex flex-col justify-between gap-4 bg-ink p-[clamp(22px,3vw,34px)] transition-colors duration-300 hover:bg-white/[0.04]"
                >
                  <span className="text-[12.5px] font-medium tabular-nums text-accent-soft">
                    0{idx + 1}
                  </span>
                  <div>
                    <h2 className="font-display text-[clamp(1.25rem,2vw,1.65rem)] font-medium tracking-[-0.03em] text-white">
                      {feat.title}
                    </h2>
                    <p className="mt-2 text-[14.5px] leading-[1.58] text-white/68">
                      {feat.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-8 border-t border-white/12 pt-8 max-[780px]:grid-cols-1">
            <div>
              <span className="mb-3 block text-[12px] font-medium uppercase tracking-[0.06em] text-white/55">
                Core Expertise Applied
              </span>
              <ul className="grid grid-cols-2 gap-2.5 max-[520px]:grid-cols-1">
                {study.expertise.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-[14px] text-white/85"
                  >
                    <LucideIcon
                      name="check"
                      size={14}
                      className="shrink-0 text-accent-soft"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <span className="mb-3 block text-[12px] font-medium uppercase tracking-[0.06em] text-white/55">
                Tools &amp; Stack
              </span>
              <div className="flex flex-wrap gap-2">
                {study.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/18 bg-white/[0.04] px-3.5 py-1.5 text-[13px] text-white/82"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="impact"
          className="sheet-light px-[5vw] py-[clamp(68px,10vh,108px)]"
        >
          <SectionLabel index="03" title="Delivered Results" />
          <div className="grid grid-cols-3 gap-px border border-line bg-line max-[760px]:grid-cols-1">
            {study.impactStats.map((stat, idx) => (
              <div
                key={stat.label}
                className="bg-paper p-[clamp(24px,3.2vw,38px)] transition-colors duration-300 hover:bg-tint-blue-soft/45"
              >
                <span className="text-[12px] font-medium tabular-nums text-accent">
                  0{idx + 1}
                </span>
                <b className="mt-4 block font-display text-[clamp(2.4rem,5vw,4.2rem)] font-medium leading-[0.95] tracking-[-0.05em] text-ink">
                  {stat.value}
                </b>
                <p className="mt-2.5 text-[15px] leading-[1.5] text-mute">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        <BridgeLink
          href={nextStudy.href}
          prompt={`Explore how we engineered ${nextStudy.title} (${nextStudy.domain}).`}
          emphasis={`Next: ${nextStudy.title}`}
        />
      </main>
    </PageShell>
  );
}
