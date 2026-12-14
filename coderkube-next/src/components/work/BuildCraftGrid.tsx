"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { BUILD_CRAFT_STEPS } from "@/data/work";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { LucideIcon } from "@/components/ui/LucideIcon";

export function BuildCraftGrid() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const { reducedMotion } = useSmoothScroll();

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".craft-cell", {
        y: 26,
        opacity: 0,
        stagger: 0.06,
        duration: 0.65,
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: grid, start: "top 86%", once: true },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="co-craft sheet-light px-[5vw] pt-[clamp(74px,10vh,114px)] pb-[clamp(64px,8vh,96px)]"
      id="craft"
    >
      <SectionLabel index="02" title="Inside Every Build" />
      <div className="mb-[clamp(30px,4.5vh,48px)] flex flex-wrap items-end justify-between gap-6">
        <SplitHeading
          text="Engineered for performance, not just launch day"
          className="max-w-[12ch] text-[clamp(2.2rem,5.8vw,5.2rem)]"
        />
        <p className="max-w-[36ch] text-[15.5px] text-mute">
          Every case study follows a unified pipeline built by senior teams
          under one roof in Surat.
        </p>
      </div>

      <div
        ref={gridRef}
        className="craft-grid grid grid-cols-4 gap-px border-y border-line bg-line max-[980px]:grid-cols-2 max-[560px]:grid-cols-1"
      >
        {BUILD_CRAFT_STEPS.map((cell) => (
          <div
            key={cell.number}
            className="craft-cell group relative flex flex-col justify-between gap-[18px] bg-paper px-[clamp(16px,2vw,24px)] py-[clamp(22px,2.6vw,32px)] transition-[background-color,opacity] duration-350 hover:bg-[#fafaff]"
          >
            <div className="flex items-center justify-between gap-[10px]">
              <span className="text-[13px] font-medium tabular-nums text-ember">
                {cell.number}
              </span>
              <span
                className="grid h-8 w-8 place-items-center rounded-full bg-[#f3f4ff] text-accent"
                aria-hidden="true"
              >
                <LucideIcon name={cell.icon} size={15} />
              </span>
            </div>
            <div>
              <h3 className="mb-[6px] font-display text-[clamp(1.18rem,1.55vw,1.42rem)] font-medium leading-[1.18] tracking-[-0.03em]">
                {cell.title}
              </h3>
              <p className="text-[14px] leading-[1.5] text-mute">
                {cell.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
