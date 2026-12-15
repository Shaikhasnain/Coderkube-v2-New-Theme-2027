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
import { FilterBar, type FilterBarOption } from "@/components/ui/FilterBar";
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

export function WorkGallerySection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const hasInteractedRef = useRef(false);

  const { reducedMotion, canHover } = useSmoothScroll();
  const [filter, setFilter] = useState<WorkFilterKey>("all");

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
    pageSize: 2,
    scrollTarget: "#work",
  });

  const visibleCount = filteredProjects.length;

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".project", {
        y: 26,
        opacity: 0,
        stagger: 0.07,
        duration: 0.65,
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
      grid.querySelectorAll(".project"),
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.05,
        duration: 0.45,
        clearProps: "transform,opacity",
      }
    );
  }, [filter, currentPage, reducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="work sheet-dark px-[5vw] pt-[clamp(28px,4vh,44px)] pb-[calc(clamp(82px,11vh,130px)+var(--sheet-r))]"
      id="work"
      data-nav-theme="dark"
    >
      <h2 className="sr-only">Selected portfolio builds</h2>
      <div className="mb-[clamp(26px,3.8vh,40px)] flex flex-wrap items-center justify-between gap-4 border-b border-white/14 pt-1 pb-[clamp(28px,4vh,42px)]">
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
        <span
          className="text-[13.5px] tabular-nums text-white/58"
          id="work-cnt"
        >
          ({visibleCount}) Selected {visibleCount === 1 ? "build" : "builds"}
        </span>
      </div>

      <div
        ref={gridRef}
        className="projects grid grid-cols-2 gap-x-[clamp(20px,2.6vw,32px)] gap-y-[clamp(46px,6vw,76px)] max-[860px]:grid-cols-1 max-[860px]:gap-12"
        id="projects"
      >
        {paginatedItems.map((project) => (
          <article
            key={project.id}
            id={project.domId}
            className="project group min-w-0 transition-[opacity,transform] duration-450"
            data-cats={project.categories.join(" ")}
          >
              <Link
                className={cn(
                  "project-art has-sheen relative isolate grid h-[clamp(310px,38vw,560px)] place-items-center overflow-hidden rounded-[24px] text-ink transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1 [--sheen-r:340px] [--sheen-c:rgba(255,255,255,0.58)] max-[860px]:h-[clamp(290px,92vw,460px)]",
                  project.artClass,
                  ART_TINTS[project.artClass]
                )}
                href={project.href}
                onPointerMove={canHover ? (e) => setPointerVars(e) : undefined}
              >
                <span className="sr-only">{project.ariaLabel}</span>
                <span
                  aria-hidden="true"
                  className="absolute top-[22px] left-6 z-4 text-[12px] font-medium tabular-nums text-ink/72"
                >
                  {project.number}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute top-[22px] right-6 z-4 text-[12px] font-medium uppercase tracking-[0.05em] text-ink/72"
                >
                  {project.kind}
                </span>
                <div aria-hidden="true" className="contents">
                  <WorkPageProjectArt variant={project.variant} />
                </div>
              </Link>

              <div className="flex items-center justify-between gap-[14px] px-[2px] pt-5">
                <h3 className="text-[clamp(1.55rem,2.4vw,2.25rem)] font-medium tracking-[-0.04em] text-white">
                  {project.title}
                </h3>
                <Link
                  className="grid h-[34px] w-[34px] place-items-center rounded-full border border-white/22 text-white transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  href={project.href}
                  aria-label={`Open ${project.title} case study`}
                >
                  <LucideIcon name="arrow-up-right" size={15} />
                </Link>
              </div>

              <div className="mt-[3px] text-[13.5px] text-white/56">
                {project.subtitle}
              </div>

              <p className="mt-3 max-w-[48ch] text-[15px] leading-[1.55] text-white/74">
                {project.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-[7px]">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/20 px-[11px] py-1 text-[11.5px] text-white/74"
                  >
                    {tag}
                  </span>
                ))}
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

      <div className="mt-[clamp(72px,11vh,128px)] flex flex-wrap items-center justify-between gap-6 border-y border-white/18 py-9">
        <b className="font-display text-[clamp(3.6rem,9vw,8.2rem)] font-medium leading-[0.9] tracking-[-0.06em] text-white">
          500<em className="not-italic text-ember">+</em>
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
