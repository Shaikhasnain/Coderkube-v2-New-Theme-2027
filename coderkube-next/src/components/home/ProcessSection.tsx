"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { PROCESS_STEPS } from "@/data/home";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { LucideIcon } from "@/components/ui/LucideIcon";

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const beamRef = useRef<HTMLSpanElement | null>(null);
  const stepsRef = useRef<HTMLDivElement | null>(null);
  const { reducedMotion } = useSmoothScroll();

  useEffect(() => {
    const section = sectionRef.current;
    const beam = beamRef.current;
    const stepsEl = stepsRef.current;
    if (!section || !stepsEl || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".stp", {
        y: 36,
        opacity: 0,
        stagger: 0.09,
        duration: 0.75,
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: stepsEl, start: "top 86%", once: true },
      });

      if (beam) {
        gsap.fromTo(
          beam,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: stepsEl,
              start: "top 78%",
              end: "bottom 70%",
              scrub: true,
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="border-t border-line px-[5vw] py-[clamp(70px,10vh,110px)]"
      id="process"
    >
      <SectionLabel index="06" title="How we work" />
      <SplitHeading
        text="From first call to launch and beyond"
        className="mb-[clamp(32px,5vh,56px)] text-[clamp(2.4rem,7vw,7rem)]"
      />

      <div className="relative">
        <span
          ref={beamRef}
          className="pointer-events-none absolute top-0 right-0 left-0 z-2 h-[2px] origin-left scale-x-0 bg-accent max-[900px]:hidden"
          id="proc-beam"
          aria-hidden="true"
        />
        <div
          ref={stepsRef}
          className="steps grid grid-cols-5 gap-px border-y border-line bg-line max-[1100px]:grid-cols-2 max-[600px]:grid-cols-1"
          id="steps"
        >
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className="stp group flex flex-col bg-paper px-[22px] pt-[26px] pb-[30px] transition-[background-color,opacity] duration-350 hover:bg-[#fafaff]"
            >
              <div className="flex items-center justify-between gap-[10px]">
                <span className="text-[15px] tabular-nums text-ember">
                  {step.number}
                </span>
                <LucideIcon
                  name={step.icon}
                  size={17}
                  className="text-mute transition-all duration-400 group-hover:-translate-y-0.5 group-hover:-rotate-[6deg] group-hover:text-accent"
                />
              </div>

              <h3 className="mt-[42px] mb-[14px] font-display text-[clamp(1.8rem,2.8vw,2.6rem)] font-medium leading-none tracking-[-0.04em] transition-colors duration-300 group-hover:text-accent">
                {step.title}
              </h3>

              <p className="mb-[18px] text-[16px] text-mute">
                {step.description}
              </p>

              <ul className="mt-auto grid list-none gap-[6px] text-[14px]">
                {step.deliverables.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <LucideIcon
                      name="plus"
                      size={13}
                      className="flex-none text-accent"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
