"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TECH_STACK } from "@/data/home";
import type { StackCategoryKey } from "@/types/home";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { setPointerVars } from "@/utils/pointer";
import { FilterBar, type FilterBarOption } from "@/components/ui/FilterBar";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitHeading } from "@/components/ui/SplitHeading";

const STACK_KEYS = Object.keys(TECH_STACK) as StackCategoryKey[];
const STACK_OPTIONS: Array<FilterBarOption<StackCategoryKey>> = STACK_KEYS.map(
  (key) => ({
    key,
    label: key,
    badge: TECH_STACK[key].items.length,
  })
);

export function TechStackSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const hasInteractedRef = useRef(false);

  const { reducedMotion, canHover } = useSmoothScroll();
  const [activeKey, setActiveKey] = useState<StackCategoryKey>("Frontend");
  const current = TECH_STACK[activeKey];

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || reducedMotion) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: grid,
        start: "top 86%",
        once: true,
        onEnter: () => {
          if (hasInteractedRef.current) return;
          gsap.fromTo(
            grid.querySelectorAll(".stk-card"),
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              stagger: 0.03,
              duration: 0.5,
              clearProps: "transform,opacity",
            }
          );
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || !hasInteractedRef.current || reducedMotion) return;
    const cards = grid.querySelectorAll(".stk-card");
    gsap.killTweensOf(cards);
    gsap.fromTo(
      cards,
      { y: 22, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.025,
        duration: 0.45,
        ease: "power3.out",
        clearProps: "transform,opacity",
      }
    );
  }, [activeKey, reducedMotion]);

  const selectTab = (key: StackCategoryKey) => {
    hasInteractedRef.current = true;
    setActiveKey(key);
  };

  return (
    <section
      ref={sectionRef}
      className="border-t border-line px-[5vw] py-[clamp(70px,10vh,110px)]"
      id="stack"
    >
      <div className="mb-[clamp(30px,5vh,52px)] flex items-end justify-between gap-[30px] max-[820px]:flex-col max-[820px]:items-start">
        <div>
          <SectionLabel index="05" title="Languages, frameworks & tools" />
          <SplitHeading
            text="The tools we build with"
            className="text-[clamp(2.4rem,7vw,7rem)]"
          />
        </div>
        <p className="text-[14px] leading-[1.4] tabular-nums text-mute">
          (57) Production technologies
          <br />
          (05) Engineering disciplines
        </p>
      </div>

      <div className="mb-6 flex flex-wrap items-center justify-between gap-[18px]">
        <FilterBar
          options={STACK_OPTIONS}
          activeKey={activeKey}
          onSelect={selectTab}
          ariaLabel="Technology categories"
          variant="tabs-light"
          useTabRole
          className="bg-[#fafaf8] max-[640px]:w-full max-[640px]:rounded-[20px]"
        />
      </div>

      <div
        className="mb-[18px] flex flex-wrap items-center justify-between gap-4 rounded-[18px] border border-line bg-[#fafaf8] px-[22px] py-4"
        id="stk-meta"
      >
        <strong
          id="stk-cat"
          className="text-[16px] font-medium tracking-[-0.02em]"
        >
          {activeKey} · {current.items.length} technologies
        </strong>
        <span className="text-[14px] text-mute" id="stk-desc">
          {current.description}
        </span>
      </div>

      <div
        ref={gridRef}
        className="grid grid-cols-[repeat(auto-fill,minmax(196px,1fr))] gap-3 max-[640px]:grid-cols-[repeat(auto-fill,minmax(152px,1fr))] max-[640px]:gap-[10px]"
        id="chips"
        role="tabpanel"
        aria-labelledby={`tab-${activeKey.replace(/[^a-z0-9]/gi, "")}`}
      >
        {current.items.map((tech, idx) => (
          <div
            key={tech.name}
            className="stk-card has-sheen group flex min-h-[126px] flex-col justify-between gap-5 rounded-[18px] border border-line bg-paper px-5 py-[18px] transition-all duration-400 ease-[cubic-bezier(.2,.7,.2,1)] hover:-translate-y-1 hover:border-accent [--sheen-r:240px] [--sheen-c:rgba(23,139,204,0.08)]"
            onMouseMove={canHover ? (e) => setPointerVars(e) : undefined}
          >
            <div className="relative z-1 flex items-center justify-between">
              <span
                className="grid h-[38px] w-[38px] place-items-center rounded-[11px] bg-tint-blue-soft text-[13px] font-semibold tracking-[-0.02em] text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white"
                aria-hidden="true"
              >
                {tech.abbr}
              </span>
              <span className="text-[12px] tabular-nums text-mute">
                {idx < 9 ? `0${idx + 1}` : idx + 1}
              </span>
            </div>
            <div className="relative z-1">
              <b className="mb-[3px] block text-[17px] font-medium leading-[1.2] tracking-[-0.03em]">
                {tech.name}
              </b>
              <span className="text-[13px] text-mute">{tech.role}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
