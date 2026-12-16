"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { COMPANY_PILLARS } from "@/data/company";
import type { PillarCategory } from "@/types/company";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { setPointerVars } from "@/utils/pointer";
import { cn } from "@/utils/cn";
import { FilterBar, type FilterBarOption } from "@/components/ui/FilterBar";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { LucideIcon } from "@/components/ui/LucideIcon";

const FILTER_OPTIONS: Array<FilterBarOption<PillarCategory>> = [
  { key: "all", label: "All (9)" },
  { key: "approach", label: "Partnership" },
  { key: "engineering", label: "Engineering" },
  { key: "growth", label: "Growth & Care" },
];

export function PillarsGrid() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const hasInteractedRef = useRef(false);

  const { reducedMotion, canHover } = useSmoothScroll();
  const [category, setCategory] = useState<PillarCategory>("all");

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".pil-card", {
        y: 28,
        opacity: 0,
        stagger: 0.045,
        duration: 0.65,
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: grid, start: "top 86%", once: true },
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
      grid.querySelectorAll(".pil-card:not(.is-hidden)"),
      { y: 16, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.04,
        duration: 0.45,
        clearProps: "transform,opacity",
      }
    );
  }, [category, reducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="co-pillars sheet-light px-[5vw] py-[clamp(74px,10vh,114px)]"
      id="pillars"
    >
      <SectionLabel index="04" title="Why Choose CoderKube" />
      <div className="mb-[clamp(30px,4.5vh,48px)] flex flex-wrap items-end justify-between gap-6">
        <SplitHeading
          text="Nine reasons global brands stay with us"
          className="max-w-[12ch] text-[clamp(2.2rem,6vw,5.4rem)]"
        />

        <FilterBar
          options={FILTER_OPTIONS}
          activeKey={category}
          onSelect={(next) => {
            hasInteractedRef.current = true;
            setCategory(next);
          }}
          ariaLabel="Filter company strengths"
          variant="tabs-light"
          useTabRole
          className="bg-[#fafaf8] max-[640px]:w-full max-[640px]:rounded-[20px]"
        />
      </div>

      <div
        ref={gridRef}
        className="pil-grid grid grid-cols-3 gap-px border-y border-line bg-line max-[960px]:grid-cols-2 max-[620px]:grid-cols-1"
        id="pil-grid"
      >
        {COMPANY_PILLARS.map((pillar, idx) => {
          const isHidden = category !== "all" && pillar.category !== category;
          return (
            <article
              key={pillar.title}
              data-cat={pillar.category}
              onMouseMove={canHover ? (e) => setPointerVars(e) : undefined}
              className={cn(
                "pil-card has-sheen group relative flex flex-col justify-between gap-[18px] overflow-hidden bg-paper px-[clamp(18px,2.2vw,28px)] py-[clamp(22px,2.8vw,32px)] transition-[background-color,opacity] duration-350 hover:bg-[#f5fafd] [--sheen-r:280px] [--sheen-c:rgba(23,139,204,0.07)]",
                isHidden && "is-hidden"
              )}
            >
              <div className="relative z-1 flex items-center justify-between gap-3">
                <span className="text-[13px] font-medium tabular-nums text-ember">
                  0{idx + 1}
                </span>
                <span
                  className="grid h-[34px] w-[34px] place-items-center rounded-full bg-tint-blue-soft text-accent transition-all duration-400 group-hover:scale-108 group-hover:-rotate-[6deg] group-hover:bg-accent group-hover:text-white"
                  aria-hidden="true"
                >
                  <LucideIcon name={pillar.icon} size={15} />
                </span>
              </div>

              <div className="relative z-1">
                <h3 className="mb-2 font-display text-[clamp(1.2rem,1.75vw,1.52rem)] font-medium leading-[1.18] tracking-[-0.03em] transition-colors duration-300 group-hover:text-accent">
                  {pillar.title}
                </h3>
                <p className="text-[14.5px] leading-[1.55] text-mute">
                  {pillar.description}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
