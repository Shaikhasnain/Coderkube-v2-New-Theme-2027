"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { WAY_PRINCIPLES } from "@/data/company";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { cn } from "@/utils/cn";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { LucideIcon } from "@/components/ui/LucideIcon";
import { WayBlueprintSvg } from "@/components/sections/ArtworkSVGs";

export function WayWeWorkTheater() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const svgStageRef = useRef<HTMLDivElement | null>(null);
  const hasInteractedRef = useRef(false);

  const { reducedMotion } = useSmoothScroll();
  const [activeIndex, setActiveIndex] = useState(0);
  const current = WAY_PRINCIPLES[activeIndex];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".way-theater", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: ".way-theater", start: "top 86%", once: true },
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  useEffect(() => {
    if (!hasInteractedRef.current || reducedMotion || !svgStageRef.current)
      return;
    gsap.fromTo(
      svgStageRef.current,
      { opacity: 0.2, scale: 0.94 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.42,
        ease: "power2.out",
        overwrite: "auto",
      }
    );
  }, [activeIndex, reducedMotion]);

  const setPrinciple = (idx: number) => {
    hasInteractedRef.current = true;
    const len = WAY_PRINCIPLES.length;
    setActiveIndex(((idx % len) + len) % len);
  };

  return (
    <section
      ref={sectionRef}
      className="border-t border-line px-[5vw] py-[clamp(74px,10.5vh,118px)]"
      id="way"
    >
      <SectionLabel index="06" title="The Way We Work" />

      <div className="mb-[clamp(30px,4.8vh,48px)] flex flex-wrap items-end justify-between gap-6">
        <SplitHeading
          text="Five principles inside every sprint"
          className="max-w-[12ch] text-[clamp(2.2rem,5.6vw,5.2rem)]"
        />
        <div className="inline-flex items-center gap-[10px]">
          <span
            className="mr-1 text-[14px] font-medium tabular-nums text-mute"
            id="way-count"
          >
            {current.index} / 05
          </span>
          <button
            type="button"
            id="way-prev"
            aria-label="Previous principle"
            onClick={() => setPrinciple(activeIndex - 1)}
            className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-line bg-paper text-ink transition-all duration-250 hover:border-ink hover:bg-ink hover:text-white"
          >
            <LucideIcon name="arrow-left" size={15} />
          </button>
          <button
            type="button"
            id="way-next"
            aria-label="Next principle"
            onClick={() => setPrinciple(activeIndex + 1)}
            className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-line bg-paper text-ink transition-all duration-250 hover:border-ink hover:bg-ink hover:text-white"
          >
            <LucideIcon name="arrow-right" size={15} />
          </button>
        </div>
      </div>

      <div className="way-theater grid grid-cols-[1.05fr_0.95fr] items-stretch gap-[clamp(24px,4vw,52px)] max-[960px]:grid-cols-1">
        <div
          className="flex flex-col border-t border-line"
          id="way-accordion"
        >
          {WAY_PRINCIPLES.map((item, idx) => {
            const on = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                aria-expanded={on}
                onClick={() => setPrinciple(idx)}
                className={cn(
                  "way-step relative w-full cursor-pointer border-b border-line px-[18px] py-5 text-left transition-[background-color] duration-350",
                  on && "on"
                )}
              >
                <div className="flex items-center justify-between gap-[14px]">
                  <div className="flex items-baseline gap-[14px]">
                    <span className="text-[13.5px] font-medium tabular-nums text-ember">
                      {item.index}
                    </span>
                    <h3
                      className={cn(
                        "font-display text-[clamp(1.25rem,2vw,1.7rem)] font-medium leading-[1.15] tracking-[-0.03em] transition-colors duration-250",
                        on && "text-accent"
                      )}
                    >
                      {item.title}
                    </h3>
                  </div>
                  <span
                    className={cn(
                      "rounded-full border bg-paper px-[10px] py-1 text-[11.5px] whitespace-nowrap max-[560px]:hidden",
                      on
                        ? "border-accent/28 text-accent"
                        : "border-line text-mute"
                    )}
                  >
                    {item.tag}
                  </span>
                </div>

                <div className="way-step-body">
                  <div className="min-h-0 overflow-hidden">
                    <p className="max-w-[52ch] pt-3 text-[15px] leading-[1.56] text-[#3b3b38]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div
          className="way-canvas relative flex min-h-[410px] flex-col justify-between gap-5 overflow-hidden rounded-[28px] bg-ink p-[clamp(24px,3vw,36px)] text-white max-[960px]:min-h-[340px]"
          id="way-canvas"
        >
          <div className="relative z-1 flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/6 px-3 py-[6px] text-[12px] uppercase tracking-[0.05em]">
              <i className="block h-[7px] w-[7px] rounded-full bg-accent-soft" />
              <em id="way-cv-pill" className="not-italic">
                Principle {current.index} · {current.shortLabel}
              </em>
            </span>
            <span className="text-[12.5px] text-white/60" id="way-cv-phase">
              {current.tag}
            </span>
          </div>

          <div
            ref={svgStageRef}
            className="relative z-1 grid min-h-[220px] place-items-center [&_svg]:h-auto [&_svg]:w-full [&_svg]:max-w-[320px]"
            id="way-svg-stage"
            aria-hidden="true"
          >
            <WayBlueprintSvg id={current.id} />
          </div>

          <div className="relative z-1 flex flex-wrap items-center justify-between gap-[10px] border-t border-white/14 pt-4">
            <small className="text-[12px] uppercase tracking-[0.04em] text-white/60">
              Client outcome
            </small>
            <strong
              className="text-[15px] font-medium text-accent-soft"
              id="way-cv-outcome"
            >
              {current.outcome}
            </strong>
          </div>
        </div>
      </div>
    </section>
  );
}
