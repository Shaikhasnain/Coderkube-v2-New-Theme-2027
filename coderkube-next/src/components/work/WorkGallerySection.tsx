"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { WORK_FILTERS, WORK_PROJECTS } from "@/data/work";
import type { WorkFilterKey } from "@/types/work";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { usePagination } from "@/hooks/usePagination";
import { setPointerVars } from "@/utils/pointer";
import { cn } from "@/utils/cn";
import { BrandCube } from "@/components/ui/BrandCube";
import { FilterBar, type FilterBarOption } from "@/components/ui/FilterBar";
import {
  ViewModeToggle,
  type ShowcaseViewMode,
} from "@/components/ui/ViewModeToggle";
import { Pagination } from "@/components/ui/Pagination";
import { LucideIcon } from "@/components/ui/LucideIcon";
import { CtaButton } from "@/components/ui/CtaButton";
import { WorkPageProjectArt } from "@/components/sections/ProjectMockup";

const FILTER_OPTIONS: Array<FilterBarOption<WorkFilterKey>> = WORK_FILTERS.map(
  (f) => ({ key: f.key, label: f.label })
);

const ART_TINTS = {
  "art-lynk": "bg-tint-blue",
  "art-heu": "bg-tint-peach",
  "art-acai": "bg-tint-sage",
  "art-peeq": "bg-surface-warm",
};

function getMosaicSpan(idx: number, count: number): string {
  if (count === 1) return "col-span-12";
  if (count === 2) {
    return idx === 0
      ? "col-span-7 max-[880px]:col-span-12"
      : "col-span-5 max-[880px]:col-span-12";
  }

  const slot = idx % 5;
  const pairIndex = Math.floor(idx / 5);
  if (slot === 0) {
    return pairIndex % 2 === 0
      ? "col-span-7 max-[980px]:col-span-12"
      : "col-span-5 max-[980px]:col-span-12";
  }
  if (slot === 1) {
    return pairIndex % 2 === 0
      ? "col-span-5 max-[980px]:col-span-12"
      : "col-span-7 max-[980px]:col-span-12";
  }
  return "col-span-4 max-[980px]:col-span-6 max-[620px]:col-span-12";
}

