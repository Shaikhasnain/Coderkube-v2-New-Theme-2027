"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { HOME_TOP_MARQUEE } from "@/data/site";
import {
  CASE_STUDIES,
  CASE_STUDY_METRICS,
  type CaseStudyCategory,
} from "@/data/caseStudies";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { usePagination } from "@/hooks/usePagination";
import { setPointerVars } from "@/utils/pointer";
import { cn } from "@/utils/cn";
import { PageShell } from "@/components/chrome/PageShell";
import { Marquee } from "@/components/chrome/Marquee";
import { BridgeLink } from "@/components/chrome/BridgeLink";
import { AchievementsGrid } from "@/components/sections/AchievementsGrid";
import { WorkPageProjectArt } from "@/components/sections/ProjectMockup";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { BrandCube } from "@/components/ui/BrandCube";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { FilterBar, type FilterBarOption } from "@/components/ui/FilterBar";
import { Pagination } from "@/components/ui/Pagination";
import { CtaButton } from "@/components/ui/CtaButton";
import { BreadcrumbPill, StatusMeta } from "@/components/ui/StatusMeta";

const CASE_FILTERS: Array<FilterBarOption<CaseStudyCategory>> = [
  { key: "all", label: "All Studies (4)" },
  { key: "mobile", label: "Mobile Apps" },
  { key: "web", label: "Web & Commerce" },
  { key: "uiux", label: "UI/UX Design" },
];

const ART_TINTS = {
  "art-lynk": "bg-tint-blue",
  "art-heu": "bg-tint-peach",
  "art-acai": "bg-tint-sage",
  "art-peeq": "bg-surface-warm",
};

