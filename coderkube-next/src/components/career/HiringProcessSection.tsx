"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { HIRING_STAGES } from "@/data/career";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { LucideIcon } from "@/components/ui/LucideIcon";

export function HiringProcessSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { reducedMotion } = useSmoothScroll();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".hire-step", {
        y: 28,
        opacity: 0,
        stagger: 0.08,
        duration: 0.7,
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: section, start: "top 85%", once: true },
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="hiring"
      className="border-t border-line px-[5vw] py-[clamp(70px,10vh,110px)]"
    >
      <SectionLabel index="04" title="Hiring Flow" />
      <SplitHeading
        text="Simple, transparent & respects your time"
        className="mb-[clamp(30px,5vh,52px)] max-w-[14ch] text-[clamp(2.3rem,6vw,5.6rem)]"
      />

      <div className="grid grid-cols-4 gap-px border-y border-line bg-line max-[1000px]:grid-cols-2 max-[580px]:grid-cols-1">
        {HIRING_STAGES.map((stage) => (
          <article
            key={stage.number}
            className="hire-step group flex flex-col justify-between gap-8 bg-paper px-6 py-7 transition-colors duration-300 hover:bg-[#fafaff]"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-[14px] font-medium tabular-nums text-ember">
                {stage.number}
              </span>
              <span className="rounded-full border border-line bg-surface-soft px-2.5 py-0.5 text-[11.5px] font-medium text-mute">
                {stage.duration}
              </span>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-ink transition-colors duration-300 group-hover:text-accent">
                <LucideIcon name={stage.icon} size={17} />
                <h3 className="font-display text-[clamp(1.25rem,1.9vw,1.6rem)] font-medium tracking-[-0.03em]">
                  {stage.title}
                </h3>
              </div>
              <p className="text-[14.5px] leading-[1.55] text-mute">
                {stage.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