export function WorkGallerySection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const hasInteractedRef = useRef(false);

  const { reducedMotion, canHover } = useSmoothScroll();
  const [filter, setFilter] = useState<WorkFilterKey>("all");
  const [viewMode, setViewMode] = useState<ShowcaseViewMode>("mosaic");

  const filteredProjects = useMemo(
    () =>
      WORK_PROJECTS.filter(
        (p) => filter === "all" || p.categories.includes(filter)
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
  } = usePagination(filteredProjects, {
    pageSize: 12,
    scrollTarget: "#work",
  });

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".work-card", {
        y: 26,
        opacity: 0,
        stagger: 0.05,
        duration: 0.6,
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: grid, start: "top 96%", once: true },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  useEffect(() => {
    if (!hasInteractedRef.current) return;
    ScrollTrigger.refresh();
    const grid = gridRef.current;
    if (!grid || reducedMotion) return;

    gsap.fromTo(
      grid.querySelectorAll(".work-card"),
      { y: 18, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.04,
        duration: 0.42,
        clearProps: "transform,opacity",
      }
    );
  }, [filter, currentPage, viewMode, reducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="work sheet-dark px-[5vw] pt-[clamp(48px,7vh,80px)] pb-[calc(clamp(82px,11vh,130px)+var(--sheet-r))]"
      id="work"
      data-nav-theme="dark"
    >
      <h2 className="sr-only">Selected portfolio projects</h2>
      <div className="mb-[clamp(28px,4.4vh,46px)] flex flex-wrap items-center justify-between gap-4 border-b border-white/14 pb-6">
        <div className="flex flex-wrap items-center gap-4">
          <span className="text-[11.5px] font-medium uppercase tracking-[0.08em] text-white/52">
            Projects
          </span>
          <FilterBar
            options={FILTER_OPTIONS}
            activeKey={filter}
            onSelect={(next) => {
              hasInteractedRef.current = true;
              setFilter(next);
              resetPage();
            }}
            ariaLabel="Filter projects"
            variant="pills-dark"
          />
          <span className="text-[13px] text-white/50 tabular-nums">
            {filteredProjects.length}{" "}
            {filteredProjects.length === 1 ? "project" : "projects"}
          </span>
        </div>

        <ViewModeToggle
          mode={viewMode}
          onChange={(next) => {
            hasInteractedRef.current = true;
            setViewMode(next);
          }}
          variant="dark"
        />
      </div>

      <div
        ref={gridRef}
        id="work-showcase-grid"
        className={cn(
          viewMode === "mosaic"
            ? "grid grid-cols-12 gap-x-[clamp(18px,2.2vw,28px)] gap-y-[clamp(36px,5vh,58px)]"
            : "grid grid-cols-2 gap-x-[clamp(20px,2.6vw,32px)] gap-y-[clamp(36px,5vh,58px)] max-[860px]:grid-cols-1"
        )}
      >
        {paginatedItems.map((project, idx) => (
          <article
            key={project.id}
            id={project.domId}
            className={cn(
              "work-card group min-w-0",
              viewMode === "mosaic" && getMosaicSpan(idx, paginatedItems.length)
            )}
            data-cats={project.categories.join(" ")}
          >
            <Link
              className={cn(
                "project-art has-sheen card-interactive relative isolate grid place-items-center overflow-hidden rounded-[22px] text-ink [--sheen-r:340px] [--sheen-c:rgba(255,255,255,0.58)]",
                viewMode === "mosaic" && idx % 5 >= 2
                  ? "h-[clamp(270px,26vw,380px)] max-[860px]:h-[clamp(260px,78vw,380px)]"
                  : "h-[clamp(310px,34vw,480px)] max-[860px]:h-[clamp(280px,84vw,420px)]",
                project.artClass,
                ART_TINTS[project.artClass]
              )}
              href={project.href}
              onPointerMove={canHover ? (e) => setPointerVars(e) : undefined}
            >
              <span className="sr-only">{project.ariaLabel}</span>
              <span
                aria-hidden="true"
                className="absolute top-[20px] left-5 z-4 text-[12px] font-medium tabular-nums text-ink/72"
              >
                {project.number}
              </span>
              <div aria-hidden="true" className="contents">
                <WorkPageProjectArt variant={project.variant} />
              </div>
              <span
                aria-hidden="true"
                className="absolute right-5 bottom-5 z-4 grid h-11 w-11 place-items-center rounded-full bg-paper text-ink shadow-[0_8px_22px_rgba(20,20,20,0.18)] transition-all duration-350 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-108 group-hover:bg-accent group-hover:text-white group-hover:-rotate-45"
              >
                <LucideIcon name="arrow-right" size={16} />
              </span>
            </Link>

            <div className="pt-4">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium uppercase tracking-[0.06em] text-white/60">
                <span>{project.subtitle}</span>
                <span aria-hidden="true" className="text-accent-soft">
                  ●
                </span>
                <span className="inline-flex items-center gap-1.5 text-white/80">
                  <BrandCube className="h-3 w-3 [--cube-top:#5CB2E1] [--cube-side:#178BCC]" />
                  <span>{project.kind}</span>
                </span>
              </div>

              <div className="mt-2">
                <Link href={project.href} className="link-sweep inline-block">
                  <h3 className="font-display text-[clamp(1.35rem,2.1vw,1.85rem)] font-medium tracking-[-0.035em] text-white transition-colors duration-250 group-hover:text-accent-soft">
                    {project.title}
                  </h3>
                </Link>
              </div>

              <p className="mt-2 max-w-[50ch] text-[14.5px] leading-[1.55] text-white/68">
                {project.description}
              </p>

              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/16 px-2.5 py-0.5 text-[11px] text-white/70"
                  >
                    {tag}
                  </span>
                ))}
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
        itemLabel="projects"
        onPageChange={(nextPage) => {
          hasInteractedRef.current = true;
          goToPage(nextPage);
        }}
        variant="dark"
        ariaLabel="Work projects pagination"
      />

      <div className="mt-[clamp(64px,10vh,112px)] flex flex-wrap items-center justify-between gap-6 border-y border-white/16 py-8">
        <b className="font-display text-[clamp(3.6rem,9vw,8rem)] font-medium leading-[0.9] tracking-[-0.06em] text-white">
          500<em className="not-italic text-accent-soft">+</em>
        </b>
        <p className="mr-auto max-w-[34ch] text-[15.5px] leading-[1.5] text-white/68">
          Additional builds shipped across WordPress, Shopify, Laravel, React,
          Flutter, and custom APIs globally.
        </p>
        <CtaButton
          href="https://coderkube.com/portfolio/"
          label="Explore full portfolio"
          variant="light"
          external
        />
      </div>
    </section>
  );
}