export function CaseStudiesClient() {
  const { canHover } = useSmoothScroll();
  const [filter, setFilter] = useState<CaseStudyCategory>("all");

  const visibleCases = useMemo(
    () =>
      CASE_STUDIES.filter(
        (item) => filter === "all" || item.categories.includes(filter)
      ),
    [filter]
  );

  const {
    currentPage,
    totalPages,
    totalItems,
    startItem,
    endItem,
    paginatedItems,
    goToPage,
    resetPage,
  } = usePagination(visibleCases, {
    pageSize: 2,
    scrollTarget: "#cases",
  });

  return (
    <PageShell route="case-studies" pageClassName="page-case-studies">
      <header
        id="top"
        onMouseMove={canHover ? (e) => setPointerVars(e, "m") : undefined}
        className="co-hero relative flex flex-col gap-[clamp(24px,3.8vh,42px)] overflow-hidden px-[5vw] pt-[calc(74px+clamp(38px,5.8vh,66px))] pb-[clamp(48px,7vh,84px)]"
      >
        <div className="relative z-2 flex flex-wrap items-center justify-between gap-[14px]">
          <StatusMeta>
            Case Studies · Deep-Dive Architecture &amp; Outcomes
          </StatusMeta>
          <BreadcrumbPill currentLabel="Case Studies" />
        </div>

        <div className="relative z-2 flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <div>
            <SectionLabel index="01" title="Case Studies" className="mb-3" />
            <h1 className="big max-w-[14ch] text-[clamp(2.5rem,5.8vw,5.4rem)] font-medium leading-[1.01] tracking-[-0.045em]">
              Take a look at how our builds solve real problems
              <BrandCube variant="headline" />
            </h1>
          </div>
          <div className="flex max-w-[38ch] flex-col items-start gap-4">
            <p className="text-[16px] leading-[1.55] text-mute">
              Inside four flagship engagements—from product bottlenecks and
              UX decisions to scalable code and shipped results.
            </p>
            <CtaButton href="/contact-us" label="Become a client" />
          </div>
        </div>
      </header>

      <Marquee items={HOME_TOP_MARQUEE} speedDirection={-1} />

      <main>
        <section
          id="cases"
          data-nav-theme="dark"
          className="sheet-dark px-[5vw] pt-[clamp(74px,11vh,120px)] pb-[calc(clamp(82px,11vh,126px)+var(--sheet-r))]"
        >
          <div className="mb-[clamp(28px,4.5vh,48px)] flex flex-wrap items-end justify-between gap-6 border-b border-white/12 pb-[clamp(26px,4vh,40px)]">
            <div>
              <SectionLabel index="02" title="Selected Engagements" theme="dark" />
              <SplitHeading
                text="Problem, architecture & shipped outcome"
                className="max-w-[14ch] text-[clamp(2.3rem,6.2vw,5.8rem)] text-white"
              />
            </div>

            <FilterBar
              options={CASE_FILTERS}
              activeKey={filter}
              onSelect={(next) => {
                setFilter(next);
                resetPage();
              }}
              ariaLabel="Filter case studies"
              variant="pills-dark"
            />
          </div>

          <div className="grid gap-[clamp(28px,4vw,48px)]">
            {paginatedItems.map((study) => (
              <article
                key={study.id}
                className="card-interactive group grid grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] items-stretch overflow-hidden rounded-[26px] border border-white/14 bg-white/[0.035] hover:border-white/28 hover:shadow-[0_24px_60px_rgba(0,0,0,0.35)] max-[940px]:grid-cols-1"
              >
                <Link
                  href={study.href}
                  onPointerMove={canHover ? (e) => setPointerVars(e) : undefined}
                  className={cn(
                    "project-art has-sheen relative grid min-h-[340px] place-items-center overflow-hidden p-6 text-ink transition-transform duration-300 [--sheen-r:320px] [--sheen-c:rgba(255,255,255,0.55)]",
                    study.artClass,
                    ART_TINTS[study.artClass]
                  )}
                >
                  <span className="sr-only">
                    Read {study.title} case study
                  </span>
                  <div aria-hidden="true" className="contents">
                    <span className="absolute top-5 left-5 z-4 text-[12px] font-medium tabular-nums text-ink/75">
                      ({study.number})
                    </span>
                    <span className="absolute top-5 right-5 z-4 text-[12px] font-medium uppercase tracking-[0.05em] text-ink/75">
                      {study.domain}
                    </span>
                    <WorkPageProjectArt variant={study.variant} />
                  </div>
                </Link>

                <div className="flex flex-col justify-between gap-6 p-[clamp(24px,3.4vw,42px)]">
                  <div>
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full border border-white/16 bg-white/[0.06] px-3 py-1 text-[12px] font-medium text-accent-soft">
                        {study.outcome}
                      </span>
                      <span className="text-[12.5px] text-white/55 tabular-nums">
                        Case {study.number}
                      </span>
                    </div>
                    <h3 className="font-display text-[clamp(1.65rem,2.8vw,2.4rem)] font-medium tracking-[-0.04em] text-white">
                      {study.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-[1.58] text-white/74">
                      {study.overview}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-5 border-y border-white/12 py-5 max-[640px]:grid-cols-1">
                    <div>
                      <strong className="mb-1.5 block text-[12px] font-medium uppercase tracking-[0.06em] text-accent-soft">
                        Challenge
                      </strong>
                      <p className="text-[13.5px] leading-[1.55] text-white/68">
                        {study.challenge}
                      </p>
                    </div>
                    <div>
                      <strong className="mb-1.5 block text-[12px] font-medium uppercase tracking-[0.06em] text-accent-soft">
                        Engineering Solution
                      </strong>
                      <p className="text-[13.5px] leading-[1.55] text-white/68">
                        {study.solution}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {study.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/16 px-2.5 py-1 text-[12px] text-white/78"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <CtaButton
                      href={study.href}
                      label="Read full story"
                      variant="light"
                      compact
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={totalItems}
            startItem={startItem}
            endItem={endItem}
            itemLabel="case studies"
            onPageChange={goToPage}
            variant="dark"
            ariaLabel="Case studies pagination"
          />
        </section>

        <AchievementsGrid
          id="impact"
          labelIndex="03"
          labelTitle="Measured Results"
          heading="Outcomes proven in production"
          asideText="Every case study balances product usability, technical reliability, and commercial growth."
          metrics={CASE_STUDY_METRICS}
          className="sheet-light"
        />

        <BridgeLink
          href="/portfolio"
          prompt="Want to browse the broader gallery of shipped websites & mobile apps?"
          emphasis="Next: Full Portfolio"
        />
      </main>
    </PageShell>
  );
}
